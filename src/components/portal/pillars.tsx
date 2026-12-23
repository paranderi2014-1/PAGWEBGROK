import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { APPS, STATUS_LABEL, type AppEntry } from "@/lib/portal/apps";

/**
 * "Los doce pilares": lista vertical de alto contraste. Al enfocar o pasar el
 * puntero, la fila se expande y revela el resumen funcional y sus señales.
 * Cada fila es un enlace real a su ficha; nada es decorativo.
 */
export function Pillars({ apps = APPS }: { apps?: AppEntry[] }) {
  return (
    <ol className="pillars">
      {apps.map((app) => (
        <li
          key={app.slug}
          className="pillar"
          data-expand
          style={{ "--accent": app.accent, "--accent-ink": app.ink } as CSSProperties}
        >
          <Link to="/apps/$slug" params={{ slug: app.slug }} className="pillar-link">
            <span className="pillar-num" aria-hidden="true">
              {String(app.n).padStart(2, "0")}
            </span>
            <span className="pillar-main">
              <span className="pillar-name">{app.name}</span>
              <span className="pillar-role">{app.role}</span>
            </span>
            <span className="pillar-status">{STATUS_LABEL[app.status]}</span>
            <span className="pillar-plus" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="pillar-panel" aria-hidden="true">
              <span className="pillar-tagline">{app.tagline}</span>
              <span className="pillar-chips">
                {app.features.slice(0, 3).map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </span>
            </span>
            <span className="pillar-watermark" aria-hidden="true">
              {app.glyph}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
