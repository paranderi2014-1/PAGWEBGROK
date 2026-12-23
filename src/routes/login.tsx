import { createFileRoute } from "@tanstack/react-router";
import { SignInForm } from "@/components/portal/auth-forms";
import { Trace } from "@/components/portal/section";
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
    <section className="auth-page">
      <div className="auth-page-inner">
        <div className="auth-intro">
          <p className="eyebrow">Acceso</p>
          <h1>
            Entrar al
            <br />
            <span className="serif-accent">ecosistema.</span>
          </h1>
          <p>
            El acceso es una acción secundaria. La portada, el catálogo, las doce fichas y las
            páginas institucionales se consultan sin iniciar sesión.
          </p>
          <ul className="detail-list">
            <li>Correo electrónico y contraseña</li>
            <li>Acceso con Google</li>
            <li>Sesión persistente entre visitas</li>
          </ul>
          <Trace>LEX · IDENTIDAD / FIREBASE</Trace>
        </div>
        <SignInForm />
      </div>
    </section>
  );
}
