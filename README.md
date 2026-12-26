# Site da BWN

Site estático em Astro. Produção: www.bwnmidia.com (Vercel, publica a partir da `main`).

```bash
npm install
npm run local   # gera o site e abre em http://localhost:3004 com as mesmas regras da Vercel
npm run dev     # edição com atualização automática
npm test        # confere os endereços dos apps no site gerado
node testes/enderecos.mjs https://www.bwnmidia.com   # mesma conferência no site no ar
```

## Não quebrar
As páginas `/bovireportads*`, `/bwnlabs*` e os arquivos `tiktok*.txt` em `public/` estão cadastrados no Meta, no Google e no TikTok. Não mude endereço nem conteúdo. `npm test` compara cada um com o original.

## Onde mexer
- Textos dos serviços, WhatsApp e Instagram: `src/dados/site.ts`
- Aulas: `src/dados/aulas.ts` e `src/assets/aula/`
- Cores, fonte e botões: `src/styles/global.css`
- Logo em linha: `src/dados/logo.ts`
- Desvios de endereços antigos: `vercel.json`
- Eventos de medição: `src/scripts/medicao.ts`
