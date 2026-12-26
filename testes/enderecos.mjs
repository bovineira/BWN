// Confere os endereços dos apps e os redirecionamentos antigos.
// Uso: node testes/enderecos.mjs                    (site montado em dist/, com as regras do vercel.json)
//      node testes/enderecos.mjs https://www.bwnmidia.com   (site no ar)
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { servir } from '../scripts/servir.mjs';

const lista = JSON.parse(await readFile(new URL('./enderecos-apps.json', import.meta.url)));
const vercel = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url)));
let base = process.argv[2]?.replace(/\/$/, '');
let servidor;
if (!base) { servidor = await servir(0); base = `http://localhost:${servidor.address().port}`; }

let falhas = 0;
const diz = (ok, texto) => { if (!ok) falhas++; console.log(`${ok ? 'ok   ' : 'FALHA'} ${texto}`); };
const pega = (u) => fetch(base + u, { redirect: 'manual', signal: AbortSignal.timeout(20000) });

await Promise.all(lista.enderecos.map(async (e) => {
  try {
    const r = await pega(e.url); const corpo = Buffer.from(await r.arrayBuffer());
    const erros = [];
    if (r.status !== 200) erros.push(`status ${r.status}`);
    if (!(r.headers.get('content-type') || '').startsWith(e.tipo)) erros.push(`tipo ${r.headers.get('content-type')}`);
    if (createHash('sha256').update(corpo).digest('hex') !== e.sha256) erros.push('conteúdo mudou');
    if (e.contem && !corpo.toString().includes(e.contem)) erros.push(`falta ${e.contem}`);
    diz(!erros.length, `${e.url} ${erros.join(', ')}`);
  } catch (erro) { diz(false, `${e.url} ${erro.message}`); }
}));
await Promise.all(lista.arquivos.map(async (u) => { const r = await pega(u); diz(r.status === 200, `${u} ${r.status}`); }));

if (servidor) {
  for (const { source, destination } of vercel.redirects ?? []) {
    if (source.includes('(') || source.includes(':')) continue;
    const r = await pega(source);
    const destino = r.headers.get('location');
    const fim = destino?.startsWith('/') ? (await pega(destino.split('#')[0])).status : '-';
    diz([301, 302, 307, 308].includes(r.status) && destino === destination && fim === 200, `${source} -> ${destination} (${r.status}, destino ${fim})`);
  }
  diz((await pega('/endereco-que-nao-existe')).status === 404, 'endereço inexistente responde 404');
}
servidor?.close();
console.log(falhas ? `\n${falhas} FALHA(S): não publique.` : '\nTudo certo.');
process.exit(falhas ? 1 : 0);
