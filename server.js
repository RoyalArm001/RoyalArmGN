// Production startup file for cPanel "Setup Node.js App" (CloudLinux Passenger).
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const next = require("next");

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
