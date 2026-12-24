import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Section, Trace } from "@/components/portal/section";
import { JsonLd, useReveal } from "@/components/portal/effects";
import { appJsonLd, pageHead } from "@/lib/portal/seo";
import {
  GENERATION_LABEL,
  STATUS_LABEL,
  getApp,
  getAppLaunchUrl,
  relatedApps,
  type AppEntry,
} from "@/lib/portal/apps";

export const Route = createFileRoute("/apps/$slug")({
  head: ({ params }) => {
    const app = getApp(params.slug);
    if (!app) {
      return pageHead({
        title: "Aplicación no encontrada · LexIA Paraguay",
        description: "La ficha solicitada no existe en el catálogo del ecosistema LexIA Paraguay.",
        path: `/apps/${params.slug}`,
        noindex: true,
      });
    }
    return pageHead({
      title: `${app.name} · ${app.role} · LexIA Paraguay`,
      description: app.tagline,
      path: `/apps/${app.slug}`,
    });
  },
  component: AppPage,
});

function AppPage() {
  const { slug } = Route.useParams();
  const app = getApp(slug);
  if (!app) throw notFound();

  return <AppDetail app={app} />;
}

function AppDetail({ app }: { app: AppEntry }) {
  useReveal();
  const related = relatedApps(app);
  const launchUrl = getAppLaunchUrl(app);

  return (
    <article>
      <JsonLd
        data={appJsonLd({
          name: app.name,
          description: app.description,
          path: `/apps/${app.slug}`,
          category: app.role,
        })}
      />

      <header className="page-head">
        <div className="wrap page-head-inner">
          <p className="eyebrow">
            Pilar {String(app.n).padStart(2, "0")} · {GENERATION_LABEL[app.generation]}
          </p>
          <h1>
            {app.name}
            <br />
            <span className="gold-text">{app.role}.</span>
          </h1>
          <p className="lede">{app.tagline}</p>
          <div className="page-head-meta">
            <span className="app-status" data-status={app.status}>
              {STATUS_LABEL[app.status]}
            </span>
            {launchUrl ? (
              <a className="btn btn-gold" href={launchUrl} rel="noopener noreferrer" target="_blank">
                Abrir aplicación
              </a>
            ) : (
              <Link to="/demo" className="btn btn-gold">
                Solicitar información
              </Link>
            )}
            <Link to="/apps" className="btn btn-ghost">
              Volver al catálogo
            </Link>
          </div>
          <p style={{ marginTop: "1.2rem" }}>
            <Trace>LEX · PILAR {String(app.n).padStart(2, "0")} / 12</Trace>
          </p>
        </div>
      </header>

      <Section eyebrow="El problema" title="Qué resuelve" lead={app.problem}>
        <p className="prose">{app.description}</p>
      </Section>

      <Section
        eyebrow="Alcance"
        title="Funcionalidades, público y beneficios"
        className="section-tint"
      >
        <div className="app-facts">
          <div>
            <h3>Funcionalidades</h3>
            <ul className="detail-list">
              {app.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Público objetivo</h3>
            <ul className="detail-list">
              {app.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Beneficios</h3>
            <ul className="detail-list">
              {app.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="Estado real" title="Situación del producto">
        <div className="panel">
          <span className="app-status" data-status={app.status}>
            {STATUS_LABEL[app.status]}
          </span>
          <p style={{ marginTop: "0.8rem" }}>{app.statusNote}</p>
          <div className="section-cta">
            <Link to="/demo" className="btn btn-gold">
              Solicitar información
            </Link>
            <Link to="/contacto" className="btn btn-ghost">
              Escribir al equipo
            </Link>
          </div>
        </div>

        <div style={{ marginTop: "2.2rem" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.3rem" }}>
            Otras aplicaciones del ecosistema
          </h3>
          <ul className="related-list">
            {related.map((item) => (
              <li key={item.slug}>
                <Link to="/apps/$slug" params={{ slug: item.slug }}>
                  <span className="related-num">{String(item.n).padStart(2, "0")}</span>
                  <span className="related-name">{item.name}</span>
                  <span className="related-role">{item.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </article>
  );
}
