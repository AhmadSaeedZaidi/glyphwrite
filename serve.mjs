#!/usr/bin/env node
// Small static file server for running this build locally.
//   node serve.mjs [--port 8080] [--host 127.0.0.1]
// Requires Node.js 20+; no dependencies.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
let port = 8080;
let host = '127.0.0.1';
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--port' && argv[i + 1]) port = parseInt(argv[++i], 10);
  else if (argv[i] === '--host' && argv[i + 1]) host = argv[++i];
}
if (!Number.isFinite(port) || port <= 0 || port > 65535) {
  console.error('Invalid --port');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.wasm': 'application/wasm',
  '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg',
};

http.createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); res.end('Method Not Allowed'); return; }
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let abs = path.resolve(dir, urlPath.replace(/^\/+/, ''));
    if (abs !== dir && !abs.startsWith(dir + path.sep)) { res.writeHead(403); res.end('Forbidden'); return; }
    let stat = fs.existsSync(abs) ? fs.statSync(abs) : null;
    if (stat && stat.isDirectory()) {
      if (!urlPath.endsWith('/')) { res.writeHead(301, { Location: urlPath + '/' }); res.end(); return; }
      abs = path.join(abs, 'index.html');
      stat = fs.existsSync(abs) ? fs.statSync(abs) : null;
    }
    if (!stat || !stat.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('404 Not Found'); return; }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(abs).pipe(res);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('500');
  }
}).on('error', (err) => { console.error('Server error: ' + err.message); process.exit(1); })
  .listen(port, host, () => {
    console.log('Glyphwright Inkfall (obfuscated web build) -> http://' + host + ':' + port + '/');
    console.log('Ctrl+C to stop');
  });
