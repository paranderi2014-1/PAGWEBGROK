import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Moon, Scale, Sun, X } from "lucide-react";
import { displayNameOf, useAuth } from "@/lib/auth/firebase-auth";
import { APPS, appsByGeneration } from "@/lib/portal/apps";
import { BRAND, LEGAL_NOTICE } from "@/lib/portal/site";

/** Navegación principal del portal (encabezado original, negro y dorado). */
const LINKS = [
  { to: "/plataforma", label: "Plataforma" },
  { to: "/apps", label: "Aplicaciones" },
  { to: "/criterio", label: "Criterio" },
  { to: "/marco-legal", label: "Marco legal" },
  { to: "/planes", label: "Planes" },
] as const;

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("lexia-theme", next);
  } catch {
    /* ignore */
  }
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, ready, signOutUser } = useAuth();
  const isHome = useRouterState({ select: (state) => state.location.pathname === "/" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shortName = displayNameOf(user);

  // La portada de referencia incluye su propia navegación interactiva.
  if (isHome) return null;

  return (
    <header className={scrolled ? "nav-bar nav-scrolled" : "nav-bar"}>
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label={`${BRAND.name} — inicio`}>
          <span className="brand-mark" aria-hidden="true">
            <Scale size={18} strokeWidth={1.6} />
          </span>
          <span>
            <span className="brand-name">LEXIA PY</span>
            <span className="brand-kicker">Inteligencia jurídica</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Secciones">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button type="button" className="icon-btn" aria-label="Cambiar tema" onClick={toggleTheme}>
            <Sun className="icon-sun" size={18} />
            <Moon className="icon-moon" size={18} />
          </button>
          {ready &&
            (user ? (
              <button
                type="button"
                className="btn btn-ghost only-desk"
                onClick={() => void signOutUser()}
                title={user.email ?? undefined}
              >
                <LogOut size={15} />
                {shortName}
              </button>
            ) : (
              <Link to="/login" className="btn btn-ghost only-desk">
                <LogIn size={15} />
                Acceder
              </Link>
            ))}
          <Link to="/demo" className="btn btn-gold only-desk">
            Solicitar demo
          </Link>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className={open ? "mobile-panel open" : "mobile-panel"}>
        {LINKS.map((link) => (
          <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
        <Link to="/contacto" onClick={() => setOpen(false)}>
          Contacto
        </Link>
        {ready &&
          (user ? (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setOpen(false);
                void signOutUser();
              }}
            >
              <LogOut size={15} />
              Cerrar sesión ({shortName})
            </button>
          ) : (
            <Link to="/login" className="btn btn-ghost" onClick={() => setOpen(false)}>
              <LogIn size={15} />
              Acceder
            </Link>
          ))}
        <Link to="/demo" className="btn btn-gold" onClick={() => setOpen(false)}>
          Solicitar demo
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              <Scale size={18} strokeWidth={1.6} />
            </span>
            <strong>LexIA Paraguay</strong>
            <p>{BRAND.claim}. Doce aplicaciones para la operación jurídica y la infraestructura empresarial del derecho.</p>
            <p>{BRAND.city}</p>
          </div>

          <div>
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

          <div>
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

          <div>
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

          <div>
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
      </div>
    </footer>
  );
}
