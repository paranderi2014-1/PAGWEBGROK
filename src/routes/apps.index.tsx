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
            <span className="gold-text">del ecosistema LXS.</span>
          </>
        }
        lead={`${APP_COUNT} productos independientes, agrupados en dos generaciones. Cada ficha informa su estado real y su vía de acceso; no hay enlaces simulados.`}
        trace="LEX · CATÁLOGO / DOS GENERACIONES"
        meta={
          <>
            <span>Generación I · 01–06</span>
            <span>Generación II · 07–12</span>
          </>
        }
      />

      <Section eyebrow="Catálogo completo" title="Todas las fichas, sin registro">
        <Catalog />
      </Section>

      <section className="cta-band" aria-labelledby="apps-cta">
        <div className="cta-inner">
          <p className="eyebrow">Siguiente paso</p>
          <h2 id="apps-cta">
            ¿No sabe qué aplicación necesita?
            <br />
            <span className="gold-text">Empecemos por la operación.</span>
          </h2>
          <div className="cta-actions">
            <Link to="/demo" className="btn btn-gold">
              Solicitar demostración
            </Link>
            <Link to="/plataforma" className="btn btn-ghost">
              Ver la arquitectura
            </Link>
          </div>
          <p className="cta-note">
            <Trace>LEX · CATÁLOGO / CIERRE</Trace>
          </p>
        </div>
      </section>
    </>
  );
}
