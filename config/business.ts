/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Skelíto Barbearia",
  brand: "SKELÍTO",
  label: "Barbearia masculina",
  theme: "barber",
  headline: "Seu estilo. Seu corte.",
  subtitle:
    "Corte masculino e barba no Jardim do Bosque. Escolha seu atendimento e combine o horário com a barbearia.",
  cta: "Agendar atendimento",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 98107-6081",
  number: "5551981076081",
  whatsapp: true,
  address: "Av. Capitão Garibaldi Pinto dos Santos, 76",
  district: "Jardim do Bosque",
  social: "https://www.instagram.com/skelito.o/",
  socialLabel: "Instagram",
  intro:
    "A Skelíto é uma barbearia voltada ao público masculino, localizada no Jardim do Bosque. O perfil comercial divulga atendimento por agendamento e estacionamento.",
  photo:
    "Barbeiro trabalhando em um corte masculino; fotografia ilustrativa gerada.",
  steps: [
    ["Escolha o atendimento", "Corte, barba ou a combinação dos serviços."],
    ["Reserve seu horário", "Consulte a agenda pelo WhatsApp."],
    [
      "Combine seu estilo",
      "Confirme o serviço, valor e horário antes da visita.",
    ],
  ],
  features: [
    ["Atendimento masculino", "Corte e acabamento de barba."],
    ["Agendamento", "Canal divulgado para combinar o horário."],
    ["Estacionamento", "Facilidade de acesso mencionada no perfil comercial."],
  ],
  faqs: [
    [
      "Quanto custa o corte?",
      "Os valores devem ser consultados diretamente com a barbearia.",
    ],
    [
      "Preciso agendar?",
      "O canal divulgado orienta solicitar o horário pelo WhatsApp.",
    ],
    [
      "Quais são os horários?",
      "Há divergência entre as fontes. Confirme os horários antes da visita.",
    ],
  ],
  mark: "S",
  phoneNumber: "5551981076081",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
