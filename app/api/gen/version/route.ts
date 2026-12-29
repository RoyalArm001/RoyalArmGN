import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { checkGenRateLimit, getGenSessionUserId } from "../../../../lib/gen-auth";
import { GEN_BUILD_ID, readUpdateNotice, updateNoticeSchema, writeUpdateNotice } from "../../../../lib/gen-update";
import { callMainDb, isMainDbConfigured } from "../../../../lib/main-db";
import { verifySameOriginMutation } from "../../../../lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function reply(data: object, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
      Pragma: "no-cache",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function matchesUpdateToken(request: Request): boolean {
  const configured = process.env.GEN_UPDATE_TOKEN?.trim() || "";
  if (configured.length < 24) return false;
  const auth = request.headers.get("authorization") || "";
  const m = /^Bearer\s+(.+)$/i.exec(auth);
  if (!m) return false;
  const a = Buffer.from(configured);
  const b = Buffer.from(m[1].trim());
  return a.length === b.length && timingSafeEqual(a, b);
}

async function resolveUpdateActor(request: Request): Promise<string | null> {
  if (matchesUpdateToken(request)) return "cpanel-auto-updater";
  const ownerId = getGenSessionUserId(request);
  if (!ownerId || request.headers.has("authorization") || !isMainDbConfigured()) return null;
  try {
    const res = await callMainDb("genealogy.find_user_by_id", { id: ownerId });
    const u = res?.user as Record<string, unknown> | null;
    if (!u || String(u.id) !== ownerId || Number(u.disabled) !== 0) return null;
    if (String(u.role || "").toLowerCase() !== "admin") return null;
    return String(u.username || u.full_name || ownerId);
  } catch {
    return null;
  }
}

export async function GET() {
  const notice = isMainDbConfigured()
    ? await readUpdateNotice(callMainDb)
    : await readUpdateNotice(async () => ({ value: null }));

  return reply({
    ok: true,
    buildId: GEN_BUILD_ID,
    serverTime: Date.now(),
    notice,
  });
}

export async function POST(request: Request) {
  const hasBearer = matchesUpdateToken(request);
  if (!hasBearer && !verifySameOriginMutation(request)) {
    return reply({ ok: false, error: "Forbidden origin" }, 403);
  }

  const actor = await resolveUpdateActor(request);
  if (!actor) return reply({ ok: false, error: "Unauthorized" }, 401);

  if (!(await checkGenRateLimit(request, "version-notice", 30, 60))) {
    return reply({ ok: false, error: "Too many requests" }, 429);
  }

  const body = await request.json().catch(() => null);
  const parsed = updateNoticeSchema.safeParse(body);
  if (!parsed.success) return reply({ ok: false, error: "Անվավեր հարցում։" }, 400);

  try {
    const db = isMainDbConfigured() ? callMainDb : async () => ({ ok: true });
    const notice = await writeUpdateNotice(db, actor, parsed.data);
    return reply({ ok: true, buildId: GEN_BUILD_ID, serverTime: Date.now(), notice });
  } catch {
    return reply({ ok: false, error: "Չհաջողվեց պահպանել ծանուցումը։" }, 500);
  }
}
