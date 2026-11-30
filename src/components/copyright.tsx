import { copyright } from "@/config/site";

/** «© 2026 Vorello SAS. Todos los derechos reservados.», bajo el aviso del proyecto conceptual (home y reservas). */
export function Copyright({ className }: { className: string }) {
  return <p className={className}><strong>{copyright.holder}</strong> {copyright.rights}</p>;
}
