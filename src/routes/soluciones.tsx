import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { CtaBand, PageHero, SectionHead } from "@/components/site/ui";
import { LXS_SEGMENTS } from "@/lib/lxs-apps";

export const Route = createFileRoute("/soluciones")({
  head: () => ({
    meta: [
      { title: "Soluciones por segmento · LXS · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Soluciones LegalTech para abogados independientes, estudios jurídicos, firmas, departamentos jurídicos, empresas e instituciones del Paraguay.",
      },
    ],
  }),
  component: SolucionesPage,
});

function SolucionesPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Soluciones"
        title="Un ecosistema para cada forma de ejercer"
        lead="Cada segmento profesional enfrenta problemas distintos. Estas son las aplicaciones del ecosistema que mejor se ajustan a cada uno y los beneficios esperados."
      >
        <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold">
          Solicitar demostración
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link to="/planes" className="lxs-btn lxs-btn-ghost">
          Ver planes
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <SectionHead
          kicker="Segmentos"
          title="Problemas concretos, aplicaciones concretas"
          subtitle="Las aplicaciones sugeridas son un punto de partida: la combinación final se define en la demostración."
        />
        <div className="lxs-cards">
          {LXS_SEGMENTS.map((segment) => (
            <article key={segment.slug} className="lxs-card reveal">
              <h3>{segment.name}</h3>
              <p>{segment.problem}</p>
              <div className="lxs-pills">
                {segment.apps.map((app) => (
                  <span key={app} className="lxs-pill">
                    {app}
                  </span>
                ))}
              </div>
              <ul className="lxs-bullet-list">
                {segment.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <Link to="/aplicaciones" className="lxs-app-link">
                Ver aplicaciones
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-legal-hero reveal">
          <div className="lxs-legal-badge">Implementación</div>
          <h2>Incorporación por etapas, sin fricción</h2>
          <p>
            El ecosistema permite empezar por una aplicación y sumar capacidades a medida que el
            equipo las adopta. La prueba gratuita de 7 días sirve para evaluar el ajuste antes de
            contratar.
          </p>
          <div className="lxs-page-actions">
            <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold">
              Coordinar una demostración
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Definamos el punto de partida de su organización"
        text="Contanos cómo trabaja hoy tu equipo y te proponemos una combinación realista de aplicaciones."
      />
    </SiteShell>
  );
}
