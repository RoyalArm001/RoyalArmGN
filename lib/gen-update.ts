import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import type { Bridge } from "./gen-share";

export const GEN_UPDATE_NOTICE_KEY = "gen-update-notice:v1";
const NOTICE_CACHE_TTL_MS = 15_000;
const NOTICE_FILE = path.join(process.cwd(), "data", "update-notice.json");

function resolveBuildId(): string {
  const envSha =
    process.env.VERCEL_GIT_COMMIT_SHA?.trim() ||
    process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA?.trim() ||
    process.env.GEN_BUILD_ID?.trim();
  if (envSha) return envSha.slice(0, 24);
  try {
    const deployedTagFile = path.join(process.cwd(), ".last-deployed-tag");
    if (existsSync(deployedTagFile)) {
      const tag = readFileSync(deployedTagFile, "utf8").trim();
      if (tag) return tag.slice(0, 24);
    }
  } catch {}
  try {
    const buildIdFile = path.join(process.cwd(), ".next", "BUILD_ID");
    if (existsSync(buildIdFile)) {
      const val = readFileSync(buildIdFile, "utf8").trim();
      if (val) return val.slice(0, 24);
    }
  } catch {}
  return "dev-local";
}

export const GEN_BUILD_ID = resolveBuildId();

export type GenUpdateNotice = {
  active: boolean;
  phase: "idle" | "preparing";
  message: string;
  startedAt: number | null;
  expiresAt: number | null;
  reloadAt: number | null;
  countdownSec: number;
  targetTag: string;
  updatedBy: string;
};

export const updateNoticeSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("announce"),
    message: z.string().trim().max(240).optional(),
    minutes: z.number().int().min(1).max(30).optional(),
    countdownSec: z.number().int().min(5).max(300).optional(),
    targetTag: z.string().trim().max(64).optional(),
  }),
  z.object({
    action: z.literal("clear"),
  }),
]);

export type UpdateNoticeAction = z.infer<typeof updateNoticeSchema>;

const IDLE_NOTICE: GenUpdateNotice = {
  active: false,
  phase: "idle",
  message: "",
  startedAt: null,
  expiresAt: null,
  reloadAt: null,
  countdownSec: 30,
  targetTag: "",
  updatedBy: "",
};

let dbNoticeCache: { value: GenUpdateNotice; expiresAt: number } | null = null;

export function sanitizeUpdateNotice(raw: unknown, now = Date.now()): GenUpdateNotice {
  if (!raw || typeof raw !== "object") return { ...IDLE_NOTICE };
  const r = raw as Record<string, unknown>;
  if (r.active !== true) return { ...IDLE_NOTICE };
  const expiresAt = typeof r.expiresAt === "number" && Number.isFinite(r.expiresAt) ? r.expiresAt : null;
  if (!expiresAt || expiresAt <= now) return { ...IDLE_NOTICE };
  const startedAt = typeof r.startedAt === "number" && Number.isFinite(r.startedAt) ? r.startedAt : now;
  const countdownSec =
    typeof r.countdownSec === "number" && Number.isFinite(r.countdownSec)
      ? Math.max(5, Math.min(300, Math.round(r.countdownSec)))
      : 30;
  const reloadAt =
    typeof r.reloadAt === "number" && Number.isFinite(r.reloadAt)
      ? r.reloadAt
      : startedAt + countdownSec * 1000;
  const message = String(r.message || "").trim().slice(0, 240);
  const targetTag = String(r.targetTag || "").trim().slice(0, 64);
  const updatedBy = String(r.updatedBy || "").trim().slice(0, 80);
  return {
    active: true,
    phase: "preparing",
    message:
      message ||
      `Կա նոր թարմացում․ տվյալները կպահպանվեն, կայքը կթարմացվի ${countdownSec} վայրկյանում…`,
    startedAt,
    expiresAt,
    reloadAt,
    countdownSec,
    targetTag,
    updatedBy,
  };
}

function readLocalNoticeFile(): GenUpdateNotice | null {
  try {
    if (!existsSync(NOTICE_FILE)) return null;
    const raw = JSON.parse(readFileSync(NOTICE_FILE, "utf8"));
    return sanitizeUpdateNotice(raw);
  } catch {
    return null;
  }
}

function writeLocalNoticeFile(notice: GenUpdateNotice): void {
  try {
    mkdirSync(path.dirname(NOTICE_FILE), { recursive: true });
    const tmp = NOTICE_FILE + ".tmp";
    writeFileSync(tmp, JSON.stringify(notice, null, 2), "utf8");
    renameSync(tmp, NOTICE_FILE);
  } catch {
    // Non-fatal on read-only edge runtimes
  }
}

export async function readUpdateNotice(db: Bridge): Promise<GenUpdateNotice> {
  // Check local cPanel auto-update notice file first (0 DB queries!)
  const localNotice = readLocalNoticeFile();
  if (localNotice?.active) return localNotice;

  if (dbNoticeCache && dbNoticeCache.expiresAt > Date.now()) {
    return sanitizeUpdateNotice(dbNoticeCache.value);
  }
  try {
    const res = await db("push.get_setting", { key: GEN_UPDATE_NOTICE_KEY });
    const value = sanitizeUpdateNotice(res?.value);
    dbNoticeCache = { value, expiresAt: Date.now() + NOTICE_CACHE_TTL_MS };
    return value;
  } catch {
    return dbNoticeCache ? sanitizeUpdateNotice(dbNoticeCache.value) : { ...IDLE_NOTICE };
  }
}

export async function writeUpdateNotice(
  db: Bridge,
  actorName: string,
  input: UpdateNoticeAction,
  now = Date.now(),
): Promise<GenUpdateNotice> {
  if (input.action === "clear") {
    writeLocalNoticeFile({ ...IDLE_NOTICE });
    dbNoticeCache = { value: { ...IDLE_NOTICE }, expiresAt: now + NOTICE_CACHE_TTL_MS };
    await db("push.set_setting", { key: GEN_UPDATE_NOTICE_KEY, value: null });
    return { ...IDLE_NOTICE };
  }
  const minutes = input.minutes ?? 2;
  const countdownSec = input.countdownSec ?? 30;
  const targetTag = String(input.targetTag || "").trim().slice(0, 64);
  const notice: GenUpdateNotice = {
    active: true,
    phase: "preparing",
    message:
      String(input.message || "").trim().slice(0, 240) ||
      `Կա նոր թարմացում․ տվյալները կպահպանվեն, կայքը կթարմացվի ${countdownSec} վայրկյանում…`,
    startedAt: now,
    expiresAt: now + Math.max(minutes * 60_000, countdownSec * 1000 + 30_000),
    reloadAt: now + countdownSec * 1000,
    countdownSec,
    targetTag,
    updatedBy: String(actorName || "admin").trim().slice(0, 80),
  };
  writeLocalNoticeFile(notice);
  dbNoticeCache = { value: notice, expiresAt: now + NOTICE_CACHE_TTL_MS };
  await db("push.set_setting", { key: GEN_UPDATE_NOTICE_KEY, value: notice });
  return notice;
}
