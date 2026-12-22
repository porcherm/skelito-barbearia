export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "corte",
    name: "Corte masculino",
    category: "Cabelo",
    description:
      "Converse com a barbearia sobre o estilo e a finalização desejados.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "barba",
    name: "Barba",
    category: "Barba",
    description: "Consulte as opções de acabamento e disponibilidade.",
    icon: "Ruler",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "corte-barba",
    name: "Corte e barba",
    category: "Combinação",
    description:
      "Solicite uma combinação dos dois serviços e confirme condições.",
    icon: "CalendarDays",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];
