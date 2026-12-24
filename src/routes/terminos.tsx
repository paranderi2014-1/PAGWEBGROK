import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/terminos")({
  head: () =>
    pageHead({
      title: "Términos de uso · LexIA Paraguay",
      description:
        "Términos de uso del portal LexIA Paraguay: naturaleza informativa del contenido, cuentas de acceso, uso aceptable y condiciones comerciales.",
      path: "/terminos",
    }),
  component: TerminosPage,
});

const SECTIONS = [
  {
    title: "1. Objeto",
    body: "Estos términos regulan el uso del portal institucional de LexIA Paraguay. El portal presenta el ecosistema de aplicaciones jurídicas, sus fichas de producto y las vías de contacto comercial.",
  },
  {
    title: "2. Naturaleza del contenido",
    body: "El contenido del portal es informativo. No constituye asesoramiento jurídico, dictamen ni opinión legal. Las referencias normativas y jurisprudenciales deben verificarse en la fuente oficial vigente.",
  },
  {
    title: "3. Acceso y cuentas",
    body: "La navegación por el portal no requiere cuenta. El acceso a áreas privadas requiere autenticación con el proveedor de identidad del ecosistema. Cada persona es responsable de la confidencialidad de sus credenciales.",
  },
  {
    title: "4. Uso aceptable",
    body: "No se permite el uso del portal para actividades ilícitas, para intentar vulnerar la seguridad del servicio, ni para extraer contenido de forma automatizada que afecte su disponibilidad.",
  },
  {
    title: "5. Planes y pagos",
    body: "Las modalidades comerciales publicadas son informativas. No existe pasarela de pagos activa: ninguna contratación se cobra desde el portal y las condiciones se acuerdan con el equipo comercial.",
  },
  {
    title: "6. Propiedad intelectual",
    body: "La marca, la identidad visual y los contenidos propios del portal pertenecen a LexIA Paraguay. Las referencias a normas y jurisprudencia pertenecen a sus fuentes originales.",
  },
  {
    title: "7. Límite de responsabilidad",
    body: "El portal se ofrece «tal como está». No se garantiza la disponibilidad ininterrumpida del servicio ni la exactitud de contenidos de terceros enlazados desde él.",
  },
  {
    title: "8. Ley aplicable",
    body: "Estos términos se interpretan conforme a la legislación de la República del Paraguay. Cualquier controversia se someterá a los tribunales competentes de Asunción.",
  },
];

function TerminosPage() {
  return (
    <>
      <PageHero
        eyebrow="Términos"
        title={
          <>
            Términos
            <br />
            <span className="gold-text">de uso.</span>
          </>
        }
        lead="Condiciones de uso del portal institucional y naturaleza del contenido publicado."
        trace="LEX · LEGAL / TÉRMINOS"
      />

      <Section eyebrow="Documento" title="Términos de uso del portal">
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
          <Link to="/privacidad" className="btn btn-ghost">
            Política de privacidad
          </Link>
          <Link to="/contacto" className="btn btn-ghost">
            Consultar los términos
          </Link>
        </div>
        <p style={{ marginTop: "1.6rem" }}>
          <Trace>LEX · LEGAL / TÉRMINOS · BORRADOR</Trace>
        </p>
      </Section>
    </>
  );
}
