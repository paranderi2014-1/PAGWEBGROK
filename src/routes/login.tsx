import { createFileRoute } from "@tanstack/react-router";
import { SignInForm } from "@/components/portal/auth-forms";
import { PageHero, Section, Trace } from "@/components/portal/section";
import { pageHead } from "@/lib/portal/seo";

export const Route = createFileRoute("/login")({
  head: () =>
    pageHead({
      title: "Acceso · LexIA Paraguay",
      description:
        "Acceso a las áreas privadas del ecosistema LexIA Paraguay con correo electrónico o Google.",
      path: "/login",
      noindex: true,
    }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Acceso"
        title={
          <>
            Entrar al
            <br />
            <span className="gold-text">ecosistema.</span>
          </>
        }
        lead="El acceso es una acción secundaria: la portada, el catálogo, las doce fichas y las páginas institucionales se consultan sin iniciar sesión."
        trace="LEX · IDENTIDAD / FIREBASE"
      />

      <Section eyebrow="Cuenta" title="Iniciar sesión">
        <div className="auth-shell">
          <div className="auth-intro">
            <ul className="detail-list" style={{ marginTop: 0 }}>
              <li>Correo electrónico y contraseña</li>
              <li>Acceso con Google</li>
              <li>Sesión persistente entre visitas</li>
            </ul>
            <p style={{ marginTop: "1.4rem" }}>
              <Trace>Un único proveedor de identidad · Firebase Authentication</Trace>
            </p>
          </div>
          <SignInForm />
        </div>
      </Section>
    </>
  );
}
