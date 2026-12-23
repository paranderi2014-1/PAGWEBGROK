import type { ReactNode } from "react";

/**
 * Primitivas de maquetación del sistema "Ivory Archive": retícula institucional,
 * anotación de auditoría en monoespaciada y encabezado de sección.
 */

export function Trace({ children }: { children: ReactNode }) {
  return <span className="trace">{children}</span>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  trace,
  children,
  className = "",
  bordered = true,
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  trace?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  return (
    <section id={id} className={`section ${bordered ? "is-bordered" : ""} ${className}`.trim()}>
      <div className="section-inner">
        {(eyebrow || title || lead) && (
          <header className="section-head reveal">
            <div className="section-head-text">
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
              {title && <h2 className="section-title">{title}</h2>}
              {lead && <p className="section-lead">{lead}</p>}
            </div>
            {trace && <Trace>{trace}</Trace>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/** Encabezado de página interna, a sangre y con retícula visible. */
export function PageHero({
  eyebrow,
  title,
  lead,
  trace,
  meta,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  trace?: string;
  meta?: ReactNode;
}) {
  return (
    <header className="page-hero">
      <div className="page-hero-lines" aria-hidden="true" />
      <div className="page-hero-inner">
        <div className="page-hero-copy">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          {lead && <p className="page-hero-lead">{lead}</p>}
        </div>
        <div className="page-hero-aside">
          {trace && <Trace>{trace}</Trace>}
          {meta}
        </div>
      </div>
    </header>
  );
}
