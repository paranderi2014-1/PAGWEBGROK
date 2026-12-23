import { createFileRoute } from "@tanstack/react-router";
import { SignUpForm } from "@/components/portal/auth-forms";
import { Trace } from "@/components/portal/section";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/register")({
  head: () =>
    pageHead({
      title: "Crear cuenta · LexIA Paraguay",
      description:
        "Creación de cuenta en el ecosistema LexIA Paraguay con correo electrónico. Requiere aceptar los términos y la política de privacidad.",
      path: "/register",
      noindex: true,
    }),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <section className="auth-page">
      <div className="auth-page-inner">
        <div className="auth-intro">
          <p className="eyebrow">Crear cuenta</p>
          <h1>
            Abrir una cuenta
            <br />
            <span className="serif-accent">en el ecosistema.</span>
          </h1>
          <p>
            La cuenta habilita el acceso a las áreas privadas de los productos contratados. No es
            necesaria para consultar el portal.
          </p>
          <ul className="detail-list">
            <li>Contraseña de al menos 8 caracteres</li>
            <li>Consentimiento de términos y privacidad</li>
            <li>Sin cobros ni contratación automática</li>
          </ul>
          <Trace>LEX · IDENTIDAD / ALTA</Trace>
        </div>
        <SignUpForm />
      </div>
    </section>
  );
}
