#!/usr/bin/env bash
# cPanel automated Git release watcher & zero-data-loss updater for RoyalArm GEN.
# Run via cPanel Cron Job every 1-2 minutes:
#   * * * * * flock -n /tmp/royalarm-gen-update.lock bash /home/USER/royalarm-gen/scripts/cpanel-auto-update.sh >> /home/USER/royalarm-gen/logs/update.log 2>&1
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$APP_DIR"

mkdir -p "$APP_DIR/data" "$APP_DIR/tmp" "$APP_DIR/logs" "$APP_DIR/backups"

# Ensure Node.js & npm (including CloudLinux cPanel nodevenv) are on PATH in cron
if ! command -v npm >/dev/null 2>&1 || ! command -v node >/dev/null 2>&1; then
  for bin_dir in \
    "$HOME"/nodevenv/*/22/bin \
    "$HOME"/nodevenv/*/*/22/bin \
    /opt/alt/alt-nodejs22/root/usr/bin \
    "$HOME"/nodevenv/*/bin \
    "$HOME"/nodevenv/*/*/bin \
    "$HOME"/nodevenv/*/*/*/bin \
    /opt/alt/alt-nodejs*/root/usr/bin \
    "$HOME"/.nvm/versions/node/*/bin \
    /usr/local/bin; do
    if [[ -x "$bin_dir/node" && -x "$bin_dir/npm" ]]; then
      PATH="$bin_dir:$PATH"
      export PATH
      break
    fi
  done
fi

# Load optional env vars safely from .env and .env.local (never print secrets)
load_env() {
  local f="$1"
  [[ -f "$f" ]] || return 0
  while IFS='=' read -r k v; do
    [[ -z "$k" || "$k" =~ ^# ]] && continue
    v="${v%$'\r'}"
    v="${v%\"}"
    v="${v#\"}"
    export "$k=$v"
  done < "$f"
}
load_env "$APP_DIR/.env"
load_env "$APP_DIR/.env.local"
GEN_APP_URL="${GEN_APP_URL:-${APP_URL:-}}"

WAIT_SEC="${GEN_UPDATE_WAIT_SEC:-30}"
NOTICE_FILE="$APP_DIR/data/update-notice.json"
DEPLOYED_TAG_FILE="$APP_DIR/.last-deployed-tag"
BRANCH="${GEN_DEPLOY_BRANCH:-main}"

write_notice() {
  local tag="$1"
  local now_ms reload_ms expires_ms
  now_ms="$(date +%s)000"
  reload_ms="$(( ( $(date +%s) + WAIT_SEC ) * 1000 ))"
  expires_ms="$(( ( $(date +%s) + WAIT_SEC + 180 ) * 1000 ))"
  cat > "${NOTICE_FILE}.tmp" <<EOF
{
  "active": true,
  "phase": "preparing",
  "message": "Կա նոր թարմացում (${tag})․ տվյալները կպահպանվեն, կայքը կթարմացվի ${WAIT_SEC} վայրկյանում…",
  "startedAt": ${now_ms},
  "reloadAt": ${reload_ms},
  "expiresAt": ${expires_ms},
  "countdownSec": ${WAIT_SEC},
  "targetTag": "${tag}",
  "updatedBy": "cpanel-auto-update"
}
EOF
  mv -f "${NOTICE_FILE}.tmp" "$NOTICE_FILE"

  # Also notify running HTTP app directly if token & URL are configured
  if [[ -n "${GEN_UPDATE_TOKEN:-}" && -n "${GEN_APP_URL:-}" ]]; then
    curl -fsS -m 5 -X POST "${GEN_APP_URL%/}/api/gen/version" \
      -H "Authorization: Bearer ${GEN_UPDATE_TOKEN}" \
      -H "Content-Type: application/json" \
      -d "{\"action\":\"announce\",\"countdownSec\":${WAIT_SEC},\"targetTag\":\"${tag}\"}" >/dev/null 2>&1 || true
  fi
}

clear_notice() {
  rm -f "$NOTICE_FILE" "${NOTICE_FILE}.tmp"
  if [[ -n "${GEN_UPDATE_TOKEN:-}" && -n "${GEN_APP_URL:-}" ]]; then
    curl -fsS -m 5 -X POST "${GEN_APP_URL%/}/api/gen/version" \
      -H "Authorization: Bearer ${GEN_UPDATE_TOKEN}" \
      -H "Content-Type: application/json" \
      -d '{"action":"clear"}' >/dev/null 2>&1 || true
  fi
}

# Fetch latest commits and release tags from GitHub
if ! git fetch --force origin "$BRANCH" --tags --prune >/dev/null 2>&1; then
  echo "[$(date -u +%FT%TZ)] WARN: git fetch failed; skipping update check."
  exit 0
fi

LATEST_TAG="$(git tag -l 'v[0-9]*.[0-9]*.[0-9]*' --sort=-v:refname | head -n1 || true)"
if [[ -n "$LATEST_TAG" ]]; then
  TARGET_REF="$LATEST_TAG"
else
  TARGET_REF="$(git rev-parse --short "origin/${BRANCH}")"
fi

CURRENT_TAG="$(cat "$DEPLOYED_TAG_FILE" 2>/dev/null || true)"
CURRENT_COMMIT="$(git rev-parse HEAD)"
# Dereference annotated tags to their underlying commit SHA (otherwise rev-parse returns the tag object SHA)
TARGET_COMMIT="$(git rev-parse "${TARGET_REF}^{commit}")"

if [[ "$CURRENT_COMMIT" == "$TARGET_COMMIT" && "$CURRENT_TAG" == "$TARGET_REF" ]]; then
  exit 0
fi

echo "[$(date -u +%FT%TZ)] New update detected: ${CURRENT_TAG:-$CURRENT_COMMIT} -> ${TARGET_REF} (${TARGET_COMMIT:0:7})"

# 1. Notify all active users immediately (30-second countdown + auto-save trigger)
write_notice "$TARGET_REF"
echo "[$(date -u +%FT%TZ)] Announced 30s countdown to active users. Waiting ${WAIT_SEC}s for auto-save..."

# 2. Backup current .next build for instant rollback
STAMP="$(date -u +%Y%m%d-%H%M%S)"
ROLLBACK_DIR="$APP_DIR/backups/rollback-${STAMP}"
mkdir -p "$ROLLBACK_DIR"
echo "$CURRENT_COMMIT" > "$ROLLBACK_DIR/commit.txt"
if [[ -d "$APP_DIR/.next" ]]; then
  cp -a "$APP_DIR/.next" "$ROLLBACK_DIR/.next"
fi

# 3. Wait 30 seconds so clients save all pending changes
sleep "$WAIT_SEC"

# 4. Pull target release and rebuild
LOCK_BEFORE="$(sha256sum "$APP_DIR/package-lock.json" 2>/dev/null | awk '{print $1}' || true)"

rollback() {
  echo "[$(date -u +%FT%TZ)] ERROR: Update failed! Rolling back to ${CURRENT_COMMIT:0:7}..."
  git checkout --force "$CURRENT_COMMIT" >/dev/null 2>&1 || true
  if [[ -d "$ROLLBACK_DIR/.next" ]]; then
    rm -rf "$APP_DIR/.next"
    cp -a "$ROLLBACK_DIR/.next" "$APP_DIR/.next"
  fi
  clear_notice
  exit 1
}

git checkout --force "$TARGET_COMMIT" || rollback

LOCK_AFTER="$(sha256sum "$APP_DIR/package-lock.json" 2>/dev/null | awk '{print $1}' || true)"
if [[ "$LOCK_BEFORE" != "$LOCK_AFTER" || ! -d "$APP_DIR/node_modules" ]]; then
  echo "[$(date -u +%FT%TZ)] Installing dependencies (package-lock changed)..."
  npm ci --include=dev --prefer-offline --no-audit --no-fund || rollback
fi

echo "[$(date -u +%FT%TZ)] Running production build..."
GOMAXPROCS=1 CPANEL_SKIP_TYPECHECK=1 npm run build || rollback

# 5. Record deployed release, clear preparing banner & trigger clean Passenger restart
echo "$TARGET_REF" > "$DEPLOYED_TAG_FILE"
clear_notice
touch "$APP_DIR/tmp/restart.txt"

# Keep only the 5 most recent rollback snapshots
ls -1dt "$APP_DIR/backups"/rollback-* 2>/dev/null | tail -n +6 | xargs -r rm -rf || true

echo "[$(date -u +%FT%TZ)] Update complete: ${TARGET_REF} (${TARGET_COMMIT:0:7}). Passenger restart triggered."
