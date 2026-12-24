import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { FirebaseErrorBoundary, FirebaseProvider } from "@/lib/firebase-context";
import { FirebaseAuthProvider } from "@/lib/auth/firebase-auth";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Footer, Header } from "@/components/portal/chrome";
import appCss from "../styles.css?url";

const APP_NAME = "LexIA Paraguay";

// La identidad del portal es negra y dorada: el tema oscuro es el predeterminado
// y el claro sólo se aplica si la persona lo eligió con el conmutador.
const themeBoot = `(function(){try{var t=localStorage.getItem("lexia-theme");if(t!=="light"&&t!=="dark"){t="dark";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${APP_NAME} · Ecosistema LegalTech del Paraguay` },
      {
        name: "description",
        content:
          "LexIA Paraguay — portal institucional del ecosistema LegalTech paraguayo: doce aplicaciones para la operación jurídica y la infraestructura empresarial del derecho.",
      },
      { name: "theme-color", content: "#050505" },
      { name: "author", content: "LexIA Paraguay" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <PreviewHostBridge />
        <FirebaseAuthProvider>
          <FirebaseProvider>
            <FirebaseErrorBoundary>
              <a className="skip-link" href="#contenido">
                Saltar al contenido
              </a>
              <Header />
              <main id="contenido">
                <Outlet />
              </main>
              <Footer />
            </FirebaseErrorBoundary>
          </FirebaseProvider>
        </FirebaseAuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});

export { APP_NAME };
