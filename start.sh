#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
DIST_DIR="$PROJECT_DIR/dist"
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DEPLOY_FILE="$WEB_DIR/deployment-output.json"
STAMP="$WEB_DIR/dependencies.sha256"

now_ms() { date +%s%3N; }
log_timing() {
  local label="$1" start="$2" end
  end="$(now_ms)"
  printf '[timing] %s: %d ms\n' "$label" "$((end - start))" >&2
}
timed() {
  local label="$1"; shift
  local start end status=0
  start="$(now_ms)"
  set +e
  "$@"
  status=$?
  set -e
  end="$(now_ms)"
  printf '[timing] %s: %d ms\n' "$label" "$((end - start))" >&2
  return "$status"
}

# Compare package manifests against the dependency stamp kept in worker metadata.
start="$(now_ms)"
DEP_HASH="$(node -e 'const fs=require("fs"),crypto=require("crypto");const h=crypto.createHash("sha256");for(const f of ["package.json","package-lock.json"]){if(fs.existsSync(f))h.update(fs.readFileSync(f))}process.stdout.write(h.digest("hex"))')"
log_timing "compute dependency fingerprint" "$start"

installed_hash="$(cat "$STAMP" 2>/dev/null || true)"
if [[ ! -f node_modules/vite/bin/vite.js || "$installed_hash" != "$DEP_HASH" ]]; then
  if [[ -f package-lock.json ]]; then
    timed "npm ci" npm ci --no-audit --no-fund
  else
    timed "npm install" npm install --no-audit --no-fund
  fi
  timed "record dependency fingerprint" bash -c 'mkdir -p "$1" && printf "%s" "$2" > "$3"' _ "$WEB_DIR" "$DEP_HASH" "$STAMP"
else
  printf '[timing] dependencies already up to date: 0 ms\n' >&2
fi

timed "vite build" node node_modules/vite/bin/vite.js build --base ./
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  printf 'Build did not produce %s/index.html\n' "$DIST_DIR" >&2
  exit 1
fi

timed "write deployment-output.json" node -e 'const fs=require("fs"),path=require("path");fs.mkdirSync(path.dirname(process.argv[1]),{recursive:true});fs.writeFileSync(process.argv[1],JSON.stringify({project:process.argv[2],directory:process.argv[3]}))' "$DEPLOY_FILE" "$PROJECT_DIR" "$DIST_DIR"

printf '[timing] starting static preview server on port %s in foreground\n' "$PORT" >&2
read -r -d '' SERVER_JS <<'NODE' || true
import { createServer } from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { resolve, join, extname } from 'node:path';

const root = resolve(process.env.STATIC_ROOT);
const port = Number(process.env.STATIC_PORT || 3000);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const server = createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      res.end();
      return;
    }
    const url = new URL(req.url || '/', 'http://localhost');
    const requested = decodeURIComponent(url.pathname);
    const candidate = resolve(root, '.' + requested);
    if (candidate !== root && !candidate.startsWith(root + '/')) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    let file = candidate;
    let stat;
    try {
      stat = statSync(file);
      if (stat.isDirectory()) {
        file = join(file, 'index.html');
        stat = statSync(file);
      }
    } catch {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    if (!stat.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': mime[extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(readFileSync(file));
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.on('error', error => {
  console.error(error);
  process.exit(1);
});
server.listen(port, '0.0.0.0', () => {
  console.log(`[timing] static preview server listening on http://0.0.0.0:${port} serving ${root}`);
});
NODE
export STATIC_ROOT="$DIST_DIR"
export STATIC_PORT="$PORT"
exec /usr/bin/time -p node --input-type=module -e "$SERVER_JS"
