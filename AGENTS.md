# AGENTS.md — AGD Centro de Eventos

## Contexto

Site demonstrativo para o AGD Centro de Eventos, em Dracena/SP. É uma proposta visual e funcional: as fotografias são ilustrativas (banco Pexels) e o que ainda não foi confirmado com a empresa aparece marcado como pendência na página `#/demonstracao`. Não trate como site oficial enquanto as pendências não forem confirmadas e o aviso de demonstração não for removido.

## Stack

- React 19
- Vite 7 (com `vite-plugin-singlefile`, saída em um único `dist/index.html`)
- TypeScript estrito
- Tailwind CSS 4
- `react-router-dom` com rotas em hash (`#/contato`)

## Comandos

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

Rode typecheck e build antes de concluir qualquer alteração.

## Arquitetura

| Caminho | Responsabilidade |
| --- | --- |
| `src/data/company.ts` | Dados da empresa verificados em fontes públicas (endereço, WhatsApp, redes, CNPJ) |
| `src/data/content.ts` | Tipos de evento, serviços, galeria, pendências, fontes e decisões de design |
| `src/data/photos.ts` | Fotografias ilustrativas e créditos |
| `src/components/QuoteForm.tsx` | Formulário de orçamento |
| `src/lib/quote.ts` | Validação e montagem da mensagem de orçamento |
| `src/pages/` | Páginas: início, espaço, eventos, serviços, contato e demonstração |
| `src/index.css` | Cores, tipografia e utilitários visuais |

## Regras de dados

1. Não invente informação da empresa. O que não tiver fonte pública confirmada deve ficar marcado como pendência (“A confirmar”).
2. Dados da empresa ficam em `src/data/company.ts`; textos, eventos, serviços e pendências em `src/data/content.ts`. Atualize lá, não no JSX.
3. As fotos atuais são ilustrativas e identificadas como tal. Só troque por imagens reais com autorização de clientes e fotógrafos, mantendo os textos alternativos descritivos.
4. O site é estático: o formulário não envia nem armazena dados. Ele monta a mensagem e abre o WhatsApp. Não adicione analytics, pixel ou coleta de dados sem revisar privacidade.
5. Enquanto for demonstração, mantenha o `noindex, nofollow`, o aviso de demonstração e os créditos das imagens.
6. Textos concretos, sem promessa de resultado nem números inventados.

## Convenções

- TypeScript estrito; evite `any`.
- Componentes em PascalCase; utilitários em camelCase.
- Preserve a identidade visual: tinta escura, dourado, creme e areia; Fraunces nos títulos e DM Sans no texto.
- Um único `h1` por página; navegação por teclado e foco visível.
- Imagens com `alt` descritivo.
- Não adicione dependência sem justificar.

## Git

Gitflow + Gitmoji:

- `main`: produção, tag `vX.Y.Z`.
- `develop`: integração.
- `feature/*`: funcionalidades.
- `hotfix/*`: correções urgentes.

Formato de commit: `<emoji> <tipo>: <descrição no imperativo>`.

## Deploy

Vercel, framework Vite, build `npm run build`, saída `dist`. Não há variáveis de ambiente obrigatórias.
