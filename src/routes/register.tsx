import { createFileRoute } from "@tanstack/react-router";
import { SignUpForm } from "@/components/portal/auth-forms";
import { PageHero, Section, Trace } from "@/components/portal/section";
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
    <>
      <PageHero
        eyebrow="Crear cuenta"
        title={
          <>
            Abrir una cuenta
            <br />
            <span className="gold-text">en el ecosistema.</span>
          </>
        }
        lead="La cuenta habilita el acceso a las áreas privadas de los productos contratados. No es necesaria para consultar el portal."
        trace="LEX · IDENTIDAD / ALTA"
      />

      <Section eyebrow="Cuenta" title="Alta de cuenta">
        <div className="auth-shell">
          <div className="auth-intro">
            <ul className="detail-list" style={{ marginTop: 0 }}>
              <li>Contraseña de al menos 8 caracteres</li>
              <li>Consentimiento de términos y privacidad</li>
              <li>Sin cobros ni contratación automática</li>
            </ul>
            <p style={{ marginTop: "1.4rem" }}>
              <Trace>Un único proveedor de identidad · Firebase Authentication</Trace>
            </p>
          </div>
          <SignUpForm />
        </div>
      </Section>
    </>
  );
}
