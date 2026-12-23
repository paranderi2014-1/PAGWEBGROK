import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/site-shell";
import { DemoForm } from "@/components/site/forms";
import { PageHero } from "@/components/site/ui";
import { getAppName } from "@/lib/lxs-apps";

export const Route = createFileRoute("/solicitar-demostracion")({
  validateSearch: (search: Record<string, unknown>): { aplicacion?: string } =>
    typeof search.aplicacion === "string" ? { aplicacion: search.aplicacion } : {},
  head: () => ({
    meta: [
      { title: "Solicitar demostración · LXS · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Solicite una demostración privada del ecosistema LXS y conozca las aplicaciones que se ajustan a su estudio, empresa o institución.",
      },
    ],
  }),
  component: DemoPage,
});

function DemoPage() {
  const { aplicacion } = Route.useSearch();
  const preselected = aplicacion ? [getAppName(aplicacion)] : [];

  return (
    <SiteShell>
      <PageHero
        kicker="Demostración privada"
        title="Conozca el ecosistema LXS en una demostración"
        lead="Contanos cómo trabaja tu equipo y qué necesitás resolver. Coordinamos una demostración privada y definimos el punto de partida dentro del ecosistema."
      >
        <Link to="/planes" className="lxs-btn lxs-btn-ghost">
          Ver planes
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-split">
          <div className="reveal">
            <DemoForm defaultApplications={preselected} />
          </div>
          <aside className="lxs-criterion reveal">
            <div className="lxs-criterion-label">Qué incluye la demostración</div>
            <ul>
              <li>Relevamiento breve de la práctica y del volumen de trabajo.</li>
              <li>Recorrido por las aplicaciones relevantes para tu organización.</li>
              <li>Revisión del estado real de cada producto y de su hoja de ruta.</li>
              <li>Propuesta de plan y de incorporación por etapas.</li>
              <li>Prueba gratuita de 7 días cuando corresponda.</li>
            </ul>
            <p style={{ marginTop: 18, fontSize: "0.86rem", color: "var(--text-muted)" }}>
              No se realizan cobros en esta instancia. La contratación se habilita únicamente con el
              proveedor de pagos autorizado.
            </p>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
