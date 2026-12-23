import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import { ContactForm } from "@/components/site/forms";
import { PageHero } from "@/components/site/ui";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto · LexIA Paraguay · LXS" },
      {
        name: "description",
        content:
          "Contacte al equipo de LexIA Paraguay: consultas sobre el ecosistema LXS, aplicaciones, planes y alianzas institucionales.",
      },
    ],
  }),
  component: ContactoPage,
});

function ContactoPage() {
  return (
    <SiteShell>
      <PageHero
        kicker="Contacto"
        title="Hablemos de su práctica jurídica"
        lead="Completá el formulario y el equipo de LexIA Paraguay te responde a la brevedad posible. También podés escribirnos directamente por WhatsApp."
      >
        <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-ghost">
          Prefiero una demostración
        </Link>
      </PageHero>

      <section className="lxs-section lxs-section-tight">
        <div className="lxs-contact-layout">
          <div className="lxs-contact-box reveal">
            <h2>Contacto directo</h2>
            <p>Si tenés consultas sobre LexIAParaguay, podés contactar a:</p>

            <div className="lxs-contact-list">
              <div className="lxs-contact-item">
                <span className="lxs-contact-icon">
                  <User size={18} aria-hidden="true" />
                </span>
                <div>
                  <span>Responsable</span>
                  <strong>Abg. Cristhian Paranderi</strong>
                </div>
              </div>
              <div className="lxs-contact-item">
                <span className="lxs-contact-icon">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <div>
                  <span>WhatsApp</span>
                  <a href="https://wa.me/595983649896">+595 983 649 896</a>
                </div>
              </div>
              <div className="lxs-contact-item">
                <span className="lxs-contact-icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div>
                  <span>Email</span>
                  <a href="mailto:abgparanderi1@gmail.com">abgparanderi1@gmail.com</a>
                </div>
              </div>
              <div className="lxs-contact-item">
                <span className="lxs-contact-icon">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <span>Ubicación</span>
                  <strong>Asunción, Paraguay</strong>
                </div>
              </div>
              <div className="lxs-contact-item">
                <span className="lxs-contact-icon">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <div>
                  <span>Horario</span>
                  <strong>Lunes a Viernes 07:00 a 20:00</strong>
                </div>
              </div>
            </div>

            <div className="lxs-wa-cta">
              <h3>Escribinos por WhatsApp</h3>
              <p>Tocá el botón y se abre el chat directo con el responsable de LexIAParaguay.</p>
              <a
                href="https://wa.me/595983649896"
                className="lxs-wa-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={20} aria-hidden="true" />
                Escribir por WhatsApp
              </a>
              <div className="lxs-wa-number">+595 983 649 896</div>
            </div>
          </div>

          <div className="reveal">
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
