import { createFileRoute } from "@tanstack/react-router";
import { ForgotPasswordForm } from "@/components/portal/auth-forms";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/forgot-password")({
  head: () =>
    pageHead({
      title: "Recuperar contraseña · LexIA Paraguay",
      description:
        "Restablecimiento de contraseña de la cuenta de acceso al ecosistema LexIA Paraguay.",
      path: "/forgot-password",
      noindex: true,
    }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  return (
    <>
      <PageHero
        eyebrow="Recuperación"
        title={
          <>
            Recuperar
            <br />
            <span className="gold-text">el acceso.</span>
          </>
        }
        lead="Enviamos un enlace de restablecimiento al correo registrado. Por seguridad, la respuesta no confirma si una dirección existe o no."
        trace="LEX · IDENTIDAD / RECUPERACIÓN"
      />

      <Section eyebrow="Contraseña" title="Restablecer el acceso">
        <div className="auth-shell">
          <div className="auth-intro">
            <ul className="detail-list" style={{ marginTop: 0 }}>
              <li>El enlace se envía al correo registrado</li>
              <li>Tiene vigencia limitada</li>
              <li>No confirma si la cuenta existe</li>
            </ul>
            <p style={{ marginTop: "1.4rem" }}>
              <Trace>Un único proveedor de identidad · Firebase Authentication</Trace>
            </p>
          </div>
          <ForgotPasswordForm />
        </div>
      </Section>
    </>
  );
}
