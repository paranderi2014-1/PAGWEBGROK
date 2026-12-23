import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";
import { APP_COUNT } from "@/lib/portal/apps";

export const Route = createFileRoute("/plataforma")({
  head: () =>
    pageHead({
      title: "Plataforma · arquitectura del ecosistema · LexIA Paraguay",
      description:
        "Arquitectura del ecosistema LXS: portal público, un único proveedor de identidad, doce aplicaciones independientes y servicios compartidos sólo donde hay una necesidad real.",
      path: "/plataforma",
    }),
  component: PlataformaPage,
});

const LAYERS = [
  {
    n: "01",
    title: "Portal público",
    text: "Presentación institucional, catálogo, fichas de producto, contenido legal y captación comercial. Es lo que está viendo: público, indexable y sin registro.",
  },
  {
    n: "02",
    title: "Identidad",
    text: "Un único proveedor de autenticación (Firebase) para todo el ecosistema. El acceso es una acción secundaria; navegar nunca lo requiere.",
  },
  {
    n: "03",
    title: "Aplicaciones",
    text: "Doce productos independientes, con su propia identidad, permisos y experiencia. No se incrustan tableros operativos en el portal institucional.",
  },
  {
    n: "04",
    title: "Servicios compartidos",
    text: "Sólo aquello que resuelve una necesidad real y verificada: identidad, registro de actividad y acceso a fuentes jurídicas. Sin duplicar lógica por producto.",
  },
  {
    n: "05",
    title: "Datos jurídicos",
    text: "Fuentes oficiales paraguayas priorizadas, con referencia y procedencia conservadas. Ningún corpus se declara completo si no hay evidencia de ello.",
  },
];

function PlataformaPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Plataforma"
        title={
          <>
            Una arquitectura sobria
            <br />
            <span className="serif-accent">para una operación seria.</span>
          </>
        }
        lead="El ecosistema se ordena en capas con responsabilidades separadas. El portal presenta; las aplicaciones operan; los servicios compartidos sólo existen donde hay una necesidad demostrada."
        trace="LEX · PLATAFORMA / 05 CAPAS"
        meta={
          <div className="page-hero-meta">
            <span>{APP_COUNT} aplicaciones</span>
            <span>1 proveedor de identidad</span>
            <span>0 tableros en la portada</span>
          </div>
        }
      />

      <Section
        eyebrow="Capas"
        title="Qué hace cada parte"
        lead="Cada capa puede evolucionar sin arrastrar a las demás. Esa separación es lo que permite adoptar una aplicación sin migrar toda la operación."
        trace="LEX · PLATAFORMA / RESPONSABILIDADES"
      >
        <ol className="layer-list">
          {LAYERS.map((layer) => (
            <li key={layer.n}>
              <span className="layer-num">{layer.n}</span>
              <div>
                <h3>{layer.title}</h3>
                <p>{layer.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Límites explícitos"
        title="Lo que este portal no es"
        trace="LEX · PLATAFORMA / LÍMITES"
        className="section-tint"
      >
        <div className="limits">
          <div>
            <h3>No es un dashboard</h3>
            <p>
              La portada presenta el ecosistema; no abre expedientes ni tableros de trabajo. Las
              herramientas operativas viven en cada producto.
            </p>
          </div>
          <div>
            <h3>No es un panel de administración</h3>
            <p>
              No hay consola administrativa expuesta al público ni datos de clientes en el sitio
              institucional.
            </p>
          </div>
          <div>
            <h3>No es asesoramiento jurídico</h3>
            <p>
              El contenido del portal es informativo. Cualquier referencia normativa debe
              verificarse en la fuente oficial.
            </p>
          </div>
        </div>
        <div className="section-cta">
          <Link to="/apps" className="btn btn-line">
            Ver las doce aplicaciones
          </Link>
          <Link to="/criterio" className="btn btn-line">
            Leer el criterio jurídico
          </Link>
        </div>
        <Trace>LEX · PLATAFORMA / CIERRE</Trace>
      </Section>
    </>
  );
}
