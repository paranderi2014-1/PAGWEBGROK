import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/portal/hero";
import { Pillars } from "@/components/portal/pillars";
import { Plans } from "@/components/portal/plans";
import { Faq } from "@/components/portal/faq";
import { AuditTable } from "@/components/portal/audit";
import { Section, Trace } from "@/components/portal/section";
import { JsonLd, Reveal, useReveal } from "@/components/portal/effects";
import { ORGANIZATION_JSON_LD, pageHead } from "@/lib/portal/seo";
import { APP_COUNT } from "@/lib/portal/apps";
import { DIFFERENTIATORS, LEGAL_NOTICE, TECHNOLOGY, TRUST } from "@/lib/portal/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "LexIA Paraguay · Ecosistema LegalTech del Paraguay",
      description:
        "Doce aplicaciones para la operación jurídica y la infraestructura empresarial del derecho en Paraguay. Portal público, catálogo completo y criterio humano en cada resultado.",
      path: "/",
    }),
  component: Home,
});

function Home() {
  useReveal();

  return (
    <>
      <JsonLd data={ORGANIZATION_JSON_LD} />
      <Hero />

      {/* 1. Ecosistema y doce pilares */}
      <Section
        id="ecosistema"
        eyebrow="El ecosistema"
        title={
          <>
            Doce aplicaciones, dos generaciones,
            <br />
            <span className="gold-text">una misma disciplina.</span>
          </>
        }
        lead="La operación jurídica diaria y la infraestructura empresarial del derecho, organizadas como productos independientes sobre una base común. Cada ficha informa su estado real."
      >
        <Pillars />
        <div className="section-cta">
          <Link to="/apps" className="btn btn-ghost">
            Abrir el catálogo completo
          </Link>
          <span className="section-cta-note">Todas las fichas son públicas, sin registro.</span>
        </div>
      </Section>

      {/* 2. Cifras del ecosistema */}
      <section className="section" style={{ paddingTop: 0 }} aria-label="Cifras del ecosistema">
        <div className="wrap">
          <div className="stats reveal">
            <div className="stat">
              <strong>{String(APP_COUNT).padStart(2, "0")}</strong>
              <span>Aplicaciones en el catálogo</span>
            </div>
            <div className="stat">
              <strong>02</strong>
              <span>Generaciones de producto</span>
            </div>
            <div className="stat">
              <strong>01</strong>
              <span>Proveedor de identidad</span>
            </div>
            <div className="stat">
              <strong>00</strong>
              <span>Enlaces simulados</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Diferenciadores */}
      <Section
        id="diferenciadores"
        eyebrow="Diferenciadores"
        title="Cómo trabaja el ecosistema"
        lead="Cuatro decisiones de diseño que ordenan el resto: criterio humano, fuente verificable, privacidad por defecto y adopción modular."
        className="section-tint"
      >
        <div className="feature-grid">
          {DIFFERENTIATORS.map((item, index) => (
            <Reveal as="article" className="feature" delay={index * 70} key={item.n}>
              <span className="feature-num">{item.n}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4. Tecnología jurídica */}
      <Section
        id="tecnologia"
        eyebrow="Inteligencia artificial"
        title="Tecnología jurídica con contención"
        lead="La promesa no es «responder todo», sino responder con la fuente a la vista y con el límite explícito de lo que una máquina puede afirmar."
      >
        <div className="split">
          <ol className="tech-list">
            {TECHNOLOGY.map((item, index) => (
              <li key={item.title}>
                <span className="tech-num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="specimen" aria-label="Muestra de trazabilidad">
            <Trace>Muestra · consulta asistida</Trace>
            <div>
              <p className="specimen-q">¿Cómo se computa el traslado en el proceso civil?</p>
              <p className="specimen-a">
                El plazo se cuenta en días hábiles desde la notificación; el cómputo exacto debe
                verificarse en la fuente oficial y en el expediente.
              </p>
              <div className="specimen-src">
                <span>Referencia</span>
                <strong>Norma procesal citada</strong>
                <span>Estado</span>
                <strong>Orientativo · revisión humana</strong>
              </div>
            </div>
            <p className="specimen-note">
              Ejemplo de formato de respuesta. No es una cita normativa ni un dictamen.
            </p>
          </aside>
        </div>
      </Section>

      {/* 5. Seguridad y confianza */}
      <Section
        id="confianza"
        eyebrow="Seguridad y privacidad"
        title="Transparencia antes que promesas"
        lead="El portal publica lo que puede sostener: acceso público sin registro, un único proveedor de identidad y estados honestos por producto."
        className="section-tint"
      >
        <div className="trust-grid">
          {TRUST.map((item, index) => (
            <Reveal as="article" className="trust" delay={index * 70} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="section-cta">
          <Link to="/criterio" className="btn btn-ghost">
            Leer el criterio jurídico
          </Link>
          <Link to="/marco-legal" className="btn btn-ghost">
            Marco legal y fuentes
          </Link>
        </div>
      </Section>

      {/* 6. Planes */}
      <Section
        id="planes"
        eyebrow="Modalidades comerciales"
        title="Planes y formas de contratación"
        lead="Contratación mensual o anual, con prueba de siete días prevista para la modalidad de estudio. Sin precios publicados: se definen con el equipo comercial."
      >
        <Plans />
      </Section>

      {/* 7. Auditoría y seguridad */}
      <Section
        id="auditoria"
        eyebrow="Auditoría y seguridad"
        title="Registro público de la reparación"
        lead="La auditoría técnica de este portal queda a la vista: causa raíz del fallo de acceso, hallazgos de seguridad y la prueba que demuestra cada reparación."
        className="section-tint"
      >
        <AuditTable />
      </Section>

      {/* 8. Preguntas frecuentes */}
      <Section id="preguntas" eyebrow="Preguntas frecuentes" title="Lo que conviene saber antes de decidir">
        <Faq />
      </Section>

      {/* 9. CTA comercial — banda con la fotografía original */}
      <section className="cta" aria-label="Solicitar demostración">
        <video className="cta-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="cta-shade" />
        <div className="cta-inner">
          <h2>
            Vea el ecosistema funcionando
            <br />
            <span className="gold-text">sobre su propia operación.</span>
          </h2>
          <p>
            Coordinamos una sesión con el equipo y revisamos qué aplicaciones necesita su estudio
            antes de cualquier contratación.
          </p>
          <Link to="/demo" className="btn btn-gold">
            Solicitar demostración
          </Link>
          <p style={{ marginTop: "1.6rem", fontSize: "0.8rem", color: "rgba(248,248,248,0.55)" }}>
            {LEGAL_NOTICE}
          </p>
        </div>
      </section>
    </>
  );
}
