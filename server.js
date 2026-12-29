// Production startup file for cPanel "Setup Node.js App" (CloudLinux Passenger).
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const next = require("next");

function loadEnvFile(filename, overrideExisting) {
  const full = path.join(__dirname, filename);
  if (!fs.existsSync(full)) return false;
  const lines = fs.readFileSync(full, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!key) continue;
    if (overrideExisting || process.env[key] === undefined || process.env[key] === "") {
      process.env[key] = val;
    }
  }
  return true;
}

// Load cPanel .env first, then optional .env.local overrides (never wipe real shell vars)
const loadedEnvFiles = [];
if (loadEnvFile(".env", false)) loadedEnvFiles.push(".env");
if (loadEnvFile(".env.local", false)) loadedEnvFiles.push(".env.local");

const WATCHED_DB_ENV_KEYS = ["DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD"];
const dbEnvBeforePrepare = Object.fromEntries(WATCHED_DB_ENV_KEYS.map((k) => [k, process.env[k]]));

for (const dir of ["data", "tmp", "logs", "backups"]) {
  try {
    fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
  } catch {}
}

const port = Number(process.env.PORT || 3000);
const hostname = process.env.HOST || "127.0.0.1";
const app = next({ dev: false, dir: __dirname, hostname, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const mutatedDbKeys = WATCHED_DB_ENV_KEYS.filter((k) => process.env[k] !== dbEnvBeforePrepare[k]);
    for (const k of WATCHED_DB_ENV_KEYS) delete dbEnvBeforePrepare[k];
    console.log(
      `[RoyalArm GEN] stage=next_prepare env_files=${loadedEnvFiles.length ? loadedEnvFiles.join(",") : "none"} db_env_mutated=${mutatedDbKeys.length ? mutatedDbKeys.join(",") : "none"}`,
    );
    const mode = process.env.DB_NAME && process.env.DB_USER && process.env.DB_PASSWORD
      ? `mysql-direct (${process.env.DB_HOST || "localhost"}:${process.env.DB_PORT || 3306}/${process.env.DB_NAME})`
      : (process.env.MAIN_DB_API_URL ? "https-bridge" : "UNCONFIGURED");
    console.log(`[RoyalArm GEN] DB mode: ${mode}`);

    const server = http.createServer((req, res) => {
      handle(req, res);
    });

    server.listen(port, hostname, () => {
      console.log(`[RoyalArm GEN] Listening on http://${hostname}:${port}`);
    });

    const shutdown = (sig) => {
      console.log(`[RoyalArm GEN] Received ${sig}, shutting down cleanly...`);
      server.close(() => process.exit(0));
      setTimeout(() => process.exit(0), 5000).unref();
    };
    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  })
  .catch((err) => {
    console.error("[RoyalArm GEN] Startup failed:", err);
    process.exit(1);
  });
