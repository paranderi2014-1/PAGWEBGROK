import { createFileRoute, Link } from "@tanstack/react-router";
import { Catalog } from "@/components/portal/catalog";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";
import { APP_COUNT } from "@/lib/portal/apps";

export const Route = createFileRoute("/apps/")({
  head: () =>
    pageHead({
      title: "Catálogo de aplicaciones · LexIA Paraguay",
      description:
        "Las doce aplicaciones del ecosistema LegalTech paraguayo, agrupadas en dos generaciones: operación jurídica diaria e infraestructura empresarial del derecho.",
      path: "/apps",
    }),
  component: AppsPage,
});

function AppsPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Catálogo · 01–12"
        title={
          <>
            Las doce aplicaciones
            <br />
            <span className="serif-accent">del ecosistema LXS.</span>
          </>
        }
        lead={`${APP_COUNT} productos independientes, agrupados en dos generaciones. Cada ficha informa su estado real y su vía de acceso; no hay enlaces simulados.`}
        trace="LEX · CATÁLOGO / DOS GENERACIONES"
        meta={
          <div className="page-hero-meta">
            <span>Generación I · 01–06</span>
            <span>Generación II · 07–12</span>
          </div>
        }
      />

      <Section bordered={false}>
        <Catalog />
      </Section>

      <section className="cta-band is-compact" aria-labelledby="apps-cta">
        <div className="cta-inner">
          <p className="eyebrow">Siguiente paso</p>
          <h2 id="apps-cta">
            ¿No sabe qué aplicación necesita?
            <br />
            <span className="serif-accent">Empecemos por la operación.</span>
          </h2>
          <div className="cta-actions">
            <Link to="/demo" className="btn btn-solid">
              Solicitar demostración
            </Link>
            <Link to="/plataforma" className="btn btn-line">
              Ver la arquitectura
            </Link>
          </div>
          <Trace>LEX · CATÁLOGO / CIERRE</Trace>
        </div>
      </section>
    </>
  );
}
