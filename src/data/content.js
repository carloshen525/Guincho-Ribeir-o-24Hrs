// =============================================================
// PERSONALIZAÇÃO DA PRÉVIA
// -------------------------------------------------------------
// Para adaptar a prévia a um novo cliente, altere apenas os
// valores do bloco "businessInfo" abaixo:
//
//   name          -> nome da empresa
//   city          -> cidade usada nas frases curtas
//   cityState     -> cidade e estado (ex.: "Campinas - SP")
//   phoneDisplay  -> telefone como aparece na tela
//   whatsappNumber-> DDI + DDD + número, somente dígitos
//   areasServed   -> áreas/bairros/rodovias atendidos
//
// O restante do site se atualiza automaticamente.
// =============================================================

const whatsappNumber = "55169982100454";

const whatsappMessage =
  "Olá! Preciso de um guincho em Ribeirão Preto. Gostaria de solicitar atendimento.";

export const businessInfo = {
  name: "Guincho Ribeirão 24HRS",
  city: "Ribeirão Preto",
  cityState: "Ribeirão Preto - SP",
  phoneDisplay: "(16) 998210-0454",
  phoneCallUrl: `tel:+${whatsappNumber}`,
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`,
  availability: "24 horas por dia, todos os dias",
  areasServed: [
    "Centro e bairros de Ribeirão Preto",
    "Região urbana e vias de acesso",
    "Rodovias e localidades próximas",
    "Ribeirão Preto e região",
  ],
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

export const benefits = [
  {
    title: "Atendimento 24 horas",
    description:
      "Nunca se sabe quando um problema vai acontecer. Estamos disponíveis dia e noite.",
    icon: "Clock",
  },
  {
    title: "Atendimento rápido",
    description:
      "Buscamos oferecer agilidade para você não ficar esperando.",
    icon: "Zap",
  },
  {
    title: "Segurança no transporte",
    description:
      "Seu veículo é transportado com cuidado durante todo o serviço.",
    icon: "ShieldCheck",
  },
  {
    title: "Atendimento em Ribeirão Preto",
    description:
      "Equipe preparada para atender chamados em Ribeirão Preto e região.",
    icon: "MapPin",
  },
];

export const services = [
  {
    title: "Guincho para carros",
    description:
      "Transporte seguro para carros com pane mecânica, elétrica ou envolvidos em acidentes.",
    icon: "CarFront",
  },
  {
    title: "Guincho para motos",
    description:
      "Remoção e transporte de motocicletas com cuidado e segurança.",
    icon: "Bike",
  },
  {
    title: "Reboque de veículos",
    description: "Transporte de veículos impossibilitados de circular.",
    icon: "Truck",
  },
  {
    title: "Auto socorro 24 horas",
    description:
      "Atendimento para situações emergenciais onde o veículo não consegue continuar.",
    icon: "Siren",
  },
  {
    title: "Transporte de veículos",
    description:
      "Remoção e deslocamento programado para oficinas, residências ou outros destinos.",
    icon: "MapPinned",
  },
];

export const serviceGallery = [
  {
    src: "/images/hero-user-provided.jpeg",
    alt: "Caminhão plataforma realizando a remoção de um carro",
    caption: "Caminhão plataforma",
  },
  {
    src: "/images/preview-remocao.jpg",
    alt: "Carro posicionado na plataforma para transporte seguro",
    caption: "Remoção com segurança",
  },
  {
    src: "/images/preview-detalhe.jpg",
    alt: "Caminhão guincho transportando um veículo em via urbana",
    caption: "Transporte de veículos",
  },
];
