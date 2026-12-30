import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../out');
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8' };
createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { pathname = '/'; }
  const relative = path.normalize(pathname).replace(/^([/\\]|\.\.(?:[/\\]|$))+/, '');
  let file = path.resolve(root, relative);
  if (!file.startsWith(`${root}${path.sep}`) && file !== root) file = path.join(root, '404.html');
  if (pathname.endsWith('/')) file = path.join(file, 'index.html');
  else if (fs.existsSync(path.join(file, 'index.html'))) {
    res.writeHead(301, { Location: `${pathname}/${new URL(req.url, 'http://localhost').search}` }); res.end(); return;
  }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { file = path.join(root, '404.html'); res.statusCode = 404; }
  res.setHeader('Content-Type', mime[path.extname(file).toLowerCase()] ?? 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}).listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
