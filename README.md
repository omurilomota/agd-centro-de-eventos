# AGD Centro de Eventos — site demonstrativo

Proposta de site para o AGD Centro de Eventos, em Dracena/SP. É uma demonstração: as fotografias são ilustrativas e as informações comerciais ainda não confirmadas aparecem marcadas como “A confirmar”.

**Demonstração online:** https://agd-centro-de-eventos.vercel.app

## Como rodar

```bash
npm install
npm run dev        # ambiente de desenvolvimento
npm run typecheck  # verificação de tipos
npm run build      # gera dist/index.html, um único arquivo com tudo embutido
```

## Documentação

- [Precificação do projeto](docs/precificacao-agd-centro-de-eventos.md)
- [Diretrizes do repositório](AGENTS.md)
- [Como contribuir](CONTRIBUTING.md)

## Onde editar

| O que | Arquivo |
| --- | --- |
| Dados da empresa (endereço, WhatsApp, redes sociais, CNPJ) | `src/data/company.ts` |
| Tipos de evento, serviços, galeria, pendências e fontes | `src/data/content.ts` |
| Fotografias e créditos | `src/assets/photos/` e `src/data/photos.ts` |
| Cores e tipografia | `src/index.css` |
| Formulário de orçamento e mensagem do WhatsApp | `src/components/QuoteForm.tsx` e `src/lib/quote.ts` |

## Páginas

- `/` — apresentação, espaço, tipos de evento, como pedir orçamento e localização
- `/espaco` — o Centro de Eventos, referências de montagem e ficha técnica
- `/eventos` — tipos de evento e galeria com filtros
- `/servicos` — serviços, como pedir orçamento e condições comerciais
- `/contato` — formulário de orçamento, canais de atendimento e mapa
- `/demonstracao` — fontes, pendências, créditos das imagens e decisões de design

As rotas usam hash (`#/contato`) para funcionar em qualquer servidor estático e também abrindo o arquivo `dist/index.html` direto do disco.

## Decisões técnicas

- React, TypeScript e Tailwind CSS, com `react-router-dom` para as rotas e `lucide-react` para os ícones.
- Fontes Fraunces e DM Sans auto-hospedadas (subconjunto latino), sem chamadas a servidores externos.
- Sem backend: o formulário valida os dados no navegador, monta a mensagem e abre o WhatsApp da empresa.
- O mapa é um iframe do Google Maps e depende de conexão com a internet.
