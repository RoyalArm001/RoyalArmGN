// Direct MySQL/MariaDB pool client for same-server cPanel hosting.
// Uses DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD from .env / .env.local.
// Automatically initializes missing RoyalArm GEN tables once on first query.

const SCHEMA_STEPS = [
  {
    table: "app_settings",
    sql: `CREATE TABLE IF NOT EXISTS app_settings (
    setting_key VARCHAR(120) NOT NULL PRIMARY KEY,
    setting_value LONGTEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  },
  {
    table: "rate_limits",
    sql: `CREATE TABLE IF NOT EXISTS rate_limits (
    rate_key VARCHAR(191) NOT NULL PRIMARY KEY,
    attempts INT NOT NULL DEFAULT 1,
    expires_at BIGINT NOT NULL,
    INDEX idx_rate_expires (expires_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  },
  {
    table: "genealogy_users",
    sql: `CREATE TABLE IF NOT EXISTS genealogy_users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(64) NOT NULL UNIQUE,
    email VARCHAR(191) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL DEFAULT '',
    salt VARCHAR(128) NOT NULL,
    hash VARCHAR(255) NOT NULL,
    role VARCHAR(24) NOT NULL DEFAULT 'user',
    disabled TINYINT(1) NOT NULL DEFAULT 0,
    created_at BIGINT NOT NULL,
    last_login_at BIGINT NOT NULL,
    policy_version VARCHAR(32) DEFAULT NULL,
    policy_accepted_at BIGINT DEFAULT NULL,
    INDEX idx_gen_users_role (role)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  },
  {
    table: "genealogy_trees",
    sql: `CREATE TABLE IF NOT EXISTS genealogy_trees (
    user_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
    people_json LONGTEXT NOT NULL,
    branches_json LONGTEXT NOT NULL,
    updated_at BIGINT NOT NULL,
    CONSTRAINT fk_gen_tree_user FOREIGN KEY (user_id) REFERENCES genealogy_users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  },
];

let pool = null;
let poolKey = "";
let schemaReady = false;
let schemaPromise = null;

const SAFE_NAME_RE = /^[A-Za-z0-9_.-]{1,64}$/;
const SAFE_CODE_RE = /^[A-Z0-9_.-]{1,64}$/i;
const SAFE_SQL_STATE_RE = /^[A-Z0-9]{1,10}$/i;
const SAFE_STAGE_RE = /^[a-z0-9_]{1,40}$/i;

function safeToken(val, re) {
  return typeof val === "string" && re.test(val) ? val : null;
}

export function getSafeErrorDiag(err) {
  const e = err && typeof err === "object" ? err : null;
  const rawName = safeToken(e?.name, SAFE_NAME_RE) || "Error";
  const code = safeToken(e?.code, SAFE_CODE_RE) || safeToken(e?.diagCode, SAFE_CODE_RE) || "ERR";
  const causeCode = !safeToken(e?.code, SAFE_CODE_RE)
    ? safeToken(e?.cause?.code, SAFE_CODE_RE)
    : null;
  const errno = Number.isInteger(e?.errno)
    ? e.errno
    : Number.isInteger(e?.diagErrno)
      ? e.diagErrno
      : null;
  const sqlState = safeToken(e?.sqlState, SAFE_SQL_STATE_RE) || safeToken(e?.diagSqlState, SAFE_SQL_STATE_RE);
  const fatal = typeof e?.fatal === "boolean" ? e.fatal : null;
  const status = Number.isInteger(e?.status) ? e.status : null;
  const dbStage = safeToken(e?.diagStage, SAFE_STAGE_RE);
  const table = safeToken(e?.diagTable, SAFE_STAGE_RE);
  return { name: rawName, code, causeCode, errno, sqlState, fatal, status, dbStage, table };
}

export function formatSafeErrorDiag(err) {
  const d = getSafeErrorDiag(err);
  const parts = [`name=${d.name}`, `code=${d.code}`];
  if (d.causeCode) parts.push(`causeCode=${d.causeCode}`);
  if (d.errno !== null) parts.push(`errno=${d.errno}`);
  if (d.sqlState) parts.push(`sqlState=${d.sqlState}`);
  if (d.fatal !== null) parts.push(`fatal=${d.fatal}`);
  if (d.status !== null) parts.push(`status=${d.status}`);
  if (d.dbStage) parts.push(`dbStage=${d.dbStage}`);
  if (d.table) parts.push(`table=${d.table}`);
  return parts.join(" ");
}

function attachDiag(target, stage, sourceErr, table = null) {
  if (!target || typeof target !== "object") return target;
  const d = getSafeErrorDiag(sourceErr ?? target);
  try {
    if (stage && !target.diagStage) target.diagStage = stage;
    if (table && !target.diagTable) target.diagTable = table;
    if (d.code !== "ERR" && !target.diagCode) target.diagCode = d.code;
    if (d.errno !== null && target.diagErrno === undefined) target.diagErrno = d.errno;
    if (d.sqlState && !target.diagSqlState) target.diagSqlState = d.sqlState;
  } catch {}
  return target;
}

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

export function isDirectMysqlConfigured() {
  const dbName = process.env.DB_NAME?.trim();
  const dbUser = process.env.DB_USER?.trim();
  const dbPass = process.env.DB_PASSWORD;
  return Boolean(dbName && dbUser && typeof dbPass === "string" && dbPass.length > 0);
}

function getConfig() {
  return {
    host: process.env.DB_HOST?.trim() || "localhost",
    port: Math.max(1, Math.min(65535, Number(process.env.DB_PORT || 3306) || 3306)),
    database: process.env.DB_NAME?.trim() || "",
    user: process.env.DB_USER?.trim() || "",
    password: process.env.DB_PASSWORD || "",
    waitForConnections: true,
    connectionLimit: Math.max(2, Math.min(20, Number(process.env.DB_POOL_SIZE || 5) || 5)),
    queueLimit: 20,
    enableKeepAlive: true,
    charset: "utf8mb4",
    connectTimeout: 8000,
  };
}

async function getPool() {
  const cfg = getConfig();
  const key = `${cfg.host}:${cfg.port}/${cfg.database}:${cfg.user}`;
  if (!pool || poolKey !== key) {
    try {
      const mysql = await import("mysql2/promise");
      const createPool = mysql.createPool || mysql.default?.createPool;
      pool = createPool(cfg);
      poolKey = key;
      schemaReady = false;
      schemaPromise = null;
      console.log("[mysql-direct] stage=pool_init ok=true");
    } catch (err) {
      console.error(`[mysql-direct] stage=pool_init ok=false ${formatSafeErrorDiag(err)}`);
      throw attachDiag(err, "pool_init", err);
    }
  }
  return pool;
}

export async function ensureSchema(dbPool) {
  if (schemaReady) return;
  if (!schemaPromise) {
    schemaPromise = (async () => {
      let conn = null;
      const canGetConn = typeof dbPool?.getConnection === "function";
      if (canGetConn) {
        try {
          conn = await dbPool.getConnection();
          console.log("[mysql-direct] stage=db_connect ok=true");
        } catch (err) {
          console.error(`[mysql-direct] stage=db_connect ok=false ${formatSafeErrorDiag(err)}`);
          throw attachDiag(err, "db_connect", err);
        }
      }
      try {
        const runner = conn || dbPool;
        for (let i = 0; i < SCHEMA_STEPS.length; i++) {
          const { table, sql } = SCHEMA_STEPS[i];
          try {
            await runner.query(sql);
          } catch (err) {
            console.error(
              `[mysql-direct] stage=schema_init ok=false step=${i + 1}/${SCHEMA_STEPS.length} table=${table} ${formatSafeErrorDiag(err)}`,
            );
            throw attachDiag(err, "schema_init", err, table);
          }
        }
        schemaReady = true;
        console.log(`[mysql-direct] stage=schema_init ok=true steps=${SCHEMA_STEPS.length}`);
      } finally {
        if (conn && typeof conn.release === "function") {
          try {
            conn.release();
          } catch {}
        }
      }
    })().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  await schemaPromise;
}

function safeJsonParse(raw, fallback) {
  try {
    const v = JSON.parse(String(raw ?? ""));
    return v === undefined ? fallback : v;
  } catch {
    return fallback;
  }
}

export async function runMysqlAction(action, payload = {}, injectedPool = null) {
  const dbPool = injectedPool || (await getPool());
  if (!injectedPool) await ensureSchema(dbPool);
  const p = payload && typeof payload === "object" ? payload : {};

  try {
    switch (action) {
      case "ping": {
        const [rows] = await dbPool.query("SELECT VERSION() AS v");
        return { ok: true, engine: "mysql2-direct", version: rows?.[0]?.v || "unknown" };
      }

      case "rate_limit.check": {
        const key = String(p.key || "").slice(0, 191);
        const windowSec = Math.max(60, Math.min(86400, Number(p.windowSec || 3600) || 3600));
        const now = Math.floor(Date.now() / 1000);
        // Probabilistic 1% cleanup avoids DELETE locks on every request
        if (Math.random() < 0.01) {
          await dbPool.execute("DELETE FROM rate_limits WHERE expires_at < ?", [now]);
        }
        const [rows] = await dbPool.execute(
          "SELECT attempts, expires_at FROM rate_limits WHERE rate_key = ? LIMIT 1",
          [key],
        );
        const row = rows?.[0];
        if (!row || Number(row.expires_at) < now) {
          await dbPool.execute(
            "REPLACE INTO rate_limits (rate_key, attempts, expires_at) VALUES (?, 1, ?)",
            [key, now + windowSec],
          );
          return { ok: true, attempts: 1 };
        }
        const attempts = Number(row.attempts) + 1;
        await dbPool.execute("UPDATE rate_limits SET attempts = ? WHERE rate_key = ?", [attempts, key]);
        return { ok: true, attempts };
      }

      case "push.get_setting": {
        const key = String(p.key || "");
        const [rows] = await dbPool.execute(
          "SELECT setting_value FROM app_settings WHERE setting_key = ? LIMIT 1",
          [key],
        );
        const row = rows?.[0];
        return { ok: true, value: row ? safeJsonParse(row.setting_value, null) : null };
      }

      case "push.set_setting": {
        const key = String(p.key || "");
        const val = JSON.stringify(p.value ?? null);
        await dbPool.execute(
          "REPLACE INTO app_settings (setting_key, setting_value) VALUES (?, ?)",
          [key, val],
        );
        return { ok: true };
      }

      case "genealogy.find_user": {
        const identifier = String(p.identifier ?? p.email ?? p.username ?? "").trim().toLowerCase();
        if (!identifier) return { ok: true, user: null };
        const [rows] = await dbPool.execute(
          `SELECT id, username, email, full_name, salt, hash, role, disabled, created_at, last_login_at
           FROM genealogy_users
           WHERE email = ? OR username = ?
           LIMIT 1`,
          [identifier, identifier],
        );
        return { ok: true, user: rows?.[0] || null };
      }

      case "genealogy.find_user_by_id": {
        const id = Number(p.id || 0);
        if (!Number.isFinite(id) || id <= 0) return { ok: true, user: null };
        const [rows] = await dbPool.execute(
          `SELECT id, username, email, full_name, role, disabled, created_at, last_login_at
           FROM genealogy_users
           WHERE id = ?
           LIMIT 1`,
          [id],
        );
        return { ok: true, user: rows?.[0] || null };
      }

      case "genealogy.create_user": {
        const policyVersion = String(p.policyVersion || "");
        if (policyVersion !== "2026-12-28") {
          throw httpError(400, "Policy acknowledgement required");
        }
        const username = String(p.username || "").trim();
        const email = String(p.email || "").trim().toLowerCase();
        const fullName = String(p.fullName || username).trim();
        const salt = String(p.salt || "");
        const hash = String(p.hash || "");
        const now = Number(p.now || Date.now());
        const [result] = await dbPool.execute(
          `INSERT INTO genealogy_users
           (username, email, full_name, salt, hash, role, disabled, created_at, last_login_at, policy_version, policy_accepted_at)
           VALUES (?, ?, ?, ?, ?, 'user', 0, ?, ?, ?, ?)`,
          [username, email, fullName, salt, hash, now, now, policyVersion, now],
        );
        return { ok: true, id: String(result.insertId) };
      }

      case "genealogy.login_touch": {
        const id = Number(p.id || 0);
        const now = Number(p.now || Date.now());
        if (Number.isFinite(id) && id > 0) {
          await dbPool.execute("UPDATE genealogy_users SET last_login_at = ? WHERE id = ?", [now, id]);
        }
        return { ok: true };
      }

      case "genealogy.get_tree": {
        const uid = Number(p.userId || 0);
        if (!Number.isFinite(uid) || uid <= 0) {
          return { ok: true, people: null, branches: null, updatedAt: null };
        }
        const [rows] = await dbPool.execute(
          "SELECT people_json, branches_json, updated_at FROM genealogy_trees WHERE user_id = ? LIMIT 1",
          [uid],
        );
        const row = rows?.[0];
        return {
          ok: true,
          people: row ? safeJsonParse(row.people_json, []) : null,
          branches: row ? safeJsonParse(row.branches_json, []) : null,
          updatedAt: row ? Number(row.updated_at) : null,
        };
      }

      case "genealogy.save_tree": {
        const uid = Number(p.userId || 0);
        const peopleJson = JSON.stringify(Array.isArray(p.people) ? p.people : []);
        const branchesJson = JSON.stringify(Array.isArray(p.branches) ? p.branches : []);
        const now = Number(p.updatedAt || Date.now());
        await dbPool.execute(
          `INSERT INTO genealogy_trees (user_id, people_json, branches_json, updated_at)
           VALUES (?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             people_json = VALUES(people_json),
             branches_json = VALUES(branches_json),
             updated_at = VALUES(updated_at)`,
          [uid, peopleJson, branchesJson, now],
        );
        return { ok: true, updatedAt: now };
      }

      case "admin.reset_user_password": {
        if (String(p.source || "") !== "genealogy") {
          throw httpError(400, "Unsupported source");
        }
        const id = Number(p.id || 0);
        const salt = String(p.salt || "");
        const hash = String(p.hash || "");
        if (!Number.isFinite(id) || id <= 0 || !salt || !hash) {
          throw httpError(400, "Invalid reset payload");
        }
        const [res] = await dbPool.execute(
          "UPDATE genealogy_users SET salt = ?, hash = ? WHERE id = ?",
          [salt, hash, id],
        );
        if (!res?.affectedRows) throw httpError(404, "User not found");
        return { ok: true, source: "genealogy", id: String(id) };
      }

      default:
        throw httpError(400, `Unsupported action: ${action}`);
    }
  } catch (err) {
    if (err?.status) throw err;
    if (err?.code === "ER_DUP_ENTRY") {
      throw httpError(409, "Այս օգտանունը կամ էլ․ փոստը արդեն գրանցված է։");
    }
    const status =
      err?.code === "ECONNREFUSED" ||
      err?.code === "PROTOCOL_CONNECTION_LOST" ||
      err?.code === "ER_CON_COUNT_ERROR" ||
      err?.code === "ETIMEDOUT"
        ? 503
        : 500;
    console.error(`[mysql-direct] stage=query action=${action} ok=false ${formatSafeErrorDiag(err)}`);
    throw attachDiag(httpError(status, "Database error"), "query", err);
  }
}
