import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/site-shell";
import { AccessPanel } from "@/components/site/access-panel";
import { PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/acceder")({
  head: () => ({
    meta: [
      { title: "Acceder · LXS · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Acceso centralizado al ecosistema LXS: una sola identidad para las aplicaciones habilitadas de su organización.",
      },
    ],
  }),
  component: AccederPage,
});

function AccederPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Cuenta central"
        title="Una identidad para todo el ecosistema"
        lead="LXS Core administra cuentas, organizaciones y permisos. Desde aquí se inicia sesión y se accede únicamente a las aplicaciones autorizadas."
      >
        <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-ghost">
          Solicitar acceso
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-split">
          <div className="reveal">
            <AccessPanel />
          </div>
          <aside className="lxs-criterion reveal">
            <div className="lxs-criterion-label">Cómo funciona el acceso</div>
            <ul>
              <li>La identidad es única y se valida desde el núcleo del ecosistema.</li>
              <li>Cada organización define qué usuarios acceden a qué aplicaciones.</li>
              <li>Los permisos administrativos se validan del lado del servidor.</li>
              <li>La suscripción es independiente del inicio de sesión.</li>
              <li>Los accesos y cambios de permisos quedan registrados para auditoría.</li>
            </ul>
            <p style={{ marginTop: 18, fontSize: "0.86rem", color: "var(--text-muted)" }}>
              ¿Todavía no tenés cuenta? Solicitá una demostración y coordinamos la habilitación de tu
              organización.
            </p>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
