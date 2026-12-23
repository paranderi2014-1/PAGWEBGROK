import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { displayNameOf, useAuth } from "@/lib/auth/firebase-auth";
import { APPS, appsByGeneration } from "@/lib/portal/apps";
import { BRAND, LEGAL_NOTICE, NAV } from "@/lib/portal/site";

/** Hora oficial de Paraguay (America/Asunción), sin desajustes de hidratación. */
function LegalClock() {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("es-PY", {
        timeZone: "America/Asuncion",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
    setNow(format());
    const timer = window.setInterval(() => setNow(format()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="clock" aria-label="Hora oficial de Paraguay">
      <span className="clock-label">Hora Paraguay</span>
      <span className="clock-value" suppressHydrationWarning>
        {now ?? "--:--:--"}
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, ready, signOutUser } = useAuth();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`strip ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="strip-inner">
        <Link to="/" className="strip-brand" aria-label={`${BRAND.name} — inicio`}>
          <span className="mark" aria-hidden="true">
            LX
          </span>
          <span className="strip-brand-text">
            <strong>LexIA Paraguay</strong>
            <span>Ecosistema LegalTech</span>
          </span>
        </Link>

        <nav className="strip-nav" aria-label="Navegación principal">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="strip-link"
              activeProps={{ className: "strip-link is-active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="strip-actions">
          {ready && user ? (
            <>
              <span className="strip-user" title={user.email ?? undefined}>
                {displayNameOf(user)}
              </span>
              <button type="button" className="strip-access" onClick={() => void signOutUser()}>
                Salir
              </button>
            </>
          ) : (
            <Link to="/login" className="strip-access">
              Acceso
            </Link>
          )}
          <Link to="/demo" className="btn btn-solid btn-sm strip-cta">
            Solicitar demo
          </Link>
          <button
            type="button"
            className="strip-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            <span className={`burger ${open ? "is-x" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`strip-mobile ${open ? "is-open" : ""}`}>
        <nav aria-label="Navegación móvil">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          {ready && user ? (
            <button
              type="button"
              className="strip-mobile-link"
              onClick={() => {
                setOpen(false);
                void signOutUser();
              }}
            >
              Cerrar sesión ({displayNameOf(user)})
            </button>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)}>
              Acceso
            </Link>
          )}
          <Link to="/demo" className="btn btn-solid" onClick={() => setOpen(false)}>
            Solicitar demo
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="mark" aria-hidden="true">
            LX
          </span>
          <h2>LexIA Paraguay</h2>
          <p>{BRAND.claim}. Doce aplicaciones para la operación jurídica y la infraestructura empresarial del derecho.</p>
          <p className="footer-address">{BRAND.city}</p>
          <div className="footer-pulse">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Integridad del portal · 12 pilares publicados</span>
          </div>
          <LegalClock />
        </div>

        <div className="footer-col">
          <h3>Generación I</h3>
          <ul>
            {appsByGeneration(1).map((app) => (
              <li key={app.slug}>
                <Link to="/apps/$slug" params={{ slug: app.slug }}>
                  <span className="footer-num">{String(app.n).padStart(2, "0")}</span>
                  {app.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Generación II</h3>
          <ul>
            {appsByGeneration(2).map((app) => (
              <li key={app.slug}>
                <Link to="/apps/$slug" params={{ slug: app.slug }}>
                  <span className="footer-num">{String(app.n).padStart(2, "0")}</span>
                  {app.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Institución</h3>
          <ul>
            <li>
              <Link to="/plataforma">Plataforma</Link>
            </li>
            <li>
              <Link to="/criterio">Criterio jurídico</Link>
            </li>
            <li>
              <Link to="/marco-legal">Marco legal</Link>
            </li>
            <li>
              <Link to="/planes">Planes y modalidades</Link>
            </li>
            <li>
              <Link to="/auditoria">Auditoría y seguridad</Link>
            </li>
            <li>
              <Link to="/apps">Catálogo completo · {APPS.length} aplicaciones</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contacto</h3>
          <ul>
            <li>
              <Link to="/contacto">Contacto</Link>
            </li>
            <li>
              <Link to="/demo">Solicitar demostración</Link>
            </li>
            <li>
              <Link to="/login">Acceso</Link>
            </li>
            <li>
              <Link to="/register">Crear cuenta</Link>
            </li>
            <li>
              <Link to="/privacidad">Privacidad</Link>
            </li>
            <li>
              <Link to="/terminos">Términos</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {BRAND.name} · {BRAND.legalName}
        </p>
        <p className="footer-legal">{LEGAL_NOTICE}</p>
      </div>
    </footer>
  );
}
