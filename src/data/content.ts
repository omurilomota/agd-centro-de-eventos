import type { PhotoKey } from "./photos";

/* ------------------------------------------------------------------ */
/* Tipos de evento                                                     */
/* ------------------------------------------------------------------ */

export type EventType = {
  slug: string;
  /** Título exibido nos cartões. */
  label: string;
  /** Opção exibida no formulário de orçamento. */
  formLabel: string;
  /** Texto do botão que leva ao orçamento com o tipo de evento preenchido. */
  cta: string;
  description: string;
  /** Pontos que ajudam o cliente a preparar o pedido de orçamento. */
  planning: string[];
  photo: PhotoKey;
  photoAlt: string;
};

export const eventTypes: EventType[] = [
  {
    slug: "casamento",
    label: "Casamentos",
    formLabel: "Casamento",
    cta: "Orçar casamento",
    description:
      "Recepção de casamento com salão, buffet e decoração integrados. O espaço comporta a montagem das mesas, a pista de dança e o palco.",
    planning: ["Formato da recepção: almoço, jantar ou coquetel", "Número estimado de convidados", "Estilo da decoração"],
    photo: "casamentoDanca",
    photoAlt: "Imagem ilustrativa: casal dançando em uma festa de casamento com iluminação quente",
  },
  {
    slug: "formatura",
    label: "Formaturas",
    formLabel: "Formatura",
    cta: "Orçar formatura",
    description:
      "Jantares e festas de formatura, com espaço para os formandos, os familiares e os convidados. A empresa leva o nome de Eventos e Formaturas desde 2006.",
    planning: ["Quantidade de formandos e convidados", "Horário de início e término", "Serviços desejados: salão, buffet e decoração"],
    photo: "formatura",
    photoAlt: "Imagem ilustrativa: grupo de formandos comemorando em um salão de eventos",
  },
  {
    slug: "aniversario",
    label: "Aniversários e debutantes",
    formLabel: "Aniversário ou debutante",
    cta: "Orçar aniversário",
    description:
      "Festas de 15 anos, bodas e aniversários, com salão, buffet e decoração reunindo os principais serviços em um só lugar.",
    planning: ["Idade ou motivo da comemoração", "Número estimado de convidados", "Horário da festa"],
    photo: "debutanteBolo",
    photoAlt: "Imagem ilustrativa: mesa de bolo decorada com flores para festa de debutante",
  },
  {
    slug: "confraternizacao",
    label: "Confraternizações",
    formLabel: "Confraternização",
    cta: "Orçar confraternização",
    description:
      "Encontros de empresas, grupos e famílias, em formato de almoço, jantar ou festa. Um espaço para reunir pessoas em datas comemorativas.",
    planning: ["Perfil dos convidados", "Formato: almoço, jantar ou festa", "Necessidade de espaço para apresentações"],
    photo: "confraternizacaoBrinde",
    photoAlt: "Imagem ilustrativa: grupo de pessoas brindando em um jantar de confraternização",
  },
  {
    slug: "institucional",
    label: "Jantares e eventos institucionais",
    formLabel: "Jantar ou evento institucional",
    cta: "Orçar evento institucional",
    description:
      "Jantares beneficentes, encontros de entidades e cerimônias institucionais. O Centro de Eventos já recebe esse tipo de realização na agenda da cidade.",
    planning: ["Entidade ou empresa responsável", "Número estimado de convidados", "Recursos necessários: palco, som e iluminação"],
    photo: "confraternizacaoBuffet",
    photoAlt: "Imagem ilustrativa: convidados se servindo em um buffet durante evento",
  },
];

/* ------------------------------------------------------------------ */
/* Serviços                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: "hall" | "buffet" | "decor" | "infra";
};

export const services: Service[] = [
  {
    slug: "salao",
    title: "Salão de festas",
    description: "Espaço para eventos sociais, com montagem de mesas e área para a festa.",
    icon: "hall",
  },
  {
    slug: "buffet",
    title: "Buffet",
    description: "Serviço de alimentação para eventos e recepções, oferecido pela própria AGD.",
    icon: "buffet",
  },
  {
    slug: "decoracao",
    title: "Decoração",
    description: "Decoração do salão, planejada junto com o evento.",
    icon: "decor",
  },
  {
    slug: "infraestrutura",
    title: "Infraestrutura",
    description: "Mobiliário, utensílios e estrutura de apoio para a realização do evento.",
    icon: "infra",
  },
];

/* ------------------------------------------------------------------ */
/* Espaço: ficha técnica e condições comerciais (a confirmar)          */
/* ------------------------------------------------------------------ */

export const spaceFacts = [
  "Lotação do salão",
  "Estacionamento",
  "Climatização",
  "Acessibilidade",
  "Cozinha de apoio",
  "Som e iluminação",
  "Horário de montagem e desmontagem",
  "Visitas ao espaço",
];

export const commercialTerms = [
  "Investimento: valor por pessoa ou pacote",
  "Sinal e parcelamento",
  "Formas de pagamento",
  "Fornecedores externos",
  "Política de cancelamento",
  "Reserva de data",
];

export const quoteSteps = [
  {
    title: "Conte sobre o evento",
    text: "Informe o tipo de evento, a data, o número de convidados e os serviços desejados no formulário.",
  },
  {
    title: "Envie pelo WhatsApp",
    text: "A mensagem chega pronta e organizada para a equipe, sem precisar repetir as informações.",
  },
  {
    title: "Converse com a equipe",
    text: "Você recebe informações sobre disponibilidade e valores, e pode pedir uma visita ao espaço.",
  },
];

export const quoteChecklist = [
  "Tipo de evento e motivo da comemoração",
  "Data pretendida e horário de início",
  "Número estimado de convidados",
  "Serviços desejados: salão, buffet e decoração",
  "Cidade de origem dos convidados",
  "Faixa de investimento, se já houver uma definição",
];

/* ------------------------------------------------------------------ */
/* Galeria demonstrativa                                               */
/* ------------------------------------------------------------------ */

export type GalleryCategory =
  | "todos"
  | "espaco"
  | "casamentos"
  | "formaturas"
  | "aniversarios"
  | "confraternizacoes"
  | "buffet-decoracao";

export const galleryCategories: { slug: GalleryCategory; label: string }[] = [
  { slug: "todos", label: "Todos" },
  { slug: "espaco", label: "Espaço" },
  { slug: "casamentos", label: "Casamentos" },
  { slug: "formaturas", label: "Formaturas" },
  { slug: "aniversarios", label: "Aniversários" },
  { slug: "confraternizacoes", label: "Confraternizações" },
  { slug: "buffet-decoracao", label: "Buffet e decoração" },
];

export type GalleryItem = {
  id: string;
  photo: PhotoKey;
  title: string;
  category: Exclude<GalleryCategory, "todos">;
  alt: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "salao-mesas",
    photo: "salaoMesas",
    title: "Salão com mesas postas",
    category: "espaco",
    alt: "Imagem ilustrativa: salão de eventos com mesas postas e paredes de tijolo",
  },
  {
    id: "salao-madeira",
    photo: "salaoMadeira",
    title: "Salão com piso de madeira",
    category: "espaco",
    alt: "Imagem ilustrativa: salão de eventos com piso de madeira e mesas montadas",
  },
  {
    id: "salao-cerimonia",
    photo: "salaoCerimonia",
    title: "Montagem para cerimônia",
    category: "espaco",
    alt: "Imagem ilustrativa: salão com cadeiras brancas alinhadas para cerimônia",
  },
  {
    id: "casamento-danca",
    photo: "casamentoDanca",
    title: "Festa de casamento",
    category: "casamentos",
    alt: "Imagem ilustrativa: casal dançando em festa de casamento",
  },
  {
    id: "casamento-altar",
    photo: "casamentoAltar",
    title: "Cerimônia com altar floral",
    category: "casamentos",
    alt: "Imagem ilustrativa: altar de casamento com flores e cadeiras brancas",
  },
  {
    id: "casamento-convidados",
    photo: "casamentoConvidados",
    title: "Convidados durante a festa",
    category: "casamentos",
    alt: "Imagem ilustrativa: convidados em festa de casamento sob luzes",
  },
  {
    id: "formatura",
    photo: "formatura",
    title: "Comemoração de formatura",
    category: "formaturas",
    alt: "Imagem ilustrativa: formandos comemorando com flores em salão de eventos",
  },
  {
    id: "debutante-bolo",
    photo: "debutanteBolo",
    title: "Mesa de bolo e flores",
    category: "aniversarios",
    alt: "Imagem ilustrativa: mesa de bolo com flores para festa de aniversário",
  },
  {
    id: "mesa-doces",
    photo: "mesaDoces",
    title: "Mesa de doces",
    category: "aniversarios",
    alt: "Imagem ilustrativa: mesa de doces em festa de aniversário",
  },
  {
    id: "confraternizacao-brinde",
    photo: "confraternizacaoBrinde",
    title: "Brinde entre convidados",
    category: "confraternizacoes",
    alt: "Imagem ilustrativa: pessoas brindando em jantar de confraternização",
  },
  {
    id: "confraternizacao-buffet",
    photo: "confraternizacaoBuffet",
    title: "Convidados no buffet",
    category: "confraternizacoes",
    alt: "Imagem ilustrativa: convidados se servindo em buffet de evento",
  },
  {
    id: "corporativo-brinde",
    photo: "corporativoBrinde",
    title: "Encontro de trabalho",
    category: "confraternizacoes",
    alt: "Imagem ilustrativa: pequeno grupo de trabalho reunido em evento",
  },
  {
    id: "jantar-velas",
    photo: "jantarVelas",
    title: "Jantar à luz de velas",
    category: "confraternizacoes",
    alt: "Imagem ilustrativa: mesas de jantar com velas em salão de eventos",
  },
  {
    id: "buffet",
    photo: "buffet",
    title: "Buffet em cubas térmicas",
    category: "buffet-decoracao",
    alt: "Imagem ilustrativa: buffet servido em cubas térmicas",
  },
  {
    id: "decoracao-velas",
    photo: "decoracaoVelas",
    title: "Decoração com velas e flores",
    category: "buffet-decoracao",
    alt: "Imagem ilustrativa: mesa decorada com velas e flores",
  },
  {
    id: "mesa-posta",
    photo: "mesaPosta",
    title: "Mesa posta",
    category: "buffet-decoracao",
    alt: "Imagem ilustrativa: mesa posta com flores e velas",
  },
  {
    id: "mesa-flores",
    photo: "mesaFlores",
    title: "Mesa decorada com flores",
    category: "buffet-decoracao",
    alt: "Imagem ilustrativa: mesa longa de madeira decorada com flores",
  },
  {
    id: "decoracao-flores",
    photo: "decoracaoFlores",
    title: "Arranjo de flores",
    category: "buffet-decoracao",
    alt: "Imagem ilustrativa: arranjo de flores brancas em mesa de evento",
  },
];

/* ------------------------------------------------------------------ */
/* Sobre esta demonstração: pendências, fontes e decisões              */
/* ------------------------------------------------------------------ */

export const pendingGroups = [
  {
    title: "Espaço e estrutura",
    items: [
      "Lotação do salão (sentados e em pé).",
      "Estacionamento: existe? Quantas vagas? É próprio ou conveniado?",
      "Climatização, acessibilidade, cozinha de apoio, som e iluminação.",
      "Outros ambientes além do salão principal (recepção, área externa).",
      "Horário de montagem e desmontagem.",
    ],
  },
  {
    title: "Serviços e eventos",
    items: [
      "Cardápios e formatos de buffet (almoço, jantar, coquetel, infantil).",
      "O que está incluído na decoração e quais são as opções.",
      "Confirmação dos tipos de evento atendidos: debutantes, confraternizações de empresas e eventos corporativos.",
      "Se a empresa deseja citar os outros endereços em Dracena (AGD Eventos, na Alameda Bélgica, e Celebritá Eventos).",
    ],
  },
  {
    title: "Informações comerciais",
    items: [
      "Valores ou faixas de investimento (por pessoa ou pacote).",
      "Sinal, parcelamento e formas de pagamento.",
      "Política para fornecedores externos e para cancelamento.",
      "Como funciona a reserva de data.",
    ],
  },
  {
    title: "Contato",
    items: [
      "Confirmar o WhatsApp (18) 99708-0303, publicado na bio do Instagram oficial, e o DDD.",
      "Telefone fixo, e-mail e horário de atendimento.",
      "Se o atendimento é feito mediante agendamento.",
    ],
  },
  {
    title: "Fotografias e marca",
    items: [
      "Fotografias reais do espaço e de eventos realizados, com autorização de clientes e fotógrafos.",
      "Logotipo oficial em boa resolução.",
      "Validar a marca tipográfica usada no site (proposta, não é o logotipo oficial).",
    ],
  },
];

export const sources = [
  {
    label: "Instagram oficial (@agd.eventos)",
    detail: "Bio: “AGD EVENTOS conta com salão de festa, buffet, decoração e toda infraestrutura que os grandes eventos precisam. Dracena/SP. Contato 99708-0303”.",
    url: "https://www.instagram.com/agd.eventos/",
  },
  {
    label: "Facebook oficial (Agd Eventos)",
    detail: "Página da empresa em Dracena/SP.",
    url: "https://www.facebook.com/agdeventos1/",
  },
  {
    label: "Receita Federal, via consulta pública de CNPJ",
    detail:
      "Suci & Silva LTDA. Filial AGD Centro de Eventos, CNPJ 08.570.585/0003-59, aberta em 07/06/2021, na Av. Washington Luiz, 860, Metrópole, Dracena/SP. Matriz AGD Eventos e Formaturas, CNPJ 08.570.585/0001-97, aberta em 29/11/2006.",
  },
  {
    label: "Prefeitura de Dracena — Agenda de Eventos",
    detail: "Jantar do Bem, em prol da AVAHU, realizado no AGD Centro de Eventos.",
    url: "https://www.dracena.sp.gov.br/agenda-de-eventos/",
  },
  {
    label: "Portfólios públicos de fotógrafos e anúncios de eventos",
    detail:
      "Usados apenas para entender o espaço e os tipos de evento realizados. Nenhuma dessas fotografias foi utilizada no site.",
  },
];

export const designNotes = [
  {
    title: "Paleta",
    text: "Dourado sobre escuro e tons de creme, areia e madeira, a partir da identidade real: letras douradas sobre painel escuro na fachada e salão em tons creme com madeira escura e lustres.",
  },
  {
    title: "Tipografia",
    text: "Fraunces nos títulos, com traço serifado e peso médio, e DM Sans no texto. As duas fontes são auto-hospedadas, sem depender de servidores externos.",
  },
  {
    title: "Fotografia",
    text: "Imagens de banco, identificadas como ilustrativas em cada uso. A galeria e os destaques serão substituídos por registros reais do AGD.",
  },
  {
    title: "Movimento",
    text: "Sem animações de rolagem. As transições existem apenas em interações, como botões, menu e galeria.",
  },
];
