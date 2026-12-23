import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { FirebaseErrorBoundary } from "@/lib/firebase-context";
import { FirebaseAuthProvider } from "@/lib/auth/firebase-auth";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Footer, Header } from "@/components/portal/chrome";
import { CursorJustice } from "@/components/portal/effects";
import appCss from "../styles.css?url";

const APP_NAME = "LexIA Paraguay";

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
      { name: "theme-color", content: "#F9F8F6" },
      { name: "color-scheme", content: "light" },
      { name: "author", content: "LexIA Paraguay" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="es" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <FirebaseAuthProvider>
          <FirebaseErrorBoundary>
            <a className="skip-link" href="#contenido">
              Saltar al contenido
            </a>
            <Header />
            <main id="contenido">
              <Outlet />
            </main>
            <Footer />
            <CursorJustice />
          </FirebaseErrorBoundary>
        </FirebaseAuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});

export { APP_NAME };
