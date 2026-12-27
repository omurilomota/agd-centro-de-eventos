/**
 * Informações da empresa verificadas em fontes públicas.
 * Nada aqui deve ser alterado sem confirmação com a AGD.
 * As fontes estão listadas em `src/data/content.ts` (sources) e na página "Sobre esta demonstração".
 */
export const company = {
  name: "AGD Centro de Eventos",
  parentName: "AGD Eventos e Formaturas",
  foundedYear: 2006,
  unitSince: 2021,
  cnpj: "08.570.585/0003-59",
  address: {
    street: "Av. Washington Luiz, 860",
    district: "Metrópole",
    city: "Dracena",
    state: "SP",
    zip: "17910-100",
  },
  /** Número publicado na bio do Instagram oficial. O DDD 18 é o código de área de Dracena. */
  whatsapp: {
    display: "(18) 99708-0303",
    digits: "5518997080303",
  },
  instagram: {
    handle: "@agd.eventos",
    url: "https://www.instagram.com/agd.eventos/",
  },
  facebook: {
    handle: "Agd Eventos",
    url: "https://www.facebook.com/agdeventos1/",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Washington+Luiz%2C+860+-+Metr%C3%B3pole%2C+Dracena+-+SP",
  wazeUrl:
    "https://waze.com/ul?q=Av.%20Washington%20Luiz%20860%20Dracena%20SP&navigate=yes",
  mapEmbed:
    "https://maps.google.com/maps?q=Av.%20Washington%20Luiz%2C%20860%20-%20Metr%C3%B3pole%2C%20Dracena%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed",
} as const;

export const fullAddress = `${company.address.street} — ${company.address.district}, ${company.address.city}/${company.address.state}`;
