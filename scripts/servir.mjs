// Serve dist/ no Mac com as mesmas regras do vercel.json (reescritas, redirecionamentos, 404).
// Uso: node scripts/servir.mjs [porta]
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(raiz, 'dist');
const tipos = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', txt: 'text/plain; charset=utf-8', xml: 'application/xml', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', woff2: 'font/woff2', pdf: 'application/pdf', mp4: 'video/mp4', ico: 'image/x-icon' };

const achar = async (url) => {
  const alvo = path.join(dist, decodeURIComponent(url));
  if (alvo !== dist && !alvo.startsWith(dist + path.sep)) return null;
  for (const c of [alvo, path.join(alvo, 'index.html'), alvo + '.html']) {
    if ((await stat(c).catch(() => null))?.isFile()) return c;
  }
  return null;
};

export async function servir(porta) {
  const v = JSON.parse(await readFile(path.join(raiz, 'vercel.json')));
  const s = http.createServer(async (req, res) => {
    try {
      const { pathname, search } = new URL(req.url, 'http://x');
      const limpo = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
      const red = v.redirects?.find((r) => r.source === limpo);
      if (red) {
        const [p, h] = red.destination.split('#');
        res.writeHead(red.permanent ? 308 : 307, { location: p + search + (h ? '#' + h : '') });
        return res.end();
      }
      let arq = await achar(limpo);
      if (!arq) { const rw = v.rewrites?.find((r) => r.source === limpo); if (rw) arq = await achar(rw.destination); }
      const status = arq ? 200 : 404;
      arq ??= path.join(dist, '404.html');
      let corpo = await readFile(arq);
      const ext = path.extname(arq).slice(1);
      const h = { 'content-type': tipos[ext] ?? 'application/octet-stream', 'cache-control': pathname.startsWith('/_astro/') ? 'public,max-age=31536000,immutable' : 'no-cache' };
      const faixa = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
      if (faixa) {
        const ini = +faixa[1], fim = faixa[2] ? Math.min(+faixa[2], corpo.length - 1) : corpo.length - 1;
        res.writeHead(206, { ...h, 'accept-ranges': 'bytes', 'content-range': `bytes ${ini}-${fim}/${corpo.length}`, 'content-length': fim - ini + 1 });
        return res.end(corpo.subarray(ini, fim + 1));
      }
      if (/html|css|js|svg|xml|json|txt/.test(ext) && /gzip/.test(req.headers['accept-encoding'] ?? '')) { corpo = gzipSync(corpo); h['content-encoding'] = 'gzip'; }
      res.writeHead(status, { ...h, 'content-length': corpo.length });
      res.end(req.method === 'HEAD' ? undefined : corpo);
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  });
  await new Promise((ok) => s.listen(porta, ok));
  return s;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const p = Number(process.argv[2] || 3004); await servir(p); console.log(`Site em http://localhost:${p}`);
}
