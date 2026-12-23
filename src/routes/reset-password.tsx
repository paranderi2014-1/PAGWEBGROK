import { createFileRoute } from "@tanstack/react-router";
import { ResetPasswordForm } from "@/components/portal/auth-forms";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead({
      title: "Nueva contraseña · LexIA Paraguay",
      description:
        "Definición de una nueva contraseña para la cuenta de acceso al ecosistema LexIA Paraguay.",
      path: "/reset-password",
      noindex: true,
    }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  return (
    <>
      <PageHero
        eyebrow="Nueva contraseña"
        title={
          <>
            Definir
            <br />
            <span className="gold-text">la nueva clave.</span>
          </>
        }
        lead="El enlace de restablecimiento llega por correo y tiene vigencia limitada. Si expiró, solicitá uno nuevo desde «Olvidé mi contraseña»."
        trace="LEX · IDENTIDAD / RESTABLECIMIENTO"
      />

      <Section eyebrow="Contraseña" title="Definir la nueva contraseña">
        <div className="auth-shell">
          <div className="auth-intro">
            <ul className="detail-list" style={{ marginTop: 0 }}>
              <li>Mínimo de 8 caracteres</li>
              <li>El enlace se verifica antes de guardar</li>
              <li>Después podés iniciar sesión con la nueva clave</li>
            </ul>
            <p style={{ marginTop: "1.4rem" }}>
              <Trace>Un único proveedor de identidad · Firebase Authentication</Trace>
            </p>
          </div>
          <ResetPasswordForm />
        </div>
      </Section>
    </>
  );
}
