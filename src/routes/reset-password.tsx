import { createFileRoute } from "@tanstack/react-router";
import { ResetPasswordForm } from "@/components/portal/auth-forms";
import { Trace } from "@/components/portal/section";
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
    <section className="auth-page">
      <div className="auth-page-inner">
        <div className="auth-intro">
          <p className="eyebrow">Nueva contraseña</p>
          <h1>
            Definir
            <br />
            <span className="serif-accent">la nueva clave.</span>
          </h1>
          <p>
            El enlace de restablecimiento llega por correo y tiene vigencia limitada. Si expiró,
            solicitá uno nuevo desde «Olvidé mi contraseña».
          </p>
          <Trace>LEX · IDENTIDAD / RESTABLECIMIENTO</Trace>
        </div>
        <ResetPasswordForm />
      </div>
    </section>
  );
}
