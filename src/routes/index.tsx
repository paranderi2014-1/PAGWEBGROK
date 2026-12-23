import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Scale, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { AppCard, Counter, CtaBand, SectionHead } from "@/components/site/ui";
import { LXS_APPS, LXS_PLANS, LXS_SEGMENTS } from "@/lib/lxs-apps";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LexIA Paraguay · LXS — Ecosistema LegalTech del Paraguay" },
      {
        name: "description",
        content:
          "LXS — Legal Experience System. Doce aplicaciones LegalTech especializadas para abogados, estudios jurídicos, empresas e instituciones del Paraguay.",
      },
    ],
  }),
  component: Home,
});

const BENEFITS = [
  {
    tone: "gold",
    title: "Identidad central",
    kicker: "LXS Core",
    text: "Una sola cuenta para acceder a las aplicaciones habilitadas, con permisos y trazabilidad gestionados desde el ecosistema.",
  },
  {
    tone: "navy",
    title: "Infraestructura compartida",
    kicker: "Arquitectura",
    text: "Servicios comunes de identidad, acceso y documentación para que cada producto se concentre en su especialidad jurídica.",
  },
  {
    tone: "black",
    title: "Especialización real",
    kicker: "Doce productos",
    text: "Cada aplicación resuelve un problema concreto del trabajo jurídico, con su propia identidad visual y su propio entorno operativo.",
  },
  {
    tone: "platinum",
    title: "Evolución por etapas",
    kicker: "Transparencia",
    text: "Los estados de disponibilidad son explícitos: no presentamos como operativo ningún producto que todavía esté en desarrollo.",
  },
] as const;

function Home() {
  return (
    <SiteShell>
      <section className="lxs-hero">
        <div className="lxs-hero-inner">
          <span className="lxs-hero-badge">LXS · Legal Experience System</span>
          <h1>
            El <span className="lxs-gradient">Ecosistema LegalTech</span> más completo para abogados
            y estudios jurídicos del Paraguay
          </h1>
          <p className="lxs-hero-lead">
            Doce aplicaciones especializadas, una identidad central y una infraestructura compartida.
            Automatización, inteligencia artificial, expedientes, contratos y gestión documental para
            el ejercicio profesional en la República del Paraguay.
          </p>
          <div className="lxs-hero-actions">
            <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold">
              Solicitar demostración
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/ecosistema" className="lxs-btn lxs-btn-ghost">
              Explorar ecosistema
            </Link>
            <Link to="/aplicaciones" className="lxs-btn lxs-btn-ghost">
              Conocer aplicaciones
            </Link>
          </div>
          <p className="lxs-hero-note">
            Prueba gratuita de 7 días · Acceso centralizado · Mercado: República del Paraguay
          </p>
        </div>
      </section>

      <section className="lxs-dashboard reveal" aria-label="Indicadores del ecosistema">
        <div className="lxs-panel">
          <div className="lxs-widget-grid">
            <div className="lxs-widget">
              <h3>Aplicaciones especializadas</h3>
              <strong>12</strong>
            </div>
            <div className="lxs-widget">
              <h3>Generaciones de producto</h3>
              <strong>2</strong>
            </div>
            <div className="lxs-widget">
              <h3>Identidad central</h3>
              <strong>1</strong>
            </div>
            <div className="lxs-widget">
              <h3>Prueba gratuita</h3>
              <strong>7 días</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="lxs-stats reveal" aria-label="Cifras del ecosistema">
        <div className="lxs-stats-grid">
          <Counter target={12} label="Aplicaciones especializadas" />
          <Counter target={2} label="Generaciones de producto" />
          <Counter target={6} label="Segmentos profesionales" />
          <Counter target={7} suffix=" días" label="Prueba gratuita" />
        </div>
      </section>

      <section className="lxs-section">
        <div className="lxs-split">
          <article className="lxs-about-card reveal">
            <span className="lxs-kicker" style={{ textAlign: "left" }}>
              Presentación institucional
            </span>
            <h2>LXS — Legal Experience System</h2>
            <p>
              LexIAParaguay es el portal oficial del ecosistema LXS, concebido como la puerta de
              acceso a doce soluciones LegalTech especializadas. No es una única aplicación jurídica:
              es una arquitectura de productos independientes que comparten identidad, acceso y
              servicios comunes.
            </p>
            <p>
              El ecosistema está pensado para el mercado paraguayo y para el trabajo real del
              profesional del derecho: investigación y redacción asistida, gestión de expedientes,
              contratos, compliance, litigios, gestión notarial, automatización de flujos y relación
              con el cliente.
            </p>
            <p>
              La transformación digital del sector jurídico no consiste en reemplazar el criterio del
              abogado, sino en darle mejores instrumentos. Cada resultado generado por las
              herramientas del ecosistema requiere revisión y validación profesional.
            </p>
            <div className="lxs-pills">
              <Link to="/ecosistema" className="lxs-pill">
                Arquitectura LXS
              </Link>
              <Link to="/inteligencia-juridica" className="lxs-pill">
                Inteligencia jurídica
              </Link>
              <Link to="/soluciones" className="lxs-pill">
                Soluciones por segmento
              </Link>
              <Link to="/planes" className="lxs-pill">
                Planes y prueba
              </Link>
            </div>
          </article>

          <aside className="lxs-criterion reveal">
            <div className="lxs-criterion-label">
              <ShieldCheck size={18} aria-hidden="true" />
              Criterio institucional
            </div>
            <ul>
              <li>Orientación exclusiva al marco jurídico de la República del Paraguay.</li>
              <li>Criterio humano obligatorio en la revisión de todo resultado asistido por IA.</li>
              <li>Estados de disponibilidad explícitos: no simulamos productos operativos.</li>
              <li>Identidades visuales independientes para cada una de las doce aplicaciones.</li>
              <li>Acceso centralizado con permisos y trazabilidad desde LXS Core.</li>
              <li>Documentación técnica de las integraciones que requieren configuración externa.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="lxs-section lxs-section-tight" id="aplicaciones">
        <SectionHead
          kicker="Catálogo oficial"
          title="Doce aplicaciones. Un solo ecosistema."
          subtitle="Cada producto conserva su identidad, su especialización y su estado de disponibilidad. Conocé las fichas completas en el catálogo."
        />
        <div className="lxs-app-grid">
          {LXS_APPS.map((app) => (
            <div key={app.slug} className="reveal">
              <AppCard app={app} />
            </div>
          ))}
        </div>
        <div className="lxs-page-actions" style={{ justifyContent: "center", marginTop: 34 }}>
          <Link to="/aplicaciones" className="lxs-btn lxs-btn-ghost">
            Ver catálogo completo
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="lxs-section">
        <SectionHead
          kicker="Ventajas competitivas"
          title="Por qué LXS"
          subtitle="Una arquitectura pensada para crecer sin perder identidad ni control."
        />
        <div className="lxs-cards">
          {BENEFITS.map((benefit) => (
            <article key={benefit.title} className={`lxs-card lxs-tone-${benefit.tone} reveal`}>
              <h4>{benefit.kicker}</h4>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lxs-section">
        <div className="lxs-legal-hero reveal">
          <div className="lxs-legal-badge">
            <Scale size={15} aria-hidden="true" />
            Inteligencia jurídica paraguaya
          </div>
          <h2>Criterio jurídico asistido, con fuentes oficiales como referencia</h2>
          <p>
            El ecosistema está orientado a la legislación, la jurisprudencia y la documentación
            jurídica de la República del Paraguay. Las capacidades de investigación asistida,
            recuperación documental, análisis e interpretación normativa se desarrollan por etapas y
            se documentan con su estado real.
          </p>
          <p>
            No afirmamos una base jurídica completa ni una actualización automática: esa
            infraestructura debe implementarse y verificarse antes de presentarse como disponible.
          </p>
          <div className="lxs-page-actions">
            <Link to="/inteligencia-juridica" className="lxs-btn lxs-btn-ghost">
              Conocer capacidades
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <SectionHead
          kicker="Soluciones"
          title="Un ecosistema para cada forma de ejercer"
          subtitle="Abogados independientes, estudios, firmas, departamentos jurídicos, empresas e instituciones."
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
              <Link to="/soluciones" className="lxs-app-link">
                Ver solución
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="lxs-section">
        <SectionHead
          kicker="Planes"
          title="Planes claros, contratación transparente"
          subtitle="Modalidad mensual o anual, con prueba gratuita de 7 días. Los precios se publican al habilitarse la contratación."
        />
        <div className="lxs-plan-grid">
          {LXS_PLANS.map((plan) => (
            <article key={plan.id} className="lxs-plan reveal" data-featured={plan.featured}>
              <span className="lxs-plan-audience">{plan.audience}</span>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
              <div className="lxs-plan-price">
                <strong>Consultar</strong>
                <span>Precio a definir</span>
              </div>
              <ul>
                {plan.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <Link to="/planes" className="lxs-btn lxs-btn-ghost lxs-btn-sm">
                Ver condiciones
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Transforme su estudio jurídico con tecnología de clase mundial"
        text="Conozca el ecosistema LXS en una demostración privada y defina con nuestro equipo el punto de partida para su organización."
        primaryLabel="Solicitar demo privada"
      />
    </SiteShell>
  );
}
