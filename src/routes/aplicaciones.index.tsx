import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { AppCard, CtaBand, PageHero } from "@/components/site/ui";
import { LXS_APPS, LXS_STATUSES } from "@/lib/lxs-apps";

export const Route = createFileRoute("/aplicaciones/")({
  head: () => ({
    meta: [
      { title: "Aplicaciones · Catálogo LXS · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Catálogo oficial de las doce aplicaciones del ecosistema LXS: inteligencia jurídica, expedientes, contratos, CRM, compliance, litigios, notarial, automatización e identidad digital.",
      },
    ],
  }),
  component: AplicacionesPage,
});

function AplicacionesPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Catálogo oficial"
        title="Doce aplicaciones especializadas"
        lead="Cada producto del ecosistema LXS resuelve un problema concreto del trabajo jurídico y conserva su propia identidad visual. El estado de disponibilidad se informa de manera explícita."
      >
        <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold">
          Solicitar acceso
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link to="/ecosistema" className="lxs-btn lxs-btn-ghost">
          Ver arquitectura
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-panel reveal" style={{ marginBottom: 30 }}>
          <div className="lxs-pills" style={{ margin: 0 }}>
            <span className="lxs-app-num" style={{ alignSelf: "center", marginRight: 6 }}>
              Estados posibles:
            </span>
            {LXS_STATUSES.map((status) => (
              <span key={status} className="lxs-status" data-status={status}>
                {status}
              </span>
            ))}
          </div>
        </div>

        <div className="lxs-app-grid">
          {LXS_APPS.map((app) => (
            <div key={app.slug} className="reveal">
              <AppCard app={app} />
            </div>
          ))}
        </div>

        <p className="lxs-note">
          El estado de cada aplicación se administra desde la configuración del portal. Ningún
          producto se presenta como disponible antes de estar operativo y verificado.
        </p>
      </section>

      <CtaBand
        title="¿No sabe por dónde empezar?"
        text="En una demostración privada revisamos su práctica y le indicamos qué aplicaciones del ecosistema aportan valor primero."
      />
    </SiteShell>
  );
}
