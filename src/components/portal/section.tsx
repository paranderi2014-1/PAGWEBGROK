import type { ReactNode } from "react";

/**
 * Primitivas de maquetación del portal, construidas con el sistema visual
 * original del repositorio (`.section`, `.wrap`, `.eyebrow`, `.display`,
 * `.lede`): negro y dorado, Playfair Display para los títulos.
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
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  trace?: string;
  children: ReactNode;
  className?: string;
}) {
  const hasHead = Boolean(eyebrow || title || lead);

  return (
    <section id={id} className={`section ${className}`.trim()}>
      <div className="wrap">
        {hasHead && (
          <header className="reveal">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && <h2 className="display">{title}</h2>}
            {lead && <p className="lede">{lead}</p>}
            {trace && <p style={{ marginTop: "0.8rem" }}><Trace>{trace}</Trace></p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/** Encabezado de página interna: banda oscura con el dorado del hero. */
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
    <header className="page-head">
      <div className="wrap page-head-inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {lead && <p className="lede">{lead}</p>}
        {(trace || meta) && (
          <div className="page-head-meta">
            {trace && <Trace>{trace}</Trace>}
            {meta}
          </div>
        )}
      </div>
    </header>
  );
}
