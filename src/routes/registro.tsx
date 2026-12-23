import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/site-shell";
import { AccessPanel } from "@/components/site/access-panel";
import { PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/registro")({
  head: () => ({
    meta: [
      { title: "Crear cuenta · LXS · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Alta de cuenta en el ecosistema LXS. El registro se completa con la identidad de Google y la habilitación de la organización.",
      },
    ],
  }),
  component: RegistroPage,
});

function RegistroPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Registro"
        title="Cree su cuenta en el ecosistema"
        lead="El alta se realiza con la cuenta de Google de la persona responsable y queda vinculada a la organización habilitada. No solicitamos permisos de Drive, Calendar ni otros servicios."
      >
        <Link to="/acceder" className="lxs-btn lxs-btn-ghost">
          Ya tengo cuenta
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-split">
          <div className="reveal">
            <AccessPanel />
          </div>
          <aside className="lxs-criterion reveal">
            <div className="lxs-criterion-label">Requisitos del alta</div>
            <ul>
              <li>Correo de Google de la persona responsable de la cuenta.</li>
              <li>Organización o estudio jurídico al que pertenece.</li>
              <li>Plan contratado o prueba gratuita aprobada.</li>
              <li>Aceptación del marco legal y del aviso de inteligencia artificial.</li>
            </ul>
            <p style={{ marginTop: 18, fontSize: "0.86rem", color: "var(--text-muted)" }}>
              Si tu organización todavía no está habilitada, solicitá una demostración y el equipo
              coordina el alta.
            </p>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
