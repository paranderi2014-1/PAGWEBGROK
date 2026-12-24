import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { ContactForm } from "@/components/portal/contact-form";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";
import { CONTACT } from "@/lib/portal/site";

export const Route = createFileRoute("/contacto")({
  head: () =>
    pageHead({
      title: "Contacto · LexIA Paraguay",
      description:
        "Contacto institucional del ecosistema LexIA Paraguay. Formulario para consultas sobre las doce aplicaciones, planes y modalidades de contratación.",
      path: "/contacto",
    }),
  component: ContactoPage,
});

function ContactoPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title={
          <>
            Hablemos de su
            <br />
            <span className="gold-text">operación jurídica.</span>
          </>
        }
        lead="Cuéntenos qué necesita resolver. El equipo responde al correo indicado y coordina una demostración si corresponde."
        trace="LEX · CONTACTO / FORMULARIO OFICIAL"
      />

      <Section eyebrow="Formulario" title="Escribir al equipo">
        <div className="contact-layout">
          <div className="panel">
            <h2 className="contact-title">Solicitud de contacto</h2>
            <ContactForm intent="contacto" />
          </div>

          <aside aria-label="Canales institucionales">
            <Trace>Canales</Trace>
            <div className="contact-block" style={{ marginTop: "0.8rem" }}>
              <h3>Dirección</h3>
              <p>{CONTACT.address}</p>
            </div>
            <div className="contact-block">
              <h3>Canal oficial</h3>
              <p>{CONTACT.channelNote}</p>
            </div>
            <div className="contact-block">
              <h3>Horario de atención</h3>
              <p>Días hábiles, horario de Paraguay (America/Asunción).</p>
            </div>
            <div className="contact-block">
              <h3>Privacidad</h3>
              <p>
                Los datos enviados se usan para responder esta solicitud. Ver la política de
                privacidad para el detalle.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
