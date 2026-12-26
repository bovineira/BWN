// Conteúdo dos carrosséis reais da BWN. O último slide de dois deles ficou de fora: cita projetos a confirmar com o Carlos.
export const aulas = [
  { id: 'antes-de-agentes', total: 9, titulo: '5 coisas para entender antes de construir um agente de IA', resumo: 'API, HTTP, JSON, webhook e tratamento de erro, em linguagem de marketing e com um exercício no final.', servico: 'agentes', texto: [
    ['API', 'A porta pela qual um sistema conversa com outro. É por ela que o contato chega ao CRM sem ninguém exportar planilha.'],
    ['HTTP', 'O idioma do pedido. A resposta volta com um código: 200 deu certo, 401 falta autenticação, 429 pedidos demais.'],
    ['JSON', 'A ficha do contato em formato de texto. Mapear campos é como mapear colunas numa importação: nome errado, dado no lugar errado.'],
    ['Webhook', 'O formulário avisa o CRM na hora, em vez de o CRM perguntar de tempos em tempos se há contato novo.'],
    ['Tratamento de erro', 'O plano para quando algo falha: tentar de novo e avisar alguém. Sem isso, o contato some em silêncio.'],
    ['Exercício', 'O webhook recebe o formulário, você limpa o e-mail, consulta o CRM, cria o contato se ele não existir e avisa o time se der erro. Use um contato de teste, nunca a base real.'],
  ] },
  { id: 'mcp', total: 10, titulo: 'MCP, a “porta USB-C” da IA, explicada para marketing', resumo: 'O padrão que deixa a IA consultar e usar os sistemas do seu time. E o que perguntar antes de ligar.', servico: 'agentes', texto: [
    ['O que é', 'MCP (Model Context Protocol) é um padrão aberto para conectar aplicativos de IA a dados, ferramentas e fluxos de trabalho.'],
    ['As três peças', 'O app de IA onde você conversa, o cliente que ele cria para cada sistema e o servidor que entrega os dados e as ações.'],
    ['O que o servidor oferece', 'Ferramentas (ações), recursos (dados que dão contexto) e prompts (instruções prontas para reaproveitar).'],
    ['O cuidado', 'Uma ferramenta age no seu sistema. Defina o que a IA só lê e o que ela pode alterar.'],
    ['Antes de ligar', 'Pergunte ao fornecedor se existe servidor oficial e se dá para começar só com leitura.'],
  ] },
  { id: 'lead', total: 9, titulo: 'Diretor sumido ganha mais pontos que analista ativo?', resumo: 'O erro de dar nota ao contato só pelo cargo, e uma tabela para montar a sua.', servico: 'nao-sei', texto: [
    ['Lead scoring', 'É a nota que ordena os contatos para o comercial. Só com cargo e porte, ela diz quem a pessoa é, não se está interessada agora.'],
    ['Três sinais, em ordem', 'Resposta (respondeu, pediu contato), visita (qual página, não só quantas) e e-mail (clique vale mais que abertura).'],
    ['Tabela de exemplo', 'Respondeu ou pediu contato, +20. Visitou a página de preços, +10. Clicou em e-mail, +5. Leu o blog, +2. Abriu e-mail, +1. Trinta dias sem ação, −10. Os pesos são ilustrativos: adapte ao seu funil.'],
    ['Abertura é sinal fraco', 'No Mail da Apple, a proteção de privacidade pode baixar o e-mail sem ninguém ler.'],
    ['Duas regras', 'Combine com o comercial a partir de quantos pontos o contato vai para ele. E faça a nota cair com o tempo sem atividade.'],
  ] },
];
