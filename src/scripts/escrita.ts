/* A canetinha escreve a logo na abertura, na ordem da vinheta oficial. O texto não espera. */
const raiz = document.documentElement;
const logo = document.querySelector<SVGSVGElement>('#escrita');
const caneta = document.querySelector<SVGGElement>('.hero [data-caneta]');
const casa = document.querySelector<HTMLElement>('.hero');
const pronto = () => { raiz.classList.add('escreveu'); dispatchEvent(new Event('bwn:escreveu')); };
if (logo && caneta && casa) {
  const linhas = [...logo.querySelectorAll('path')].map((p) => ({ p, n: p.getTotalLength() }));
  if (!raiz.classList.contains('anima')) pronto();
  else {
    const tempos = [430, 1350, 620], salto = 130, espera = 220;
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    linhas.forEach(({ p, n }) => { p.removeAttribute('pathLength'); p.style.strokeDasharray = `${n} ${n + 40}`; p.style.strokeDashoffset = String(n + 1); p.style.visibility = 'hidden'; });
    raiz.classList.add('escrevendo');
    const r = casa.getBoundingClientRect(), m = logo.getScreenCTM()!;
    const tela = (q: DOMPoint) => ({ x: q.x * m.a + m.e - r.left, y: q.y * m.d + m.f - r.top });
    const pontas = linhas.map(({ p, n }) => [tela(p.getPointAtLength(0)), tela(p.getPointAtLength(n))]);
    const poe = (x: number, y: number, sobe = 0) => caneta.setAttribute('transform', `translate(${x + sobe * 10} ${y - sobe * 16}) rotate(${-sobe * 5})`);
    caneta.style.opacity = '1'; poe(pontas[0][0].x, pontas[0][0].y);
    let zero = 0;
    const roda = (agora: number) => {
      zero ||= agora;
      let t = agora - zero - espera;
      for (let i = 0; i < linhas.length; i++) {
        const { p, n } = linhas[i];
        if (t < tempos[i]) {
          const f = ease(Math.max(0, t) / tempos[i]);
          p.style.visibility = f > 0.001 ? 'visible' : 'hidden'; p.style.strokeDashoffset = String(n * (1 - f));
          const q = tela(p.getPointAtLength(n * f)); poe(q.x, q.y);
          return requestAnimationFrame(roda);
        }
        p.style.visibility = 'visible'; p.style.strokeDashoffset = '0'; t -= tempos[i];
        if (i < linhas.length - 1) {
          if (t < salto) { const u = ease(t / salto), a = pontas[i][1], b = pontas[i + 1][0]; poe(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, Math.sin(u * Math.PI)); return requestAnimationFrame(roda); }
          t -= salto;
        }
      }
      linhas.forEach(({ p }) => { p.style.strokeDasharray = 'none'; });
      pronto();
    };
    requestAnimationFrame(roda);
  }
}
