/**
 * Fotografias demonstrativas (banco de imagens Pexels, uso gratuito).
 * NÃO são registros do AGD Centro de Eventos. O site exibe essa informação
 * junto às imagens e na página "Sobre esta demonstração".
 */
import buffet from "../assets/photos/buffet.jpg";
import casamentoAltar from "../assets/photos/casamento-altar.jpg";
import casamentoConvidados from "../assets/photos/casamento-convidados.jpg";
import casamentoDanca from "../assets/photos/casamento-danca.jpg";
import confraternizacaoBrinde from "../assets/photos/confraternizacao-brinde.jpg";
import confraternizacaoBuffet from "../assets/photos/confraternizacao-buffet.jpg";
import corporativoBrinde from "../assets/photos/corporativo-brinde.jpg";
import debutanteBolo from "../assets/photos/debutante-bolo.jpg";
import decoracaoFlores from "../assets/photos/decoracao-flores.jpg";
import decoracaoVelas from "../assets/photos/decoracao-velas.jpg";
import formatura from "../assets/photos/formatura.jpg";
import jantarVelas from "../assets/photos/jantar-velas.jpg";
import mesaDoces from "../assets/photos/mesa-doces.jpg";
import mesaPosta from "../assets/photos/mesa-posta.jpg";
import salaoCerimonia from "../assets/photos/salao-cerimonia.jpg";
import mesaFlores from "../assets/photos/mesa-flores.jpg";
import salaoJantar from "../assets/photos/salao-jantar.jpg";
import salaoMadeira from "../assets/photos/salao-madeira.jpg";
import salaoMesas from "../assets/photos/salao-mesas.jpg";

export const photos = {
  salaoJantar,
  salaoMadeira,
  salaoMesas,
  mesaFlores,
  salaoCerimonia,
  mesaPosta,
  casamentoDanca,
  casamentoAltar,
  casamentoConvidados,
  formatura,
  debutanteBolo,
  mesaDoces,
  confraternizacaoBuffet,
  confraternizacaoBrinde,
  corporativoBrinde,
  buffet,
  decoracaoVelas,
  decoracaoFlores,
  jantarVelas,
} as const;

export type PhotoKey = keyof typeof photos;

/** Créditos das imagens demonstrativas (Pexels). */
export const photoCredits: { key: PhotoKey; title: string; author: string; url: string }[] = [
  { key: "salaoJantar", title: "Salão montado para jantar", author: "Matheus Bertelli", url: "https://www.pexels.com/photo/17001737/" },
  { key: "salaoMadeira", title: "Salão com piso de madeira", author: "Matheus Bertelli", url: "https://www.pexels.com/photo/17001835/" },
  { key: "salaoMesas", title: "Salão com mesas postas", author: "Matheus Bertelli", url: "https://www.pexels.com/photo/17001840/" },
  { key: "salaoCerimonia", title: "Montagem para cerimônia", author: "Masood Aslami", url: "https://www.pexels.com/photo/19351563/" },
  { key: "mesaPosta", title: "Mesa posta", author: "Jonathan Borba", url: "https://www.pexels.com/photo/29040927/" },
  { key: "mesaFlores", title: "Mesa decorada com flores", author: "Jonathan Borba", url: "https://www.pexels.com/photo/18853310/" },
  { key: "casamentoDanca", title: "Festa de casamento", author: "Juliano Astc", url: "https://www.pexels.com/photo/15536205/" },
  { key: "casamentoAltar", title: "Cerimônia com altar floral", author: "MunozPhoto_", url: "https://www.pexels.com/photo/19024676/" },
  { key: "casamentoConvidados", title: "Convidados durante a festa", author: "Amar Preciado", url: "https://www.pexels.com/photo/10360901/" },
  { key: "formatura", title: "Comemoração de formatura", author: "Song Ning Chan", url: "https://www.pexels.com/photo/31128500/" },
  { key: "debutanteBolo", title: "Mesa de bolo e flores", author: "Juliano Astc", url: "https://www.pexels.com/photo/17931469/" },
  { key: "mesaDoces", title: "Mesa de doces", author: "Alex Kad", url: "https://www.pexels.com/photo/11745423/" },
  { key: "confraternizacaoBuffet", title: "Convidados no buffet", author: "Hiếu Lê", url: "https://www.pexels.com/photo/38460679/" },
  { key: "confraternizacaoBrinde", title: "Brinde entre convidados", author: "Andrea Piacquadio", url: "https://www.pexels.com/photo/3937888/" },
  { key: "corporativoBrinde", title: "Encontro de trabalho", author: "Kampus Production", url: "https://www.pexels.com/photo/6762296/" },
  { key: "jantarVelas", title: "Jantar à luz de velas", author: "Matheus Bertelli", url: "https://www.pexels.com/photo/17294775/" },
  { key: "buffet", title: "Buffet em cubas térmicas", author: "Zak Chapman", url: "https://www.pexels.com/photo/2291367/" },
  { key: "decoracaoVelas", title: "Decoração com velas e flores", author: "Mikhail Nilov", url: "https://www.pexels.com/photo/7705399/" },
  { key: "decoracaoFlores", title: "Arranjo de flores", author: "Fabrice Büsching", url: "https://www.pexels.com/photo/30235757/" },
];
