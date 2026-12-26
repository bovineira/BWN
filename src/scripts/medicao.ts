/* Medição: eventos separados e origem guardada só no navegador da pessoa.
   O GTM só carrega em www.bwnmidia.com e depois do "Aceitar". Nada de "qualquer clique em link". */
type Dados = Record<string, string | number | undefined>;
const CHAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid'];
const w = window as any;
const le = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const grava = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } };

const daUrl = (): Record<string, string> => {
  const q = new URLSearchParams(location.search), o: Record<string, string> = {};
  for (const c of CHAVES) { const v = q.get(c); if (v) o[c] = v.slice(0, 200); }
  return o;
};
let memoria: Record<string, string> = {};
const guarda = () => {
  try { memoria = JSON.parse(sessionStorage.getItem('bwn_origem') || '{}'); } catch { /* vazio */ }
  const u = daUrl();
  if (Object.keys(u).length) { memoria = { ...u, entrada: location.pathname }; }
  else if (!memoria.entrada) memoria.entrada = location.pathname;
  try { sessionStorage.setItem('bwn_origem', JSON.stringify(memoria)); } catch { /* vazio */ }
  if (le('bwn_cookies') === 'sim') grava('bwn_origem', JSON.stringify({ ...memoria, quando: Date.now() }));
};
export const origem = (): Record<string, string> => {
  if (memoria.utm_source || memoria.gclid || memoria.gbraid || memoria.wbraid || memoria.fbclid) return memoria;
  try { const g = JSON.parse(le('bwn_origem') || 'null'); if (g && Date.now() - g.quando < 90 * 864e5) return { ...g, ...memoria }; } catch { /* vazio */ }
  return memoria;
};
/** Texto curto que vai na mensagem do WhatsApp para casar a conversa com o anúncio. */
export const referencia = () => {
  const o = origem();
  const canal = o.utm_source ? [o.utm_source, o.utm_campaign].filter(Boolean).join('/') : o.gclid || o.gbraid || o.wbraid ? 'google' : o.fbclid ? 'meta' : 'site';
  return `${canal} · ${location.pathname}`.replace(/[^\w\s/.·-]/g, '').slice(0, 80);
};
export const evento = (event: string, dados: Dados = {}) => {
  w.dataLayer = w.dataLayer || [];
  const { quando, ...o } = origem();
  w.dataLayer.push({ event, pagina: location.pathname, ...o, ...dados });
};
const ligaGtm = () => {
  const id = document.body.dataset.gtm;
  if (!id || w.__gtm || location.hostname !== 'www.bwnmidia.com') return;
  w.__gtm = true; w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`; document.head.append(s);
};
export function medicao() {
  guarda();
  const aviso = document.querySelector<HTMLElement>('[data-aviso]');
  const escolha = le('bwn_cookies');
  if (escolha === 'sim') ligaGtm(); else if (!escolha && aviso) { // espera a pessoa ver a primeira tela: nada é medido antes da resposta
    const mostra = () => { aviso.hidden = false; removeEventListener('scroll', rolou); clearTimeout(t); };
    const rolou = () => { if (scrollY > innerHeight * 0.55) mostra(); };
    const t = setTimeout(mostra, 12000); addEventListener('scroll', rolou, { passive: true });
  }
  aviso?.querySelectorAll<HTMLButtonElement>('[data-escolha]').forEach((b) => b.addEventListener('click', () => {
    grava('bwn_cookies', b.dataset.escolha!); aviso.hidden = true;
    if (b.dataset.escolha === 'sim') { guarda(); ligaGtm(); } else { try { localStorage.removeItem('bwn_origem'); } catch { /* vazio */ } if (w.__gtm) location.reload(); }
  }));
  document.querySelectorAll('[data-cookies]').forEach((b) => b.addEventListener('click', () => { if (aviso) { aviso.hidden = false; aviso.querySelector('button')?.focus(); } }));
  addEventListener('bwn:evento', (e) => { const { event, ...d } = (e as CustomEvent).detail; evento(event, d); });

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a');
    if (!a) return;
    if (a.hostname === 'wa.me') {
      const u = new URL(a.href), t = u.searchParams.get('text') || '';
      if (!t.includes('[ref')) { u.searchParams.set('text', `${t}\n[ref: ${referencia()}]`); a.href = u.href; }
      evento('whatsapp_clique', { local: a.dataset.local || 'pagina' });
    } else if (a.dataset.evento) evento(a.dataset.evento);
  }, true);

  document.querySelectorAll<HTMLFormElement>('[data-pedido]').forEach((f) => {
    const q = new URLSearchParams(location.search).get('quero');
    if (q) { const r = f.querySelector<HTMLInputElement>(`input[name="quero"][data-id="${CSS.escape(q)}"]`); if (r) r.checked = true; }
    let comecou = false;
    f.addEventListener('input', (e) => { if (!comecou) { comecou = true; evento('formulario_comecou'); } const c = (e.target as Element).closest('[data-campo]'); if (c) erro(c, ''); });
    const erro = (c: Element, m: string) => {
      const p = c.querySelector<HTMLElement>('.erro')!; p.textContent = m; p.hidden = !m;
      c.querySelectorAll('input').forEach((i) => m ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'));
    };
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(f), g = (k: string) => String(d.get(k) || '').trim();
      let ruim: HTMLElement | null = null;
      f.querySelectorAll<HTMLElement>('[data-campo]').forEach((c) => {
        const vazio = c.hasAttribute('data-obrigatorio') && !g(c.dataset.campo!);
        erro(c, vazio ? c.dataset.obrigatorio! : ''); if (vazio && !ruim) ruim = c.querySelector('input');
      });
      if (ruim) { (ruim as HTMLElement).focus(); return; }
      const texto = `Oi, BWN! Sou ${g('nome')}, ${g('negocio') ? `do negócio ${g('negocio')}` : 'vim pelo site'}.\nQuero: ${g('quero')}.${g('prazo') ? `\nPara quando: ${g('prazo')}.` : ''}\n[ref: ${referencia()}]`;
      const link = `https://wa.me/${document.body.dataset.zap}?text=${encodeURIComponent(texto)}`;
      try { sessionStorage.setItem('bwn_zap', link); } catch { /* vazio */ }
      try { sessionStorage.setItem('bwn_conta', JSON.stringify({ servico: g('quero'), prazo: g('prazo') || 'não disse' })); } catch { /* vazio */ }
      // Abre a conversa em outra aba e deixa a página de obrigado nesta. Se a aba for bloqueada, o botão de lá abre.
      window.open(link, '_blank', 'noopener');
      location.href = '/obrigado';
    });
  });
  // o pedido é contado uma vez, já na página de obrigado: na troca de página o disparo poderia se perder
  if (location.pathname.replace(/\/$/, '') === '/obrigado') try { const d = sessionStorage.getItem('bwn_conta'); if (d) { sessionStorage.removeItem('bwn_conta'); evento('formulario_enviado', JSON.parse(d)); } } catch { /* vazio */ }
  const reabre = document.querySelector<HTMLAnchorElement>('[data-reabre]');
  try { const l = sessionStorage.getItem('bwn_zap'); if (l && reabre) reabre.href = l; } catch { /* vazio */ }
}
