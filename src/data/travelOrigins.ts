export const travelOrigins = [
  { city: "Curitiba", km: 173, source: "/guia/descubra-reboucas.pdf" },
  { city: "Ponta Grossa", km: 111, source: "https://www.transvias.com.br/distancias/reboucas-pr" },
  { city: "Guarapuava", km: 128, source: "https://www.transvias.com.br/distancias/reboucas-pr" },
  { city: "Maringá", km: 392, source: "https://br.distanciaskm.com/maring%C3%A1-rebou%C3%A7as/" },
  { city: "Prudentópolis", km: 76, source: "https://www.transvias.com.br/distancias/reboucas-pr" },
  { city: "União da Vitória", km: 106, source: "https://www.transvias.com.br/distancias/reboucas-pr" },
] as const;
// Road distances between city centers are approximate and depend on the chosen route.
// Curitiba preserves the approved tourism guide value; web sources checked 2026-12-09.
export const travelOriginsCheckedAt = "2026-12-09";
