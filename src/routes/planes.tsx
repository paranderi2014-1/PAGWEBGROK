import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { CtaBand, PageHero, SectionHead } from "@/components/site/ui";
import { LXS_PAYMENT_METHODS, LXS_PLANS, LXS_SUBSCRIPTION_STATES } from "@/lib/lxs-apps";

export const Route = createFileRoute("/planes")({
  head: () => ({
    meta: [
      { title: "Planes y prueba gratuita · LXS · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Planes individual, para estudios jurídicos y corporativo. Contratación mensual o anual, prueba gratuita de 7 días y métodos de pago previstos para Paraguay.",
      },
    ],
  }),
  component: PlanesPage,
});

function PlanesPage() {
  const [billing, setBilling] = useState<"mensual" | "anual">("mensual");

  return (
    <SiteShell>
      <PageHero
        kicker="Planes"
        title="Planes claros, contratación transparente"
        lead="El modelo comercial del ecosistema es SaaS público, con modalidad mensual o anual y prueba gratuita de 7 días. La contratación se habilita cuando el proveedor de pagos esté autorizado."
      >
        <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold">
          Solicitar demostración
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link to="/contacto" className="lxs-btn lxs-btn-ghost">
          Consultar condiciones
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-billing-wrap">
          <div className="lxs-billing" role="group" aria-label="Modalidad de contratación">
            <button
              type="button"
              aria-pressed={billing === "mensual"}
              onClick={() => setBilling("mensual")}
            >
              Mensual
            </button>
            <button
              type="button"
              aria-pressed={billing === "anual"}
              onClick={() => setBilling("anual")}
            >
              Anual
            </button>
          </div>
        </div>

        <div className="lxs-plan-grid">
          {LXS_PLANS.map((plan) => (
            <article key={plan.id} className="lxs-plan reveal" data-featured={plan.featured}>
              <span className="lxs-plan-audience">{plan.audience}</span>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <div className="lxs-plan-price">
                <strong>Consultar</strong>
                <span>
                  Contratación {billing} · precio a definir según alcance
                </span>
              </div>
              <ul>
                {plan.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold lxs-btn-sm">
                {plan.featured ? "Comenzar prueba" : "Solicitar información"}
              </Link>
            </article>
          ))}
        </div>

        <p className="lxs-note">
          No publicamos precios definitivos hasta habilitar la contratación: los valores se
          configurarán desde la administración del portal y se informarán antes de cualquier cobro.
          La prueba gratuita de 7 días no genera cargos.
        </p>
      </section>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-split">
          <article className="lxs-about-card reveal">
            <h2>Métodos de pago previstos</h2>
            <p>
              La estructura comercial está preparada para integrar un proveedor de pagos compatible
              con el Paraguay. No se registran datos de tarjetas directamente en el portal.
            </p>
            <ul className="lxs-bullet-list">
              {LXS_PAYMENT_METHODS.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
            <p>
              Los cobros no se activan hasta que el proveedor correspondiente esté seleccionado y
              autorizado.
            </p>
          </article>

          <aside className="lxs-criterion reveal">
            <div className="lxs-criterion-label">
              <Check size={18} aria-hidden="true" />
              Estados de suscripción
            </div>
            <ul>
              {LXS_SUBSCRIPTION_STATES.map((state) => (
                <li key={state}>{state}</li>
              ))}
            </ul>
            <p style={{ marginTop: 16, fontSize: "0.86rem", color: "var(--text-muted)" }}>
              La suscripción es independiente de la autenticación: iniciar sesión no otorga acceso
              automático a todas las aplicaciones.
            </p>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Empiece con la prueba de 7 días"
        text="Solicite una demostración y le indicamos qué plan se ajusta al tamaño y las necesidades de su equipo."
        primaryLabel="Solicitar prueba"
      />
    </SiteShell>
  );
}
