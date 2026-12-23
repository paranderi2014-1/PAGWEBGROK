import { createFileRoute } from "@tanstack/react-router";
import { ForgotPasswordForm } from "@/components/portal/auth-forms";
import { Trace } from "@/components/portal/section";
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
    <section className="auth-page">
      <div className="auth-page-inner">
        <div className="auth-intro">
          <p className="eyebrow">Recuperación</p>
          <h1>
            Recuperar
            <br />
            <span className="serif-accent">el acceso.</span>
          </h1>
          <p>
            Enviamos un enlace de restablecimiento al correo registrado. Por seguridad, la respuesta
            no confirma si una dirección existe o no.
          </p>
          <Trace>LEX · IDENTIDAD / RECUPERACIÓN</Trace>
        </div>
        <ForgotPasswordForm />
      </div>
    </section>
  );
}
