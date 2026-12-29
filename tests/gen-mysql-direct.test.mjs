import test from "node:test";
import assert from "node:assert/strict";
import { isMainDbConfigured } from "../lib/main-db.js";
import {
  ensureSchema,
  formatSafeErrorDiag,
  getSafeErrorDiag,
  isDirectMysqlConfigured,
  runMysqlAction,
} from "../lib/mysql-direct.js";

test("isDirectMysqlConfigured and isMainDbConfigured detect cPanel .env MySQL vars", () => {
  const prev = {
    DB_NAME: process.env.DB_NAME,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    MAIN_DB_API_URL: process.env.MAIN_DB_API_URL,
    MAIN_DB_API_TOKEN: process.env.MAIN_DB_API_TOKEN,
    GEN_LOCAL_STORE: process.env.GEN_LOCAL_STORE,
  };
  try {
    delete process.env.MAIN_DB_API_URL;
    delete process.env.MAIN_DB_API_TOKEN;
    delete process.env.GEN_LOCAL_STORE;
    process.env.DB_NAME = "demo_db";
    process.env.DB_USER = "demo_user";
    process.env.DB_PASSWORD = "";
    assert.equal(isDirectMysqlConfigured(), false);
    assert.equal(isMainDbConfigured(), false);

    process.env.DB_PASSWORD = "example-password-123";
    assert.equal(isDirectMysqlConfigured(), true);
    assert.equal(isMainDbConfigured(), true);
  } finally {
    for (const [k, v] of Object.entries(prev)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
});

test("runMysqlAction executes allowlisted GEN queries cleanly via parameterized pool", async () => {
  const calls = [];
  const fakePool = {
    query: async (sql) => {
      calls.push([sql, []]);
      return [[{ v: "8.0.40" }]];
    },
    execute: async (sql, params) => {
      calls.push([sql, params]);
      if (sql.includes("INSERT INTO genealogy_users")) return [{ insertId: 42 }];
      if (sql.includes("SELECT id, username")) return [[{ id: 42, username: "anna", email: "anna@test.am" }]];
      if (sql.includes("SELECT people_json")) {
        return [[{ people_json: '[{"id":"M-1"}]', branches_json: "[]", updated_at: 12345 }]];
      }
      if (sql.includes("UPDATE genealogy_users SET salt")) return [{ affectedRows: 1 }];
      return [[]];
    },
  };

  assert.equal((await runMysqlAction("ping", {}, fakePool)).engine, "mysql2-direct");
  const created = await runMysqlAction("genealogy.create_user", {
    username: "anna",
    email: "anna@test.am",
    fullName: "Աննա",
    salt: "s",
    hash: "h",
    policyVersion: "2026-12-28",
    now: 1000,
  }, fakePool);
  assert.equal(created.id, "42");
  const found = await runMysqlAction("genealogy.find_user", { identifier: "anna@test.am" }, fakePool);
  assert.equal(found.user.username, "anna");
  const tree = await runMysqlAction("genealogy.get_tree", { userId: "42" }, fakePool);
  assert.equal(tree.people[0].id, "M-1");
  const reset = await runMysqlAction("admin.reset_user_password", {
    source: "genealogy", id: 42, salt: "s2", hash: "h2",
  }, fakePool);
  assert.equal(reset.ok, true);
  assert.equal(calls.length, 5);
});

async function captureConsoleError(fn) {
  const lines = [];
  const origErr = console.error;
  const origLog = console.log;
  console.error = (...args) => lines.push(args.join(" "));
  console.log = (...args) => lines.push(args.join(" "));
  try {
    await fn();
  } finally {
    console.error = origErr;
    console.log = origLog;
  }
  return lines;
}

test("formatSafeErrorDiag preserves error codes and strips sensitive text", () => {
  const secret = "Super$SecretPassword123";
  const err = new Error(`Access denied for user 'anna@test.am' using password '${secret}'`);
  err.name = "MysqlError";
  err.code = "ER_ACCESS_DENIED_ERROR";
  err.errno = 1045;
  err.sqlState = "28000";
  err.fatal = true;
  err.sqlMessage = `SELECT * FROM users WHERE pw='${secret}'`;
  err.sql = err.sqlMessage;

  const diag = getSafeErrorDiag(err);
  assert.equal(diag.code, "ER_ACCESS_DENIED_ERROR");
  assert.equal(diag.errno, 1045);
  assert.equal(diag.sqlState, "28000");
  assert.equal(diag.fatal, true);

  const formatted = formatSafeErrorDiag(err);
  assert.equal(formatted, "name=MysqlError code=ER_ACCESS_DENIED_ERROR errno=1045 sqlState=28000 fatal=true");
  assert.equal(formatted.includes(secret), false);
  assert.equal(formatted.includes("anna@test.am"), false);

  const unsafe = {
    name: "weird name with secret",
    code: `bad code ${secret}`,
    sqlState: "bad state!",
    cause: { code: "ECONNREFUSED" },
  };
  assert.equal(formatSafeErrorDiag(unsafe), "name=Error code=ERR causeCode=ECONNREFUSED");
});

test("ensureSchema logs db_connect failure, schema_init failure, and success without leaking secrets", async () => {
  const secret = "Db$PassValueShouldNeverAppear";

  // 1. db_connect failure (e.g. MySQL 1045)
  const connectErr = new Error(`Access denied for user 'dbuser'@'localhost' password=${secret}`);
  connectErr.code = "ER_ACCESS_DENIED_ERROR";
  connectErr.errno = 1045;
  connectErr.sqlState = "28000";
  connectErr.fatal = true;

  let caughtConnect = null;
  const connectLogs = await captureConsoleError(async () => {
    try {
      await ensureSchema({
        getConnection: async () => {
          throw connectErr;
        },
      });
    } catch (err) {
      caughtConnect = err;
    }
  });
  assert.equal(caughtConnect?.diagStage, "db_connect");
  assert.equal(caughtConnect?.status, undefined);
  assert.equal(connectLogs.length, 1);
  assert.match(connectLogs[0], /stage=db_connect ok=false/);
  assert.match(connectLogs[0], /code=ER_ACCESS_DENIED_ERROR errno=1045 sqlState=28000 fatal=true/);
  assert.equal(connectLogs[0].includes(secret), false);
  assert.equal(connectLogs[0].includes("dbuser"), false);

  // 2. schema_init failure on step 3 (genealogy_users) + verifies release()
  let released = 0;
  let queryCount = 0;
  const ddlErr = new Error(`CREATE command denied for 'dbuser' ${secret}`);
  ddlErr.code = "ER_TABLEACCESS_DENIED_ERROR";
  ddlErr.errno = 1142;
  ddlErr.sqlState = "42000";

  let caughtDdl = null;
  const ddlLogs = await captureConsoleError(async () => {
    try {
      await ensureSchema({
        getConnection: async () => ({
          query: async () => {
            queryCount += 1;
            if (queryCount === 3) throw ddlErr;
          },
          release: () => {
            released += 1;
          },
        }),
      });
    } catch (err) {
      caughtDdl = err;
    }
  });
  assert.equal(released, 1);
  assert.equal(caughtDdl?.diagStage, "schema_init");
  assert.equal(caughtDdl?.diagTable, "genealogy_users");
  assert.match(ddlLogs[0], /stage=db_connect ok=true/);
  assert.match(ddlLogs[1], /stage=schema_init ok=false step=3\/4 table=genealogy_users/);
  assert.match(ddlLogs[1], /code=ER_TABLEACCESS_DENIED_ERROR errno=1142 sqlState=42000/);
  assert.equal(ddlLogs.join("\n").includes(secret), false);

  // 3. Full schema_init success + releases connection
  let okReleased = 0;
  const okLogs = await captureConsoleError(async () => {
    await ensureSchema({
      getConnection: async () => ({
        query: async () => [[]],
        release: () => {
          okReleased += 1;
        },
      }),
    });
  });
  assert.equal(okReleased, 1);
  assert.match(okLogs[0], /stage=db_connect ok=true/);
  assert.match(okLogs[1], /stage=schema_init ok=true steps=4/);
});

test("runMysqlAction logs query failure stage and attaches safe diagnostics without leaking payload or message", async () => {
  const email = "private.person@example.test";
  const secret = "Tok$nShouldNotLog";
  const dbErr = new Error(`Query failed for ${email} ${secret}`);
  dbErr.code = "ER_NO_SUCH_TABLE";
  dbErr.errno = 1146;
  dbErr.sqlState = "42S02";

  let caught = null;
  const logs = await captureConsoleError(async () => {
    try {
      await runMysqlAction(
        "genealogy.find_user",
        { identifier: email },
        {
          execute: async () => {
            throw dbErr;
          },
        },
      );
    } catch (err) {
      caught = err;
    }
  });
  assert.equal(caught?.status, 500);
  assert.equal(caught?.message, "Database error");
  assert.equal(caught?.diagStage, "query");
  assert.equal(caught?.diagCode, "ER_NO_SUCH_TABLE");
  assert.equal(caught?.diagErrno, 1146);
  assert.equal(caught?.diagSqlState, "42S02");
  assert.equal(logs.length, 1);
  assert.match(logs[0], /stage=query action=genealogy\.find_user ok=false/);
  assert.match(logs[0], /code=ER_NO_SUCH_TABLE errno=1146 sqlState=42S02/);
  assert.equal(logs[0].includes(email), false);
  assert.equal(logs[0].includes(secret), false);
});
