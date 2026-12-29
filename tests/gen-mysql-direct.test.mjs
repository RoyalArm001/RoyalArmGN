import test from "node:test";
import assert from "node:assert/strict";
import { isMainDbConfigured } from "../lib/main-db.js";
import { isDirectMysqlConfigured, runMysqlAction } from "../lib/mysql-direct.js";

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
