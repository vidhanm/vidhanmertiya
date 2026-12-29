// The site on this computer and on phones in the same Wi-Fi. Run: node watch/serve.mjs   Phones send notes, and they appear here.
import { createServer } from 'node:http'; import { readFile, appendFile } from 'node:fs/promises'; import { extname, join, normalize } from 'node:path'; import { fileURLToPath } from 'node:url'; import { networkInterfaces } from 'node:os';
const ROOT = fileURLToPath(new URL('..', import.meta.url)), PORT = 4807, LOG = process.env.NOTES, OPEN = /^\/(index\.html|css\/|js\/|watch\/assets\/|public\/|blog|robots\.txt|$)/;
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4' };
createServer(async (q, r) => {
  const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (q.method === 'POST' && p === '/note') { let t = ''; for await (const c of q) if ((t += c).length > 4000) break; const line = `${q.socket.remoteAddress.replace('::ffff:', '')}  ${t.replace(/[\x00-\x09\x0b-\x1f]/g, ' ')}\n`; process.stdout.write(line); if (LOG) await appendFile(LOG, line); r.writeHead(204).end(); return; }
  try {
    if (!OPEN.test(p)) throw 0; const f = p.endsWith('/') ? p + 'index.html' : p, b = await readFile(join(ROOT, f)), h = { 'content-type': TYPE[extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache', 'accept-ranges': 'bytes' }, m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.range || '');
    if (m) { const a = +m[1], z = Math.min(m[2] ? +m[2] : b.length - 1, b.length - 1); r.writeHead(206, { ...h, 'content-range': `bytes ${a}-${z}/${b.length}`, 'content-length': z - a + 1 }).end(b.subarray(a, z + 1)); } else r.writeHead(200, { ...h, 'content-length': b.length }).end(b);
  } catch { r.writeHead(404).end('not here'); }
}).listen(PORT, () => { console.log(`http://localhost:${PORT}`); for (const l of Object.values(networkInterfaces()).flat()) if (l.family === 'IPv4' && !l.internal) console.log(`http://${l.address}:${PORT}   <- open this on the phone`); });
