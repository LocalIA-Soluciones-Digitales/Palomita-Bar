// Datos del negocio mostrados en la web, tickets y panel. Es una DEMO: todos los
// datos son ficticios. Para adaptarla a un restaurante real basta con cambiar este objeto.
export const SITE = {
  name: "Bar de Cócteles",
  shortName: "Cócteles",
  tagline: "Coctelería y picoteo",
  nif: "B00000000",
  address: {
    line1: "Calle Ejemplo 123",
    postalCode: "28001",
    city: "Madrid",
    province: "Madrid",
  },
  // Búsqueda que se usa para el mapa y "Cómo llegar" (la dirección de arriba es ficticia).
  mapQuery: "Madrid, España",
  phone: "+34 600 000 000",
  phoneHref: "tel:+34600000000",
  instagram: {
    handle: "@bardecocteles",
    url: "https://www.instagram.com/",
  },
  googleReviewsUrl: "https://www.google.com/maps",
  // Editable desde /admin/configuracion; este valor es el fallback si no hay horario en BD.
  hoursNote:
    "Lunes a jueves: 9:00–23:30\nViernes: 9:00–3:00\nSábado: 10:00–3:00\nDomingo: 10:00–23:00",
} as const;

export const NAV_LINKS = [
  { href: "/#nosotros", label: "Historia" },
  { href: "/carta", label: "Carta" },
  { href: "/cocteleria", label: "Coctelería" },
  { href: "/galeria", label: "Galería" },
  { href: "/reservar", label: "Reservar" },
  { href: "/opiniones", label: "Opiniones" },
  { href: "/#contacto", label: "Contacto" },
] as const;
