import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { CtaBand, StatusBadge } from "@/components/site/ui";
import { getApp, LXS_APPS } from "@/lib/lxs-apps";

export const Route = createFileRoute("/aplicaciones/$slug")({
  loader: ({ params }) => {
    const app = getApp(params.slug);
    if (!app) throw notFound();
    return { app };
  },
  head: ({ params }) => {
    const app = getApp(params.slug);
    if (!app) {
      return { meta: [{ title: "Aplicación no encontrada · LexIA Paraguay" }] };
    }
    return {
      meta: [
        { title: `${app.name} · ${app.category} · LXS` },
        { name: "description", content: app.description },
      ],
    };
  },
  notFoundComponent: NotFoundApp,
  component: AppDetailPage,
});

function NotFoundApp() {
  return (
    <SiteShell>
      <section className="lxs-page-hero">
        <span className="lxs-kicker">Catálogo LXS</span>
        <h1>Aplicación no encontrada</h1>
        <p>La ficha que buscás no existe o cambió de dirección.</p>
        <div className="lxs-page-actions">
          <Link to="/aplicaciones" className="lxs-btn lxs-btn-gold">
            Volver al catálogo
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}

function AppDetailPage() {
  const { app } = Route.useLoaderData();
  const index = LXS_APPS.findIndex((item) => item.slug === app.slug);
  const previous = LXS_APPS[(index - 1 + LXS_APPS.length) % LXS_APPS.length];
  const next = LXS_APPS[(index + 1) % LXS_APPS.length];

  return (
    <SiteShell>
      <section className="lxs-page-hero">
        <nav className="lxs-breadcrumb" aria-label="Miga de pan">
          <Link to="/aplicaciones">Aplicaciones</Link>
          <span aria-hidden="true">/</span>
          <span>{app.name}</span>
        </nav>
        <span className="lxs-kicker">
          Aplicación {app.number} · Generación {app.generation}
        </span>
        <h1>{app.name}</h1>
        <div className="lxs-pills" style={{ marginTop: 0 }}>
          <StatusBadge status={app.status} />
          <span className="lxs-pill">{app.category}</span>
        </div>
        <p>{app.description}</p>
        <div className="lxs-page-actions">
          <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold">
            Solicitar acceso anticipado
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/aplicaciones" className="lxs-btn lxs-btn-ghost">
            Volver al catálogo
          </Link>
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <h2 className="lxs-title lxs-title-left" style={{ fontSize: "1.5rem", marginBottom: 18 }}>
          Funcionalidades principales
        </h2>
        <ul className="lxs-feature-list">
          {app.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="lxs-section lxs-section-tight">
        <h2 className="lxs-title lxs-title-left" style={{ fontSize: "1.5rem", marginBottom: 18 }}>
          Identidad visual del producto
        </h2>
        <div className="lxs-spec-grid">
          <div className="lxs-spec reveal">
            <span>Paleta</span>
            <div className="lxs-swatches">
              {app.palette.map((color) => (
                <span key={color.hex} className="lxs-swatch">
                  <i style={{ background: color.hex }} aria-hidden="true" />
                  {color.name} · {color.hex}
                </span>
              ))}
            </div>
          </div>
          <div className="lxs-spec reveal">
            <span>Tipografías</span>
            <strong>{app.typography}</strong>
          </div>
          <div className="lxs-spec reveal">
            <span>Concepto de interfaz</span>
            <strong>{app.interfaceConcept}</strong>
          </div>
          <div className="lxs-spec reveal">
            <span>Estado de disponibilidad</span>
            <strong>
              {app.status} · Generación {app.generation}
            </strong>
          </div>
        </div>
        <p className="lxs-note">
          {app.tagline} La identidad se conserva de forma independiente: el portal mantiene su
          estética institucional y cada aplicación exhibe la propia.
        </p>
      </section>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-panel reveal">
          <div className="lxs-pills" style={{ margin: 0, justifyContent: "space-between" }}>
            <Link
              to="/aplicaciones/$slug"
              params={{ slug: previous.slug }}
              className="lxs-app-link"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {previous.number} · {previous.name}
            </Link>
            <Link to="/aplicaciones/$slug" params={{ slug: next.slug }} className="lxs-app-link">
              {next.number} · {next.name}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Conozca ${app.name} en una demostración privada`}
        text="Revisamos su práctica, el volumen de trabajo y el punto de partida recomendado dentro del ecosistema LXS."
      />
    </SiteShell>
  );
}
