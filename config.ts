// Auto-generated configuration for e-Consular Brazil Portugal AutoBot

export const config = {
  botName: "e-Consular Brazil Portugal",
  country: "Portugal",
  provider: "e-Consular",
  destination: "Brazil",
  loginUrl: "https://ec-lisboa.itamaraty.gov.br",
  centers: [
  "Lisbon",
  "Porto",
  "Faro"
],
  visaCategories: [
  "Visitor Visa",
  "Temporary Visa",
  "Notary Services",
  "Passport",
  "Legalization"
],
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type RouteConfig = typeof config;
