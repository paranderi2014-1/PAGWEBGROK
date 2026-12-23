import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { Plans } from "@/components/portal/plans";
import { Faq } from "@/components/portal/faq";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";
import { FAQ } from "@/lib/portal/site";

export const Route = createFileRoute("/planes")({
  head: () =>
    pageHead({
      title: "Planes y modalidades comerciales · LexIA Paraguay",
      description:
        "Modalidades de contratación del ecosistema LexIA Paraguay: mensual y anual, prueba de siete días prevista, y medios de pago contemplados. Sin cobros activos desde el portal.",
      path: "/planes",
    }),
  component: PlanesPage,
});

const PLAN_FAQ = FAQ.filter((item) => /contrata|pago|disponibles/i.test(item.q + item.a));

function PlanesPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Planes"
        title={
          <>
            Modalidades claras,
            <br />
            <span className="gold-text">sin letra chica.</span>
          </>
        }
        lead="Tres modalidades de adopción, contratación mensual o anual y prueba de siete días prevista para estudios. No publicamos precios ni cobramos desde el portal hasta que el proceso de alta esté completo."
        trace="LEX · COMERCIAL / 03 MODALIDADES"
        meta={
          <>
            <span>Mensual o anual</span>
            <span>Prueba de 7 días prevista</span>
            <span>Sin cobros activos</span>
          </>
        }
      />

      <Section eyebrow="Modalidades" title="Qué incluye cada plan">
        <Plans />
      </Section>

      <Section
        eyebrow="Condiciones"
        title="Preguntas sobre contratación"
        className="section-tint"
      >
        <Faq items={PLAN_FAQ.length > 0 ? PLAN_FAQ : FAQ.slice(0, 3)} />
        <div className="section-cta">
          <Link to="/demo" className="btn btn-gold">
            Solicitar demostración
          </Link>
          <Link to="/contacto" className="btn btn-ghost">
            Consultar una modalidad
          </Link>
        </div>
        <p style={{ marginTop: "1.6rem" }}>
          <Trace>LEX · COMERCIAL / CIERRE</Trace>
        </p>
      </Section>
    </>
  );
}
