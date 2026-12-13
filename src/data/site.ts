// Datos generales del sitio. Rellena lo que esté vacío: los bloques
// que dependen de un dato vacío no se muestran en la página.

export const site = {
  // Experimental: cursor tipo CAD en el hero (solo escritorio). false para apagarlo.
  cadCursor: true,
  // Número en formato internacional sin "+" ni espacios, p. ej. "5213312345678"
  whatsapp: "523349277394",
  // Teléfono: "display" es como se lee; "tel" es para el enlace de llamada
  phone: { display: "33 4927 7394", tel: "+523349277394" },
  facebook: "https://www.facebook.com/SGcities/",
  linkedin: "https://www.linkedin.com/company/sgcities/",
  instagram: "", // TODO: el cliente lo pidió en la portada; vacío = no se muestra
  email: "enrique.delacruz@sgcities.com",
  location: "Guadalajara, Jalisco",
  credit: { name: "Guillermo Moreno", url: "https://guillermoml.com" },
};

// Mensaje que aparece ya escrito al abrir WhatsApp. Cada página puede pasar uno propio.
export const whatsappMessage = "Hola, vengo del sitio web de SG Cities 👋 Me gustaría platicar sobre un proyecto.";
export const whatsappLink = (message: string = whatsappMessage) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : "";
export const whatsappUrl = whatsappLink();

// Cifras de la franja del hero. Solo datos confirmados por el cliente.
// Ejemplo: { value: "+15", label: "años de experiencia" }
export const stats: { value: string; label: string }[] = [];

export const audiences = [
  {
    title: "Urbanizadoras",
    text: "Planeación, diseño urbano y arquitectónico, y obra.",
  },
  {
    title: "Inversionistas",
    text: "Estudios de mercado y factibilidad antes de invertir.",
  },
  {
    title: "Instituciones educativas",
    text: "Planes de movilidad y transporte escolar con visión integral.",
  },
  {
    title: "Gobiernos locales",
    text: "Factibilidades y modelos de financiamiento para infraestructura pública.",
  },
];

export const clients = [
  { name: "GAT System", logo: "/images/carrousel/gatsystem.png" },
  { name: "EPS", logo: "/images/carrousel/logo eps.png" },
  { name: "Cliente SG Cities", logo: "/images/carrousel/logo4.png" },
  { name: "Polymetrix", logo: "/images/carrousel/polymetrix.png" },
  { name: "Universidad de Guadalajara", logo: "/images/carrousel/universidad-de-guadalajara.png" },
  // Pendiente: agregar logo de IMEPLAN en /public/images/carrousel/
];
