import type { CSSProperties } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Section, Trace } from "@/components/portal/section";
import { JsonLd, useReveal } from "@/components/portal/effects";
import { appJsonLd, pageHead } from "@/lib/portal/seo";
import {
  GENERATION_LABEL,
  STATUS_LABEL,
  getApp,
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

  return (
    <article
      className="app-detail"
      style={{ "--accent": app.accent, "--accent-ink": app.ink } as CSSProperties}
    >
      <JsonLd
        data={appJsonLd({
          name: app.name,
          description: app.description,
          path: `/apps/${app.slug}`,
          category: app.role,
        })}
      />

      <header className="app-hero">
        <div className="app-hero-lines" aria-hidden="true" />
        <div className="app-hero-inner">
          <p className="eyebrow">
            Pilar {String(app.n).padStart(2, "0")} · {GENERATION_LABEL[app.generation]}
          </p>
          <div className="app-hero-title">
            <span className="app-hero-glyph" aria-hidden="true">
              {app.glyph}
            </span>
            <div>
              <h1>{app.name}</h1>
              <p className="app-hero-role">{app.role}</p>
            </div>
          </div>
          <p className="app-hero-tagline">{app.tagline}</p>
          <div className="app-hero-actions">
            <span className={`status status-${app.status}`}>{STATUS_LABEL[app.status]}</span>
            {app.url ? (
              <a className="btn btn-solid" href={app.url} rel="noopener noreferrer" target="_blank">
                Abrir aplicación
              </a>
            ) : (
              <Link to="/demo" className="btn btn-solid">
                Solicitar información
              </Link>
            )}
            <Link to="/apps" className="btn btn-line">
              Volver al catálogo
            </Link>
          </div>
          <div className="app-hero-foot">
            <Trace>LEX · PILAR {String(app.n).padStart(2, "0")} / 12</Trace>
            <Trace>Identidad {app.name.toUpperCase()}</Trace>
          </div>
        </div>
      </header>

      <Section
        eyebrow="El problema"
        title="Qué resuelve"
        lead={app.problem}
        trace={`LEX · ${app.glyph} / DIAGNÓSTICO`}
      >
        <p className="prose">{app.description}</p>
      </Section>

      <Section
        eyebrow="Alcance"
        title="Funcionalidades, público y beneficios"
        trace={`LEX · ${app.glyph} / ALCANCE`}
        className="section-tint"
      >
        <div className="detail-grid">
          <div className="detail-col">
            <h3>Funcionalidades</h3>
            <ul className="detail-list">
              {app.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="detail-col">
            <h3>Público objetivo</h3>
            <ul className="detail-list">
              {app.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="detail-col">
            <h3>Beneficios</h3>
            <ul className="detail-list">
              {app.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Estado real"
        title="Situación del producto"
        trace={`LEX · ${app.glyph} / ESTADO`}
      >
        <div className="status-panel">
          <div>
            <span className={`status status-${app.status}`}>{STATUS_LABEL[app.status]}</span>
            <p>{app.statusNote}</p>
          </div>
          <div className="status-panel-actions">
            <Link to="/demo" className="btn btn-solid btn-sm">
              Solicitar información
            </Link>
            <Link to="/contacto" className="btn btn-line btn-sm">
              Escribir al equipo
            </Link>
          </div>
        </div>

        <div className="related">
          <h3>Otras aplicaciones del ecosistema</h3>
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
