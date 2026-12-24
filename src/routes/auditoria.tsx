import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { AuditLedger } from "@/components/portal/audit";
import { useReveal } from "@/components/portal/effects";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/auditoria")({
  head: () =>
    pageHead({
      title: "Auditoría y seguridad · registro público · LexIA Paraguay",
      description:
        "Registro público de la auditoría técnica del portal LexIA Paraguay: causa raíz del fallo de acceso, hallazgos de seguridad, reparaciones y pruebas ejecutadas.",
      path: "/auditoria",
    }),
  component: AuditoriaPage,
});

function AuditoriaPage() {
  useReveal();

  return (
    <>
      <PageHero
        eyebrow="Auditoría y seguridad"
        title={
          <>
            El registro,
            <br />
            <span className="gold-text">a la vista.</span>
          </>
        }
        lead="Doce hallazgos documentados con su causa, impacto, reparación y la prueba que la demuestra. La transparencia técnica es parte del producto, no un anexo."
        trace="LEX · AUDITORÍA / 12 HALLAZGOS"
        meta={
          <>
            <span>Severidad: 5 críticos · 3 altos · 3 medios · 1 bajo</span>
            <span>Estado: 9 reparados · 1 mitigado · 2 documentados</span>
          </>
        }
      />

      <Section eyebrow="Registro" title="Hallazgos, reparaciones y pruebas">
        <AuditLedger />
        <div className="notice">
          <strong>Alcance.</strong> Esta auditoría cubre el código de este repositorio y su entorno de
          vista previa. No incluye infraestructura de terceros, configuraciones del panel de Firebase
          ni servicios externos que el propietario deba habilitar.
        </div>
        <div className="section-cta">
          <Link to="/contacto" className="btn btn-ghost">
            Consultar el informe
          </Link>
          <Link to="/criterio" className="btn btn-ghost">
            Criterio jurídico
          </Link>
        </div>
        <p style={{ marginTop: "1.6rem" }}>
          <Trace>LEX · AUDITORÍA / FIN DEL REGISTRO</Trace>
        </p>
      </Section>
    </>
  );
}
