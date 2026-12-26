// Tudo o que muda sem mexer no desenho do site fica aqui.
export const site = {
  nome: 'BWN',
  url: 'https://www.bwnmidia.com',
  // A CONFIRMAR COM O CARLOS: existem três números no site antigo (finais 6428, 1220 e 1193).
  whatsapp: '5571993636428',
  instagram: 'https://www.instagram.com/bwnmidia/',
  instagramArroba: '@bwnmidia',
  emailPrivacidade: 'carlos.almeida.alencar@gmail.com', // o mesmo já usado nas páginas dos apps
  gtm: 'GTM-PWD74GDG', // só carrega em www.bwnmidia.com e depois do "aceitar"
};

export const zap = (texto: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;

export type Servico = {
  id: string; href: string; nome: string; curto: string; tom: 'creme' | 'ultramar';
  titulo: string; resumo: string; recebe: string[]; precisa: string[]; fora: string;
  perguntas: { p: string; r: string }[]; seoTitulo: string; seoDescricao: string;
};

const donos = { p: 'De quem são os arquivos?', r: 'Seus. O que for entregue fica com a sua empresa, inclusive para usar em outros canais.' };
const preco = { p: 'Quanto custa?', r: 'Depende do que você precisa. A gente conversa, manda uma proposta por escrito com valor e prazo, e só começa depois do seu ok.' };

export const servicos: Servico[] = [
  {
    id: 'criativos', href: '/criativos-com-ia', nome: 'Criativos', curto: 'Imagens para anúncio e post', tom: 'creme',
    titulo: 'Criativos com IA que não parecem feitos por IA.',
    resumo: 'Imagens para anúncio, post e campanha. Cada peça parte de uma ideia e de um objeto real, não de um modelo pronto.',
    recebe: ['Conceito e texto de cada peça', 'Imagens nos formatos de feed, stories e anúncio', 'Variações para testar sem refazer tudo', 'Arquivos finais, prontos para subir'],
    precisa: ['Fotos do produto ou do lugar, do jeito que estiverem', 'O que você quer vender e para quem', 'Sua logo e suas cores, se já tiver'],
    fora: 'Verba de anúncio não entra: ela é paga direto ao Google ou à Meta.',
    perguntas: [
      { p: 'Dá para usar o meu produto de verdade?', r: 'Sim, e é o melhor caminho. Você manda fotos do produto e a cena é criada em volta dele. A gente confere forma, cor e rótulo antes de entregar.' },
      preco, donos,
    ],
    seoTitulo: 'Criativos com IA para anúncios e posts', seoDescricao: 'Imagens para anúncio, post e campanha, com conceito próprio e o seu produto de verdade. Feitas com IA e revisadas por gente, em Salvador, para todo o Brasil.',
  },
  {
    id: 'videos', href: '/videos-com-ia', nome: 'Vídeos', curto: 'Reels, anúncios e animações', tom: 'ultramar',
    titulo: 'Vídeos com IA para vender e explicar.',
    resumo: 'Reels, anúncios e animações. Do roteiro ao arquivo final, com corte, legenda, trilha e movimento.',
    recebe: ['Roteiro com gancho e chamada', 'Edição com legenda, trilha e efeitos', 'Cenas e animações criadas com IA quando não houver filmagem', 'Versões vertical e horizontal'],
    precisa: ['Vídeos gravados no celular, se tiver', 'O assunto ou a oferta', 'Quem aparece e quem aprova'],
    fora: 'Gravação no local é combinada à parte.',
    perguntas: [
      { p: 'Preciso aparecer no vídeo?', r: 'Não. Dá para fazer com cenas criadas, produto, tela gravada ou narração. Se você topar aparecer, melhor ainda: gente aproxima.' },
      preco, donos,
    ],
    seoTitulo: 'Vídeos com IA para Reels e anúncios', seoDescricao: 'Reels, anúncios e animações com IA, do roteiro ao arquivo final, com legenda, trilha e revisão humana.',
  },
  {
    id: 'sites', href: '/criacao-de-sites', nome: 'Sites', curto: 'Página que explica e recebe contato', tom: 'creme',
    titulo: 'Um site que diz o que você faz em dez segundos.',
    resumo: 'Site completo ou página de destino para anúncio. Rápido no celular, com o contato no lugar certo.',
    recebe: ['Texto, desenho e programação', 'Versão pensada para o celular', 'Botões e formulário medidos separadamente', 'Site no ar, no seu domínio'],
    precisa: ['O que você vende e para quem', 'Fotos do negócio, do time ou do trabalho', 'Acesso ao domínio, se já existir'],
    fora: 'Domínio, hospedagem e ferramentas pagas ficam no seu nome e na sua conta.',
    perguntas: [
      { p: 'Já tenho um site. Precisa começar do zero?', r: 'Nem sempre. A gente olha o que existe e diz com franqueza se vale arrumar ou refazer.' },
      preco, donos,
    ],
    seoTitulo: 'Criação de sites e páginas para anúncio', seoDescricao: 'Site ou página de destino rápida no celular, com texto claro e contato no lugar certo. Para pequenas e médias empresas de todo o Brasil.',
  },
  {
    id: 'agentes', href: '/agentes-de-ia', nome: 'Agentes de IA', curto: 'Tarefas repetidas no automático', tom: 'ultramar',
    titulo: 'Agentes de IA com limite, registro e botão de desligar.',
    resumo: 'Um agente responde, organiza e avisa dentro das regras que você definir. O que é sério continua passando por uma pessoa.',
    recebe: ['Mapa do que vale automatizar e do que não vale', 'Agente ligado às ferramentas que você já usa', 'Regras: o que ele lê, o que ele altera e quem aprova', 'Registro do que foi feito e treino para o time'],
    precisa: ['Uma tarefa que se repete toda semana', 'As ferramentas onde ela acontece hoje', 'Alguém da empresa para aprovar as regras'],
    fora: 'Assinaturas das ferramentas ficam na sua conta.',
    perguntas: [
      { p: 'O agente pode falar besteira para o meu cliente?', r: 'Pode errar, como qualquer sistema. Por isso ele começa com poucas permissões, passa para uma pessoa quando não sabe e tudo fica registrado.' },
      preco, { p: 'E se eu quiser desligar?', r: 'Desliga. O agente fica nas suas contas e a gente mostra como pausar.' },
    ],
    seoTitulo: 'Agentes de IA para pequenas e médias empresas', seoDescricao: 'Agentes que respondem, organizam e avisam dentro das regras que você define, com aprovação humana e registro de tudo.',
  },
];
