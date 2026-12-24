import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/privacidad")({
  head: () =>
    pageHead({
      title: "Política de privacidad · LexIA Paraguay",
      description:
        "Política de privacidad del portal LexIA Paraguay: datos que se recogen en los formularios, finalidad, conservación y derechos de las personas.",
      path: "/privacidad",
    }),
  component: PrivacidadPage,
});

const SECTIONS = [
  {
    title: "1. Responsable del tratamiento",
    body: "El responsable del tratamiento es LexIA Paraguay, con domicilio institucional en Asunción, República del Paraguay. El canal oficial para ejercer derechos es el formulario de contacto de este portal.",
  },
  {
    title: "2. Datos que se recogen",
    body: "Sólo se recogen los datos que la persona envía voluntariamente en los formularios de contacto y de demostración: nombre, correo electrónico, organización, interés declarado y mensaje. No se solicitan datos sensibles ni datos de tarjetas.",
  },
  {
    title: "3. Finalidad",
    body: "Los datos se utilizan exclusivamente para responder la solicitud, coordinar una demostración y realizar el seguimiento comercial de esa conversación. No se utilizan para perfilado publicitario.",
  },
  {
    title: "4. Base de legitimación",
    body: "El tratamiento se apoya en el consentimiento expreso que la persona otorga al enviar el formulario. Sin ese consentimiento la solicitud no se registra.",
  },
  {
    title: "5. Conservación",
    body: "Las solicitudes se conservan mientras la conversación comercial esté activa y por el plazo necesario para atender eventuales reclamos. La persona puede solicitar su eliminación en cualquier momento.",
  },
  {
    title: "6. Cookies y almacenamiento local",
    body: "El portal no incorpora cookies publicitarias ni rastreadores de terceros. El inicio de sesión utiliza el almacenamiento del navegador provisto por el proveedor de identidad para mantener la sesión activa.",
  },
  {
    title: "7. Derechos",
    body: "La persona puede solicitar acceso, rectificación, actualización o eliminación de sus datos escribiendo por el formulario de contacto. Se responderá por el mismo canal.",
  },
  {
    title: "8. Seguridad",
    body: "El acceso a las áreas privadas se realiza mediante un proveedor de identidad único. Los datos de los formularios se almacenan en la base de datos de la aplicación y no se comparten con terceros ajenos al ecosistema.",
  },
];

function PrivacidadPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacidad"
        title={
          <>
            Política de
            <br />
            <span className="gold-text">privacidad.</span>
          </>
        }
        lead="Qué datos recibe el portal, para qué se usan y cómo se ejercen los derechos sobre ellos."
        trace="LEX · LEGAL / PRIVACIDAD"
      />

      <Section eyebrow="Documento" title="Política de privacidad del portal">
        <div className="notice notice-draft">
          <strong>Documento en revisión legal.</strong> Este texto es un borrador institucional y no
          sustituye la revisión de un profesional del derecho. Se publicará la versión definitiva
          cuando esa revisión esté completa.
        </div>

        <div className="legal-body">
          {SECTIONS.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </div>

        <div className="section-cta">
          <Link to="/contacto" className="btn btn-ghost">
            Ejercer un derecho
          </Link>
          <Link to="/terminos" className="btn btn-ghost">
            Ver los términos
          </Link>
        </div>
        <p style={{ marginTop: "1.6rem" }}>
          <Trace>LEX · LEGAL / PRIVACIDAD · BORRADOR</Trace>
        </p>
      </Section>
    </>
  );
}
