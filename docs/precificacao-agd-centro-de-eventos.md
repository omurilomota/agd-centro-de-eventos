# Precificação — AGD Centro de Eventos

**Data:** 27/12/2026
**Autor:** Murilo Mota (desenvolvedor independente, Nova Alta Paulista/SP)
**Escopo:** site demonstrativo do AGD Centro de Eventos (Dracena/SP)
**Objetivo:** definir valor comercial do projeto, custo de implantação, manutenção mensal e condições de negociação, seguindo a mesma metodologia de `portfolio-murilo-mota/docs/precificacao-individual.md`.

> Diretriz seguida: nenhum preço genérico. O valor considera o escopo real deste site (6 páginas, galeria com filtros e lightbox, formulário de orçamento que monta mensagem no WhatsApp, mapa, página de demonstração), o esforço de implantação e o poder de compra da Nova Alta Paulista (Dracena, Junqueirópolis, Adamantina e região).

## 1. Resumo executivo

O site do AGD é um site institucional completo, pronto para ser apresentado ao cliente como demonstração visual e funcional. Não tem backend, banco de dados nem painel administrativo — o formulário valida os dados no navegador e abre o WhatsApp da empresa. Por isso o enquadramento é o **modelo C (venda única + manutenção opcional)**, o mesmo dos sites institucionais do portfólio (Paróquia Santo Antônio, R&E Elétrica, Casa das Portas, Classe A Contabilidade).

| Item | Valor |
|------|-------|
| Implantação | R$ 1.900 |
| Manutenção mensal (opcional) | R$ 140 |
| Faixa de negociação | R$ 1.300 (mínimo) – R$ 2.800 (alvo) |
| Complexidade | Média |
| Esforço de implantação | ~16 horas |
| Custo operacional | ~R$ 50/mês |
| Modelo de receita | C (venda única + manutenção opcional) |

## 2. Ficha individual

### AGD CENTRO DE EVENTOS — Site institucional + orçamento via WhatsApp

Repositório: `omurilomota/agd-centro-de-eventos` (pasta local `Sites/AGD-Centro-de-Eventos`)
Deploy: https://agd-centro-de-eventos.vercel.app

| Campo | Valor / Detalhe |
|-------|-----------------|
| Cliente ideal | Centros de eventos, buffets, salões de festas e casas de recepção de cidades pequenas e médias da Nova Alta Paulista |
| Valor percebido | Site institucional completo com 6 páginas, galeria de 18 fotos com filtros e lightbox, formulário de orçamento guiado que abre o WhatsApp com a mensagem pronta, localização com mapa e rotas, e página de transparência com fontes e pendências |
| Implantação | R$ 1.900 |
| Mensalidade | R$ 140 (opcional) |
| Faixa de negociação | R$ 1.300 (mínimo) – R$ 2.800 (alvo) |
| Complexidade | Média |
| Esforço de implantação | ~16 horas |
| Custo operacional | ~R$ 50/mês (Vercel Hobby + domínio rateado ~R$ 4/mês; sem banco, sem servidor, fontes auto-hospedadas) |
| Maturidade | Média-Alta — demonstrativo institucional completo e polido. Falta apenas confirmar dados e trocar as fotos ilustrativas por registros reais |
| Confiança | Alta — código-fonte lido por inteiro, build limpo (`npm run build` gera um único `dist/index.html`) |
| O que falta | Confirmar pendências com a empresa (lotação, estacionamento, climatização, cardápios, condições comerciais, horários); confirmar WhatsApp, telefone fixo, e-mail e horário de atendimento; fotografias reais do espaço com autorização; logotipo oficial; remover aviso de demonstração e `noindex`; apontar domínio próprio |
| Modelo | C (venda única + manutenção opcional) — justificativa: site estático sem operação continuada crítica; o orçamento vai pelo WhatsApp, sem painel nem banco. A manutenção é útil para atualizar fotos e textos, mas não deve ser obrigatória |

### Justificativa do preço

O AGD é o maior site institucional da pasta em escopo: 6 páginas (início, espaço, eventos, serviços, contato e demonstração), galeria filtrável com 18 fotos e lightbox, formulário de orçamento com validação (426 linhas), página de transparência e mapa integrado. Na tabela consolidada do portfólio, ele fica acima da Paróquia Santo Antônio (R$ 1.600) e do Classe A Contabilidade (R$ 1.800) pela soma de funcionalidades, mas continua abaixo dos projetos com banco, painel admin e pedidos (Posatão, R$ 2.800; Rango, R$ 3.500).

A implantação inclui transformar a demonstração no site oficial: substituir as fotos ilustrativas por fotos reais do espaço (até 30 imagens otimizadas), preencher as informações confirmadas com a empresa, remover os avisos de demonstração, configurar o domínio e publicar.

## 3. O que está incluso

### 3.1. Implantação (R$ 1.900)

- Troca das fotografias ilustrativas (Pexels) por até 30 fotos reais do espaço e de eventos, com autorização de clientes e fotógrafos.
- Preenchimento das informações confirmadas: lotação, estacionamento, estrutura, cardápios, formas de pagamento, horário de atendimento.
- Ajuste de tipos de evento, serviços e galeria conforme o escopo real da AGD.
- Remoção do aviso de demonstração (`DemoNotice`), do `noindex` e dos marcadores “A confirmar”.
- Aplicação do logotipo oficial e revisão da marca tipográfica usada na demonstração.
- Configuração da publicação na Vercel (incluindo domínio próprio; registro do domínio é pago à parte, ~R$ 40/ano).
- Testes em celular e desktop, revisão de acessibilidade e de conteúdo.
- 1 sessão de treinamento de até 2 horas para a equipe da empresa atualizar textos e fotos.

### 3.2. Manutenção mensal opcional (R$ 140)

| Item | Incluído | Observação |
|------|----------|------------|
| Hospedagem e infraestrutura | Sim | Vercel (estático) |
| Correções técnicas | Sim | Ajustes de bugs, atualizações de dependências |
| Suporte | Sim | WhatsApp/e-mail, segunda a sexta, 9h–18h, resposta em até 24h úteis |
| Alterações de conteúdo | Sim (limitado) | Até 2 alterações por mês (texto, preço, foto, troca de galeria) |
| Novas funcionalidades | Não | Orçamento separado (ver seção 5) |

Regras: acima de 2 alterações/mês, R$ 150 por alteração. Domínio e e-mail próprio ficam em nome da empresa, pagos à parte. Cancelamento com aviso prévio de 30 dias. A manutenção é **opcional** para o modelo C — não forçar recorrência onde não há operação.

## 4. Comparação com os projetos do portfólio

| Projeto | Segmento | Implantação | Mensalidade | Esforço | Modelo |
|---------|----------|-------------|-------------|---------|--------|
| R&E Elétrica | Serviços | R$ 1.400 | R$ 100 | ~10h | C |
| Ponto do Almoço | Alimentação | R$ 1.500 | R$ 120 | ~12h | C |
| AgroVale Rações | Comércio | R$ 1.500 | R$ 120 | ~12h | C |
| Paróquia Santo Antônio | Institucional | R$ 1.600 | R$ 130 | ~14h | C |
| Casa das Portas | Comércio | R$ 1.600 | R$ 110 | ~12h | C |
| Classe A Contabilidade | Serviços | R$ 1.800 | R$ 140 | ~15h | C |
| **AGD Centro de Eventos** | **Eventos** | **R$ 1.900** | **R$ 140 (opcional)** | **~16h** | **C** |

Referências nacionais usadas (mesma base da auditoria anterior): site institucional simples (vitrine) R$ 1.500 – R$ 3.500 de implantação e R$ 100 – R$ 250/mês de operação; ajuste aplicado de 20–40% para baixo da média da capital. O AGD fica na faixa superior do ajuste regional porque é um site de várias páginas focado em geração de orçamento.

## 5. Oportunidades adicionais (upsell)

| Item | Preço sugerido | Observação |
|------|----------------|------------|
| Formulário com envio registrado (e-mail e/ou planilha) | R$ 450 | Hoje o formulário apenas abre o WhatsApp; com registro, nenhum lead se perde |
| Agenda de datas disponíveis / agendamento de visita | R$ 700 | Calendário e confirmação; exige backend |
| Seção de depoimentos com Google Reviews | R$ 350 | Prova social para o site oficial |
| SEO local + Google Business Profile | R$ 300 | Título, descrição e ficha do Google; independente do site |
| Alteração avulsa | R$ 150 | Acima do limite mensal |
| Hora adicional de treinamento | R$ 200/h | Sessão inicial de 2h inclusa |

## 6. Condições comerciais sugeridas

- **Condição de lançamento:** 20% de desconto na implantação para os 3 primeiros clientes do segmento de eventos (R$ 1.520), em troca de depoimento e indicação.
- **Pagamento:** 50% na aprovação e 50% na publicação. Parcelamento em até 3x sem juros pode ser oferecido para fechamento.
- **Prazo de entrega:** até 7 dias úteis após o recebimento das fotos e das informações confirmadas (o site já existe; a etapa é de personalização e publicação).
- **Validade da proposta:** 15 dias.

## 7. Cenários de faturamento (segmento eventos)

| Cliente | Modelo | Implantação | Mensalidade |
|---------|--------|-------------|-------------|
| AGD (primeiro cliente) | C | R$ 1.900 | R$ 140 (opcional) |
| 3 primeiros clientes com desconto de 20% | C | R$ 1.520 cada | R$ 140 cada (opcional) |
| 5 clientes no segmento | C | R$ 9.500 | R$ 700/mês (se todos optarem pela manutenção) |

Com o modelo replicável (mesma base de site para buffets e salões), a personalização por cliente fica entre 12 e 16 horas, mantendo margem operacional alta (75–90%) por não haver custo de infraestrutura relevante.

## 8. Conclusão

O AGD Centro de Eventos deve ser vendido como **site institucional completo com geração de orçamento via WhatsApp**, a R$ 1.900 de implantação, com faixa de negociação de R$ 1.300 a R$ 2.800 e manutenção opcional de R$ 140/mês. O maior valor para o cliente é concentrar em um único site a vitrine do espaço, a galeria filtrável e o pedido de orçamento direto no WhatsApp — substituindo catálogo de redes sociais e mensagens soltas. Antes de publicar como oficial, todas as pendências listadas na página `#/demonstracao` precisam ser confirmadas e as fotos ilustrativas, substituídas por registros reais.
