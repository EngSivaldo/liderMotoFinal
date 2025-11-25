// Arquivo: config.js
// Contém todas as variáveis e dados do site para fácil personalização.

const config = {
  // --- DADOS DA EMPRESA ---

  company: {
    name: "Líder MotoPeças",
    whatsappNumber: "5511988887777", // Apenas números, com código do país (55) e DDD (11)
    email: "contato@liderautopeças.com.br",
    address: "Rua das Rotax, 124, São Paulo - SP",
    hours: "Segunda a Sexta: 08:00 - 18:00 | Sábado: 08:00 - 13:00",

    // Cores Primárias (Permite customização rápida do branding)
    primaryColor: "#FF6B00", // Laranja (Cor de destaque e botões)

    // Links de Portfólio (Seu)
    github: "[SEU_LINK_GITHUB]",
    linkedin: "[SEU_LINK_LINKEDIN]",
  },

  // --- LISTA DE PRODUTOS ---

  products: [
    {
      name: "Kit Transmissão",
      description: "Kit completo de alta durabilidade.",
      price: "R$ 299,90",
      code: "EMB-001",
      imageSrc: "https://picsum.photos/seed/kit/400/300",
      altText: "Kit de Transmissão Completo para Motocicleta",
    },
    {
      name: "Pastilha de Freio",
      description: "Pastilha de Freio de Alta Performance.",
      price: "R$ 79,90",
      code: "FR-002",
      imageSrc: "https://picsum.photos/seed/pastilha/400/300",
      altText: "Pastilha de Freio de Alta Performance",
    },
    {
      name: "Pneu 120/70",
      description: "Pneu Dianteiro para alta velocidade.",
      price: "R$ 249,90",
      code: "PNE-120",
      imageSrc: "https://picsum.photos/seed/pneu/400/300",
      altText: "Pneu Dianteiro 120/70 para alta velocidade",
    },
  ],
};
