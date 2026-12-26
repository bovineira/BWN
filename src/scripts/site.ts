import { medicao } from './medicao';
import { fios } from './fios';
(window as any).__bwn = true;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const anima = document.documentElement.classList.contains('anima');

medicao();

/* cabeçalho: some ao descer, volta ao subir, troca de cor com a seção */
const cabeca = $('[data-cabeca]');
const barra = $('[data-progresso]');
let antes = scrollY, pede = 0;
const blocos = $$('[data-tom]');
let caixas: { topo: number; tom: string }[] = [];
const mede = () => { caixas = blocos.map((b) => ({ topo: b.getBoundingClientRect().top + scrollY, tom: b.dataset.tom! })); };
const pinta = () => {
  pede = 0;
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  if (barra) barra.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  if (!cabeca) return;
  let tom = caixas[0]?.tom ?? 'ultramar';
  for (const c of caixas) if (c.topo <= y + 40) tom = c.tom;
  cabeca.classList.toggle('sobre-creme', tom === 'creme');
  cabeca.classList.toggle('solto', y > 24);
  if (Math.abs(y - antes) > 6) { cabeca.classList.toggle('some', y > antes && y > 300); antes = y; }
};
const agenda = () => { pede ||= requestAnimationFrame(pinta); };
mede(); pinta();
addEventListener('scroll', agenda, { passive: true });
new ResizeObserver(() => { mede(); agenda(); }).observe(document.body);

/* menu do celular */
const gaveta = $<HTMLDialogElement>('[data-gaveta]');
const logoGaveta = gaveta && $('.logo', gaveta);
$('[data-abre-menu]')?.addEventListener('click', () => { gaveta?.showModal(); document.documentElement.style.overflow = 'hidden'; requestAnimationFrame(() => requestAnimationFrame(() => logoGaveta?.classList.add('vai'))); });
$('[data-fecha-menu]')?.addEventListener('click', () => gaveta?.close());
gaveta?.addEventListener('close', () => { document.documentElement.style.overflow = ''; logoGaveta?.classList.remove('vai'); });
$$('a', gaveta ?? document.createElement('i')).forEach((a) => a.addEventListener('click', () => gaveta?.close()));

/* entradas: uma vez, quando chega na tela */
if (anima) {
  const olho = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vai'); olho.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  // a logo do rodapé fica no fim da página: não pode depender da margem
  const olhoFim = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vai'); olhoFim.unobserve(e.target); } }), { threshold: 0.5 });
  $$('[data-entra], [data-faixa], .logo[data-desenha]').filter((e) => !gaveta?.contains(e)).forEach((e) => (e.closest('.rodape') ? olhoFim : olho).observe(e));
  // foco por teclado nunca cai em algo invisível
  document.addEventListener('focusin', (e) => (e.target as Element).closest?.('[data-entra]')?.classList.add('vai'));
}
// painéis empilhados: quem navega por teclado nunca fica com o foco atrás do painel de cima
$$('.painel').forEach((p) => p.addEventListener('focusin', (e) => {
  if (!(e.target as Element).matches(':focus-visible') || getComputedStyle(p).position !== 'sticky') return;
  const marca = p.previousElementSibling as HTMLElement;
  scrollTo({ top: marca.getBoundingClientRect().top + scrollY, behavior: 'instant' });
}));
// aviso de cookies: se cobrir o que está em foco, passa para o alto da tela
const aviso = $('[data-aviso]');
if (aviso) {
  const desvia = () => {
    const f = document.activeElement;
    if (aviso.hidden || !f || aviso.contains(f)) return;
    const q = f.getBoundingClientRect(), a = aviso.offsetHeight + 24, lado = q.left < aviso.getBoundingClientRect().right;
    const foca = f !== document.body && f.matches(':focus-visible');
    aviso.classList.toggle('no-alto', foca && lado && q.bottom > innerHeight - a && q.top < innerHeight && q.top >= a);
  };
  document.addEventListener('focusin', () => requestAnimationFrame(desvia));
  addEventListener('scrollend', desvia);
  new MutationObserver(desvia).observe(aviso, { attributes: true, attributeFilter: ['hidden'] });
}
fios(anima);

/* vídeos: só tocam na tela, com botão de pausa */
$$('[data-video]').forEach((caixa) => {
  const v = $<HTMLVideoElement>('video', caixa)!, b = $<HTMLButtonElement>('button', caixa)!;
  let manual = !anima;
  const estado = () => { b.setAttribute('aria-label', v.paused ? 'Tocar vídeo' : 'Pausar vídeo'); caixa.classList.toggle('parado', v.paused); };
  v.addEventListener('play', estado); v.addEventListener('pause', estado); estado();
  b.addEventListener('click', () => { manual = !v.paused; v.paused ? v.play() : v.pause(); });
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !manual) v.play().catch(() => {}); else if (!e.isIntersecting) v.pause(); }, { threshold: 0.35 }).observe(caixa);
});

/* trilho de peças: arrastar com o mouse */
$$('[data-trilho]').forEach((t) => {
  let x = 0, s = 0, ativo = false, andou = false;
  t.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; ativo = true; andou = false; x = e.clientX; s = t.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!ativo) return; const d = e.clientX - x; if (Math.abs(d) > 4) { andou = true; t.classList.add('arrasta'); } t.scrollLeft = s - d; });
  addEventListener('pointerup', () => { ativo = false; t.classList.remove('arrasta'); });
  t.addEventListener('click', (e) => { if (andou) { e.preventDefault(); e.stopPropagation(); } }, true);
  t.addEventListener('dragstart', (e) => e.preventDefault());
  const passo = (n: number) => t.scrollBy({ left: n * t.clientWidth * 0.7, behavior: anima ? 'smooth' : 'auto' });
  const pai = t.closest('section')!;
  $('[data-volta]', pai)?.addEventListener('click', () => passo(-1));
  $('[data-vai]', pai)?.addEventListener('click', () => passo(1));
});

/* quanto tempo você tem */
const tempo = $<HTMLInputElement>('[data-tempo]');
if (tempo) {
  const casa = tempo.closest('section')!, num = $('[data-tempo-numero]', casa)!, uni = $('[data-tempo-unidade]', casa)!;
  const opcoes = $$('[data-resposta]', casa);
  let mexeu = false;
  const muda = () => {
    const h = +tempo.value, qual = h === 0 ? 'faz' : h < 4 ? 'meio' : 'sobra';
    num.textContent = String(h); uni.textContent = h === 1 ? 'hora por semana' : 'horas por semana';
    tempo.style.setProperty('--p', String(h / +tempo.max));
    tempo.setAttribute('aria-valuetext', `${h} ${uni.textContent}`);
    opcoes.forEach((o) => { o.hidden = o.dataset.resposta !== qual; });
  };
  tempo.addEventListener('input', () => { muda(); if (!mexeu) { mexeu = true; window.dispatchEvent(new CustomEvent('bwn:evento', { detail: { event: 'tempo_mexeu' } })); } });
  muda();
}
