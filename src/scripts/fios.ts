/* A linha da logo que desce ligando as seções.
   data-fio="x,y x,y ..." em % da seção (primeiro ponto pode vir de um elemento: data-de="seletor").
   A caneta (se houver) anda na ponta. Só lê a rolagem, nunca mexe nela. */
type P = { x: number; y: number };
const curva = (p: P[]) => {
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c, k = 0.19;
    d += `C${b.x + (c.x - a.x) * k} ${b.y + (c.y - a.y) * k} ${c.x - (e.x - b.x) * k} ${c.y - (e.y - b.y) * k} ${c.x} ${c.y}`;
  }
  return d;
};
export function fios(anima: boolean) {
  const lista = [...document.querySelectorAll<SVGSVGElement>('svg[data-fio]')].map((svg) => ({
    svg, casa: svg.closest<HTMLElement>('section')!, path: svg.querySelector('path')!, caneta: svg.querySelector<SVGGElement>('[data-caneta]'),
    total: 0, topo: 0, alto: 0, atual: -1,
  }));
  if (!lista.length) return;
  let quadro = 0;
  const monta = () => {
    const cel = innerWidth < 900;
    for (const f of lista) {
      const r = f.casa.getBoundingClientRect(); f.topo = r.top + scrollY; f.alto = r.height;
      const pts = ((cel && f.svg.dataset.fioCel) || f.svg.dataset.fio!).trim().split(/\s+/).map((s) => { const [x, y] = s.split(',').map(Number); return { x: (x / 100) * r.width, y: (y / 100) * r.height }; });
      const de = f.svg.dataset.de && document.querySelector(f.svg.dataset.de);
      if (de) { const q = de.getBoundingClientRect(); const y = q.top - r.top + q.height * (84.9 / 439), x = q.right - r.left - q.width * (9.2 / 1995); pts.unshift({ x, y }, { x: x + r.width * 0.05, y: y + 2 }); }
      const ate = f.svg.dataset.ate && document.querySelector(f.svg.dataset.ate);
      if (ate) { const q = ate.getBoundingClientRect(), y = q.top - r.top + q.height / 2; pts.push({ x: q.right - r.left + 14, y: y - 6 }, { x: q.right - r.left - 12, y }); }
      f.path.setAttribute('d', curva(pts));
      f.total = f.path.getTotalLength(); f.atual = -1;
      f.path.style.strokeDasharray = `${f.total} ${f.total + 20}`;
    }
    anda();
  };
  const anda = () => {
    quadro = 0;
    for (const f of lista) {
      const ini = f.svg.dataset.inicio === 'topo' ? f.topo : f.topo - innerHeight * 0.62;
      const fim = f.svg.dataset.inicio === 'topo' ? f.topo + f.alto * 0.72 : f.topo + f.alto - innerHeight * 0.62;
      const t = anima ? Math.max(0, Math.min(1, (scrollY - ini) / Math.max(1, fim - ini))) : f.svg.dataset.inicio === 'topo' ? 0 : 1;
      if (t === f.atual) continue;
      f.atual = t;
      f.path.style.strokeDashoffset = String(f.total * (1 - t));
      f.path.style.visibility = t === 0 ? 'hidden' : 'visible';
      if (f.caneta) {
        const abre = f.svg.dataset.inicio === 'topo';
        if (abre && !document.documentElement.classList.contains('escreveu')) continue; // a abertura ainda está escrevendo
        const p = f.path.getPointAtLength(f.total * t);
        f.caneta.setAttribute('transform', `translate(${p.x} ${p.y})`);
        f.caneta.style.opacity = (abre || t > 0.002) && t < 0.998 ? '1' : '0';
      }
    }
  };
  const pede = () => { quadro ||= requestAnimationFrame(anda); };
  monta();
  addEventListener('scroll', pede, { passive: true });
  let w = innerWidth, alto = 0;
  new ResizeObserver(() => { const h = document.body.scrollHeight; if (innerWidth !== w || Math.abs(h - alto) > 2) { w = innerWidth; alto = h; monta(); } }).observe(document.body);
  addEventListener('bwn:escreveu', () => { lista.forEach((f) => (f.atual = -1)); pede(); });
  document.fonts?.ready.then(monta);
}
