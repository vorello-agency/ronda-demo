import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { Suspense } from "react";
import { openGraphBase, site } from "@/config/site";
import { BookingFooter, BookingHeader } from "@/components/booking/booking-header";
import { BookingIntro } from "@/components/booking/booking-intro";
import { BookingFlow } from "@/components/booking/booking-flow";
import { BookingSkeleton } from "@/components/booking/booking-skeleton";
import { ClubPlanArt } from "@/components/booking/club-plan-art";
import { ClubWayfindingArt } from "@/components/booking/club-wayfinding-art";
import { StructuredData } from "@/components/structured-data";
import "@/components/booking/booking.css";

const title = `Reservá tu cancha · ${site.name} · ${site.descriptor}`;
const description = `Demostración de reservas de ${site.name}: elegí cancha, día y horario con disponibilidad simulada. No se realizan reservas ni pagos reales. Proyecto conceptual de ${site.studio}.`;

/**
 * La imagen de la home (app/opengraph-image.jpg) y su texto alternativo. Al definir `openGraph` acá, el del layout se
 * reemplaza entero y la imagen del archivo no llega sola: se declara con la misma ruta y el mismo alt.
 */
const image = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: readFileSync(join(process.cwd(), "src/app/opengraph-image.alt.txt"), "utf8").trim(),
};

// Título, descripción, canonical y Open Graph propios (si no, al compartir se vería como la home); `robots` se hereda del layout.
export const metadata: Metadata = {
  alternates: { canonical: "/reservar" },
  title,
  description,
  openGraph: { ...openGraphBase, url: "/reservar", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function ReservarPage() {
  // Los dibujos y la apertura se renderizan una vez en el servidor y se pasan al esqueleto y al flujo: no viajan en el
  // JavaScript del cliente. La apertura va dentro del flujo porque la confirmación la reemplaza por su propio título.
  const art = <ClubPlanArt />;
  const intro = <BookingIntro />;
  const skeleton = <>{intro}<BookingSkeleton art={art} /></>;
  return <div className="ronda-booking">
    <StructuredData path="/reservar" name={title} description={description} />
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <BookingHeader />
    <main id="contenido" tabIndex={-1}>
      {/* useSearchParams en una ruta estática: el flujo se monta en el cliente y el esqueleto ocupa su lugar hasta entonces. */}
      <Suspense fallback={skeleton}>
        <BookingFlow art={art} intro={intro} wayfinding={<ClubWayfindingArt />} fallback={skeleton} />
      </Suspense>
    </main>
    <BookingFooter />
  </div>;
}
