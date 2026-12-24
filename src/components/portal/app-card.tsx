import { Link } from "@tanstack/react-router";
import { getAppLaunchUrl, STATUS_LABEL, type AppEntry } from "@/lib/portal/apps";

/**
 * Tarjeta oscura del ecosistema: reutiliza la tarjeta original del repositorio
 * (`.product` + tonos `gold/navy/black/platinum/violet/copper`), con la
 * identidad de cada aplicación.
 */
const TONES = ["gold", "navy", "black", "platinum", "violet", "copper"] as const;

export function toneFor(app: AppEntry): string {
  return TONES[(app.n - 1) % TONES.length];
}

export function AppCard({ app, delay = 0 }: { app: AppEntry; delay?: number }) {
  const launchUrl = getAppLaunchUrl(app);

  return (
    <article className={`tilt reveal reveal-d${(delay % 5) + 1}`}>
      <div className={`product tone-${toneFor(app)}`}>
        <div className="app-top">
          <span className="app-num">{String(app.n).padStart(2, "0")}</span>
          <span className="app-glyph" aria-hidden="true">
            {app.glyph}
          </span>
        </div>

        <header>
          <div className="role">{app.role}</div>
          <h3>{app.name}</h3>
        </header>

        <div className="face" aria-hidden="true">
          {app.features.slice(0, 2).map((feature) => (
            <div className="cite" key={feature}>
              <b>{feature}</b>
            </div>
          ))}
        </div>

        <p className="blurb">{app.tagline}</p>

        <div className="app-foot">
          <span className="app-status" data-status={app.status}>
            {STATUS_LABEL[app.status]}
          </span>
          <div className="app-card-links">
            <Link to="/apps/$slug" params={{ slug: app.slug }}>
              Ver ficha <span aria-hidden="true">→</span>
            </Link>
            {launchUrl ? (
              <a href={launchUrl} target="_blank" rel="noopener noreferrer">
                Abrir aplicación <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
