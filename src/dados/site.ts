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
  id: string; href: string; nome: string; menu: string; botao: string; frase: string; lista: string[]; tom: 'creme' | 'ultramar';
  titulo: string; resumo: string; frentesTitulo: string; frentes: [string, string][]; recebe: string[]; precisa: string[]; fora: string;
  perguntas: { p: string; r: string }[]; seoTitulo: string; seoDescricao: string;
};

const preco = { p: 'Quanto custa?', r: 'Depende do que a sua empresa precisa. A gente conversa, manda uma proposta por escrito com o que entra, prazo e valor, e só começa depois do seu ok.' };

export const servicos: Servico[] = [
  {
    id: 'trafego', href: '/trafego-pago', nome: 'Tráfego pago', menu: 'Tráfego pago', botao: 'Quero tráfego pago', tom: 'ultramar',
    frase: 'Anúncio no Google, no Instagram e no Facebook, com cada contato rastreado até a origem. Você sabe o que trouxe cliente e o que só gastou verba.',
    lista: ['Google Ads e Meta Ads', 'Rastreamento de contatos e vendas', 'Google Meu Negócio'],
    titulo: 'Anúncio que você sabe de onde trouxe cliente.',
    resumo: 'Google Ads, Meta Ads, rastreamento e Google Meu Negócio, cuidados pela mesma equipe. O anúncio chama, o rastreamento mostra e a verba vai para o que funciona.',
    frentesTitulo: 'Três frentes. Uma conta só.',
    frentes: [
      ['Anúncios', 'Campanhas no Google para quem já procura e no Instagram e Facebook para quem ainda não conhece você. Com criativo, texto e público pensados juntos.'],
      ['Rastreamento', 'Formulário, WhatsApp e ligação medidos separadamente. Assim um clique qualquer não vira “resultado” no relatório.'],
      ['Google Meu Negócio', 'Seu perfil na busca e no Maps com dados certos, fotos, publicações e avaliações respondidas.'],
    ],
    recebe: ['Plano de campanha por objetivo', 'Anúncios criados e testados', 'Rastreamento instalado e conferido', 'Perfil do Google arrumado', 'Relatório que dá para entender'],
    precisa: ['Acesso às contas de anúncio, ou a gente cria no seu nome', 'O que você vende, para quem e quanto vale um cliente', 'Alguém para responder os contatos que chegarem'],
    fora: 'A verba dos anúncios não entra na proposta: ela é paga por você direto ao Google e à Meta.',
    perguntas: [
      { p: 'Vocês garantem resultado?', r: 'Não, e desconfie de quem garante. O que a gente faz é combinar o que vai ser medido, mostrar os números como eles são e ajustar com base neles.' },
      { p: 'Já anunciei e não funcionou. O que muda?', r: 'Primeiro a gente olha o que foi feito: o anúncio, a página, o rastreamento e o atendimento. Muitas vezes o problema não está no anúncio.' },
      { p: 'As contas ficam no meu nome?', r: 'Sim. Conta de anúncio, histórico e perfil do Google são da sua empresa.' },
      preco,
    ],
    seoTitulo: 'Tráfego pago com rastreamento e Google Meu Negócio', seoDescricao: 'Gestão de Google Ads e Meta Ads com rastreamento de contatos e Google Meu Negócio. Agência em Salvador, para todo o Brasil.',
  },
  {
    id: 'social', href: '/social-media', nome: 'Social media', menu: 'Social media', botao: 'Quero social media', tom: 'creme',
    frase: 'Seu Instagram com cara de marca e assunto de cliente. Da ideia ao post no ar, sem depender da sua folga.',
    lista: ['Linha editorial e calendário', 'Posts, carrosséis e Reels', 'Legenda, publicação e acompanhamento'],
    titulo: 'Seu Instagram cuidado toda semana.',
    resumo: 'Planejamento, criação e publicação. Imagem, vídeo e texto com a cara da sua marca, feitos para o seu cliente se reconhecer e chamar.',
    frentesTitulo: 'Rede social é rotina.',
    frentes: [
      ['Planejar', 'Os assuntos do mês saem das dúvidas do seu cliente e do que você precisa vender. Nada de post só para preencher a agenda.'],
      ['Criar', 'Post, carrossel e Reel com roteiro, desenho, edição e legenda. A IA acelera e uma pessoa dá o acabamento.'],
      ['Publicar e ajustar', 'Você aprova, a gente publica. No fim do ciclo, olhamos o que gerou conversa para decidir o próximo.'],
    ],
    recebe: ['Linha editorial da marca', 'Calendário para aprovar', 'Posts e carrosséis prontos', 'Reels roteirizados e editados', 'Publicação e leitura dos resultados'],
    precisa: ['Fotos e vídeos do dia a dia, mesmo do celular', 'Uma pessoa para aprovar o conteúdo', 'As dúvidas que seus clientes mais repetem'],
    fora: 'Gravação no local e verba para impulsionar são combinadas à parte.',
    perguntas: [
      { p: 'Preciso aparecer nos vídeos?', r: 'Ajuda, porque gente aproxima. Mas dá para fazer com produto, bastidor, tela gravada, narração e animação.' },
      { p: 'Vocês respondem as mensagens?', r: 'Isso é combinado na proposta. Se o volume for grande, um agente de IA pode cuidar das perguntas repetidas.' },
      { p: 'Quantos posts por semana?', r: 'O que a sua marca consegue sustentar com qualidade. A quantidade fica escrita na proposta.' },
      preco,
    ],
    seoTitulo: 'Social media para empresas', seoDescricao: 'Planejamento, posts, carrosséis e Reels com a cara da sua marca. Social media feita pela BWN, em Salvador, para todo o Brasil.',
  },
  {
    id: 'comunidade', href: '/criacao-de-comunidade', nome: 'Comunidade', menu: 'Comunidade', botao: 'Quero uma comunidade', tom: 'ultramar',
    frase: 'Um grupo de clientes que gosta de estar ali. Você fala direto com quem já comprou, sem pagar anúncio para cada recado.',
    lista: ['Grupo ou comunidade no WhatsApp', 'Linha editorial própria', 'Enquetes, novidades e ofertas'],
    titulo: 'Uma comunidade de clientes, não um grupo de panfleto.',
    resumo: 'A gente cria e movimenta o grupo da sua marca no WhatsApp: motivo para entrar, assunto para ficar e a oferta na hora certa.',
    frentesTitulo: 'Grupo mudo ninguém abre.',
    frentes: [
      ['Montar', 'Nome, regras, boas-vindas e o convite no balcão, no Instagram, no site e na embalagem.'],
      ['Movimentar', 'Enquete, bastidor, novidade, humor e aviso útil. Vender entra na conversa, mas não é o único assunto.'],
      ['Vender', 'A oferta aparece para quem já gosta da marca, com o link do pedido a um toque.'],
    ],
    recebe: ['Grupo montado com a sua marca', 'Linha editorial da comunidade', 'Calendário de posts e enquetes', 'Artes e textos prontos', 'Campanha para trazer gente'],
    precisa: ['Um número de WhatsApp da empresa', 'Um bom motivo para o cliente entrar', 'Alguém para confirmar ofertas e novidades'],
    fora: 'Só entra no grupo quem quis entrar. A gente não compra lista nem adiciona ninguém sem permissão.',
    perguntas: [
      { p: 'Serve para o meu tipo de negócio?', r: 'Funciona melhor quando o cliente compra de novo: comida, moda, beleza, academia, loja, serviço recorrente. Se não fizer sentido para você, a gente diz.' },
      { p: 'Não vou incomodar meus clientes?', r: 'O risco existe quando o grupo só vende. Por isso há linha editorial, dias de silêncio e limite de ofertas.' },
      { p: 'Quem fala no grupo?', r: 'A sua marca, com o tom combinado. Você aprova o calendário antes de ele começar.' },
      preco,
    ],
    seoTitulo: 'Criação de comunidade no WhatsApp', seoDescricao: 'Criação e gestão de comunidade de clientes no WhatsApp, com linha editorial, enquetes e ofertas. Para marcas que querem vender de novo para quem já comprou.',
  },
  {
    id: 'sites', href: '/criacao-de-sites', nome: 'Sites', menu: 'Sites', botao: 'Quero um site', tom: 'creme',
    frase: 'Site com UX avançado e funil de conversão. Cada tela tem uma função: explicar, tirar a dúvida e levar ao contato.',
    lista: ['UX pensado primeiro para o celular', 'Funil: do anúncio ao WhatsApp', 'Texto, desenho e programação'],
    titulo: 'Um site bonito que leva ao contato.',
    resumo: 'UX avançado e funil de conversão no mesmo projeto. Do primeiro segundo ao botão do WhatsApp, a pessoa sabe onde está e o que fazer.',
    frentesTitulo: 'Bonito é o começo.',
    frentes: [
      ['UX avançado', 'O caminho é desenhado antes da tela: o que a pessoa procura, o que a trava e onde está o dedo dela no celular.'],
      ['Funil de conversão', 'Página certa para cada origem. Quem vem do Google, do Instagram ou de uma indicação chega com perguntas diferentes.'],
      ['Medição', 'Botão, formulário e WhatsApp contados separadamente, para saber onde melhorar.'],
    ],
    recebe: ['Texto que explica e convence', 'Desenho com a sua identidade', 'Site rápido no celular', 'Páginas próprias para anúncio', 'Site no ar, no seu domínio'],
    precisa: ['O que você vende e para quem', 'Fotos do negócio, do time ou do trabalho', 'Acesso ao domínio, se já existir'],
    fora: 'Domínio, hospedagem e ferramentas pagas ficam no seu nome e na sua conta.',
    perguntas: [
      { p: 'Já tenho um site. Precisa começar do zero?', r: 'Nem sempre. A gente olha o que existe e diz com franqueza se vale arrumar ou refazer.' },
      { p: 'O site já vem com anúncio?', r: 'São serviços separados, mas pensados para funcionar juntos. Dá para começar pelo site e ligar os anúncios depois.' },
      { p: 'De quem é o site?', r: 'Seu. O que for entregue fica com a sua empresa.' },
      preco,
    ],
    seoTitulo: 'Criação de sites com UX avançado e funil de conversão', seoDescricao: 'Site ou página para anúncio com UX avançado e funil de conversão, rápido no celular. Feito pela BWN, em Salvador, para todo o Brasil.',
  },
  {
    id: 'agentes', href: '/agentes-de-ia', nome: 'Agentes de IA', menu: 'Agentes de IA', botao: 'Quero um agente', tom: 'ultramar',
    frase: 'O anúncio trouxe o contato e ninguém respondeu? Um agente atende, organiza e avisa o time, dentro dos limites que você define.',
    lista: ['Primeira resposta e perguntas repetidas', 'Contatos organizados para o time', 'Regras: o que ele faz e quem aprova'],
    titulo: 'Agentes de\u00a0IA para nenhum contato ficar sem resposta.',
    resumo: 'Um agente responde, organiza e avisa dentro das regras que você definir. O que é sério continua passando por uma pessoa.',
    frentesTitulo: 'Trabalha com limite.',
    frentes: [
      ['Atender', 'Responde às perguntas repetidas e recolhe o que o time precisa saber antes de continuar a conversa.'],
      ['Organizar', 'Registra o contato, a origem e o assunto no lugar certo, em vez de deixar tudo perdido no WhatsApp.'],
      ['Avisar', 'Chama uma pessoa quando não sabe, quando o assunto é sério ou quando o cliente pede.'],
    ],
    recebe: ['Mapa do que vale automatizar', 'Agente ligado às suas ferramentas', 'Regras de leitura, ação e aprovação', 'Registro do que foi feito', 'Treino para o seu time'],
    precisa: ['Uma tarefa que se repete toda semana', 'As ferramentas onde ela acontece hoje', 'Alguém da empresa para aprovar as regras'],
    fora: 'Assinaturas das ferramentas ficam na sua conta.',
    perguntas: [
      { p: 'O agente pode falar besteira para o meu cliente?', r: 'Pode errar, como qualquer sistema. Por isso ele começa com poucas permissões, passa para uma pessoa quando não sabe e tudo fica registrado.' },
      { p: 'E se eu quiser desligar?', r: 'Desliga. O agente fica nas suas contas e a gente mostra como pausar.' },
      preco,
    ],
    seoTitulo: 'Agentes de IA para atendimento e marketing', seoDescricao: 'Agentes de IA que respondem, organizam contatos e avisam o time dentro das regras que você define, com aprovação humana.',
  },
];

export const zapGeral = zap('Oi, BWN! Vim pelo site e quero falar sobre o marketing da minha empresa.');
export const zapCarlos = zap('Oi, Carlos! Vim pelo site e quero falar sobre o marketing da minha empresa.');
