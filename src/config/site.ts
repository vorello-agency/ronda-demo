/** Site identity. Change the name here; components derive it from this source. */
export const site = {
  name: "Ronda",
  descriptor: "Club de Tenis",
  title: "El juego tiene lugar.",
  description: "Canchas para jugar. Un club para volver.",
  studio: "Vorello Agency",
  studioUrl: "https://vorelloagency.com",
  /** Razón social: titular del copyright (LICENSE y footer). `studio` es la marca, para créditos. */
  legalName: "Vorello SAS",
  url: "https://ronda-demo.vorelloagency.com",
} as const;

/** Título y descripción de la home; `/reservar` define los suyos. */
export const homeTitle = `${site.name} · ${site.descriptor} — ${site.title}`;
export const homeDescription = `${site.description} Proyecto conceptual de ${site.studio}.`;

/**
 * Open Graph común. Cada página lo repite con su `url`, `title` y `description`: los metadatos se combinan de forma
 * superficial, y un `openGraph` propio reemplaza entero al del layout. La imagen sale de app/opengraph-image.jpg.
 */
export const openGraphBase = { type: "website", locale: "es_UY", siteName: `${site.name} · ${site.descriptor}` } as const;

/** Color de la barra del navegador en celular: el mineral del fondo, para que la barra siga a la página. */
export const themeColor = "#eeece3";

export const navigation: readonly ({ label: string; href: string } | { label: string; topic: NoticeTopic })[] = [
  { label: "El club", href: "#el-club" },
  { label: "Canchas", href: "#canchas" },
  { label: "Entrenamiento", href: "#entrenamiento" },
  { label: "Torneos", href: "#torneos" },
] as const;

/** Todas las secciones en el orden en que aparecen en la home; la grilla de dos columnas las agrupa de a pares. */
export const footerNavigation = [
  { label: "El club", href: "#el-club" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Canchas", href: "#canchas" },
  { label: "Instalaciones", href: "#instalaciones" },
  { label: "Entrenamiento", href: "#entrenamiento" },
  { label: "Torneos", href: "#torneos" },
] as const;

export const notices = {
  training: {
    eyebrow: "Entrenamiento",
    title: "Tu punto de partida.",
    body: "Estas modalidades forman parte de un proyecto conceptual. No hay inscripciones, horarios ni clases disponibles para contratar. Podés recorrer la propuesta y explorar distintas formas de entrenar.",
  },
} as const;
export type NoticeTopic = keyof typeof notices;

/** Avisos obligatorios del proyecto conceptual, en un solo párrafo junto a la atribución del estudio (home y reservas). */
export const conceptNotice =
  `Proyecto conceptual con fines demostrativos para el portfolio de ${site.studio}. El club, sus instalaciones y actividades son ficticios, y las fotografías fueron generadas con IA.`;

/** Copyright del estudio, como elemento propio bajo el aviso. Coincide con el LICENSE: el club es ficticio, el trabajo no. */
export const copyright = { holder: `© 2026 ${site.legalName}.`, rights: "Todos los derechos reservados." } as const;
