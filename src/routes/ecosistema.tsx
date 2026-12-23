import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Fingerprint, Layers, Workflow } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { CtaBand, PageHero, SectionHead } from "@/components/site/ui";
import { LXS_GENERATIONS } from "@/lib/lxs-apps";

export const Route = createFileRoute("/ecosistema")({
  head: () => ({
    meta: [
      { title: "Ecosistema LXS · Arquitectura LegalTech · LexIA Paraguay" },
      {
        name: "description",
        content:
          "Cómo se compone LXS: identidad central, infraestructura compartida y doce aplicaciones especializadas con identidades visuales independientes.",
      },
    ],
  }),
  component: EcosistemaPage,
});

const LAYERS = [
  {
    icon: Fingerprint,
    kicker: "Capa de identidad",
    title: "LXS Core",
    text: "Identidad central, cuentas, organizaciones, roles y permisos. Es la puerta común del ecosistema y el punto donde se decide a qué aplicaciones accede cada usuario.",
  },
  {
    icon: Layers,
    kicker: "Capa de servicios",
    title: "Infraestructura compartida",
    text: "Servicios comunes de acceso, documentación y trazabilidad que evitan duplicar capacidades en cada producto y sostienen la evolución del ecosistema.",
  },
  {
    icon: Boxes,
    kicker: "Capa de producto",
    title: "Doce aplicaciones",
    text: "Productos independientes, cada uno con su especialización, su identidad visual y su propio entorno operativo. El portal los presenta; no los convierte en módulos de una sola aplicación.",
  },
] as const;

const PILLARS = [
  {
    icon: Workflow,
    title: "Integración por etapas",
    text: "La integración entre productos se habilita de forma progresiva. Cada conexión se documenta y se anuncia cuando está efectivamente operativa.",
  },
  {
    icon: Fingerprint,
    title: "Gestión centralizada de usuarios",
    text: "Las cuentas, organizaciones y roles se administran desde el núcleo del ecosistema, no desde cada aplicación por separado.",
  },
  {
    icon: Boxes,
    title: "Identidades independientes",
    text: "El portal conserva la identidad institucional oscura y dorada; cada aplicación exhibe su propia personalidad visual en su ficha y su entorno.",
  },
  {
    icon: Layers,
    title: "Evolución tecnológica",
    text: "Dos generaciones de producto y un plan de incorporación progresiva permiten sumar capacidades sin rehacer la arquitectura.",
  },
] as const;

function EcosistemaPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Arquitectura LXS"
        title="Un ecosistema, doce especialidades"
        lead="LXS — Legal Experience System — reúne doce soluciones especializadas que comparten identidad, acceso y servicios comunes, sin perder la autonomía de cada producto."
      >
        <Link to="/aplicaciones" className="lxs-btn lxs-btn-gold">
          Ver las doce aplicaciones
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-ghost">
          Solicitar demostración
        </Link>
      </PageHero>

      <section className="lxs-section">
        <SectionHead
          kicker="Composición"
          title="Tres capas, una sola puerta de acceso"
          subtitle="La arquitectura separa identidad, servicios compartidos y producto para que cada aplicación pueda evolucionar sin arrastrar al resto."
        />
        <div className="lxs-cards">
          {LAYERS.map((layer) => (
            <article key={layer.title} className="lxs-card reveal">
              <div className="lxs-criterion-label">
                <layer.icon size={18} aria-hidden="true" />
                {layer.kicker}
              </div>
              <h3>{layer.title}</h3>
              <p>{layer.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <SectionHead
          kicker="Principios"
          title="Cómo se integra el ecosistema"
          subtitle="Preferimos la transparencia a la promesa: cada capacidad se presenta con su estado real."
        />
        <div className="lxs-cards">
          {PILLARS.map((pillar) => (
            <article key={pillar.title} className="lxs-card reveal">
              <div className="lxs-criterion-label">
                <pillar.icon size={18} aria-hidden="true" />
                Principio
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lxs-section">
        <SectionHead
          kicker="Generaciones"
          title="Dos generaciones de producto"
          subtitle="La primera generación consolida las fundaciones del trabajo jurídico; la segunda profundiza en especialidades avanzadas."
        />
        <div className="lxs-timeline">
          {LXS_GENERATIONS.map((generation) => (
            <div key={generation.label} className="lxs-step reveal">
              <span>{generation.range}</span>
              <div>
                <h3>{generation.label}</h3>
                <p>{generation.description}</p>
              </div>
            </div>
          ))}
          <div className="lxs-step reveal">
            <span>Etapa siguiente</span>
            <div>
              <h3>Habilitación progresiva</h3>
              <p>
                Las integraciones entre aplicaciones, la contratación pública y los servicios
                compartidos se habilitan por etapas. El portal informa el estado de cada producto y
                no presenta como operativo lo que todavía está en desarrollo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-legal-hero reveal">
          <div className="lxs-legal-badge">Identidad</div>
          <h2>Una marca institucional, doce personalidades</h2>
          <p>
            El portal LXS conserva una identidad oscura y dorada, sobria y premium. Cada aplicación
            mantiene su propia paleta, su propia tipografía y su propio concepto de interfaz, que se
            exhiben en su ficha del catálogo.
          </p>
          <div className="lxs-page-actions">
            <Link to="/aplicaciones" className="lxs-btn lxs-btn-ghost">
              Recorrer identidades
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Conozca el ecosistema completo"
        text="Coordine una demostración privada y revise con nuestro equipo qué aplicaciones se ajustan a su práctica."
      />
    </SiteShell>
  );
}
