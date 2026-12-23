import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Mail, MessageCircle, Phone } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { CtaBand, PageHero, SectionHead } from "@/components/site/ui";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros · LexIA Paraguay · LXS" },
      {
        name: "description",
        content:
          "LexIA Paraguay y el ecosistema LXS: misión, criterio institucional y equipo responsable del LegalTech paraguayo.",
      },
    ],
  }),
  component: NosotrosPage,
});

const VALUES = [
  {
    title: "Autoridad jurídica",
    text: "Cada capacidad del ecosistema se construye sobre el marco normativo paraguayo y el criterio del profesional matriculado.",
  },
  {
    title: "Transparencia",
    text: "Informamos el estado real de cada aplicación y no presentamos como operativo lo que está en desarrollo.",
  },
  {
    title: "Confidencialidad",
    text: "La información del usuario es privada por defecto y no se utiliza para entrenar modelos públicos.",
  },
  {
    title: "Evolución sobria",
    text: "Preferimos productos sólidos y bien delimitados antes que catálogos inflados de funciones sin verificar.",
  },
] as const;

function NosotrosPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Nosotros"
        title="Tecnología jurídica hecha en Paraguay"
        lead="LexIA Paraguay desarrolla el ecosistema LXS — Legal Experience System — con una convicción: la tecnología debe ampliar el criterio del abogado, no sustituirlo."
      >
        <Link to="/contacto" className="lxs-btn lxs-btn-gold">
          Contactar al equipo
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-split">
          <article className="lxs-about-card reveal">
            <h2>El ecosistema LXS</h2>
            <p>
              LXS nace para ordenar la relación entre el profesional del derecho y la tecnología. En
              lugar de una aplicación monolítica, propone doce productos especializados que comparten
              identidad, acceso y servicios comunes.
            </p>
            <p>
              El portal institucional es la puerta oficial del ecosistema: presenta las aplicaciones,
              explica su arquitectura, publica los planes y canaliza las solicitudes de demostración y
              contacto.
            </p>
            <p>
              El desarrollo y la responsabilidad institucional corresponden al{" "}
              <strong>Abg. Cristhian Paranderi</strong>, abogado matriculado, con domicilio
              profesional en Asunción, República del Paraguay.
            </p>
          </article>

          <aside className="lxs-criterion reveal">
            <div className="lxs-criterion-label">
              <MapPin size={18} aria-hidden="true" />
              Datos institucionales
            </div>
            <ul>
              <li>Responsable: Abg. Cristhian Paranderi</li>
              <li>Domicilio: Asunción, República del Paraguay</li>
              <li>Horario de atención: lunes a viernes, 07:00 a 20:00</li>
              <li>Mercado principal: República del Paraguay</li>
            </ul>
            <div className="lxs-contact-list" style={{ marginTop: 20 }}>
              <div className="lxs-contact-item">
                <span className="lxs-contact-icon">
                  <Mail size={17} aria-hidden="true" />
                </span>
                <div>
                  <span>Correo</span>
                  <a href="mailto:abgparanderi1@gmail.com">abgparanderi1@gmail.com</a>
                </div>
              </div>
              <div className="lxs-contact-item">
                <span className="lxs-contact-icon">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <div>
                  <span>WhatsApp</span>
                  <a href="https://wa.me/595983649896">+595 983 649 896</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <SectionHead
          kicker="Criterio"
          title="Lo que sostiene cada decisión de producto"
          subtitle="Cuatro principios que ordenan el desarrollo del ecosistema."
        />
        <div className="lxs-cards">
          {VALUES.map((value) => (
            <article key={value.title} className="lxs-card reveal">
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-legal-hero reveal">
          <div className="lxs-legal-badge">
            <MessageCircle size={15} aria-hidden="true" />
            Contacto directo
          </div>
          <h2>Hablemos de su práctica</h2>
          <p>
            Si querés conocer el ecosistema, evaluar una aplicación o plantear una alianza
            institucional, escribinos y coordinamos una conversación.
          </p>
          <div className="lxs-page-actions">
            <Link to="/contacto" className="lxs-btn lxs-btn-gold">
              Ir a contacto
            </Link>
            <a href="https://wa.me/595983649896" className="lxs-btn lxs-btn-ghost">
              WhatsApp directo
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        title="Conozca el ecosistema en una demostración"
        text="Una conversación privada, sin compromiso, para revisar qué aplicaciones aportan valor a su trabajo."
      />
    </SiteShell>
  );
}
