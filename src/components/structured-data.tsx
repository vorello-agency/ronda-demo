import { site } from "@/config/site";

type Page = { path: string; name: string; description: string };

/**
 * Datos estructurados (JSON-LD) de una página: el sitio, el estudio que lo hizo y la página. Ronda es un club ficticio,
 * así que no se describe como lugar ni negocio (SportsActivityLocation, LocalBusiness): sería información falsa para
 * los buscadores. El estudio sí es real y figura como autor y editor.
 */
export function StructuredData({ path, name, description }: Page) {
  const url = new URL(path, site.url).href;
  const website = `${site.url}/#website`;
  const studio = `${site.studioUrl}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": studio, name: site.studio, legalName: site.legalName, url: site.studioUrl },
      { "@type": "WebSite", "@id": website, url: site.url, name: `${site.name} · ${site.descriptor}`, inLanguage: "es-UY", creator: { "@id": studio }, publisher: { "@id": studio } },
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name, description, inLanguage: "es-UY", isPartOf: { "@id": website }, creator: { "@id": studio } },
    ],
  };
  // `<` escapado: el contenido no puede cerrar la etiqueta <script> (recomendación de la guía de JSON-LD de Next).
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
