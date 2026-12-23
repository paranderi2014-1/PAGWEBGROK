import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Scale, Sun, X } from "lucide-react";

const LINKS = [
  { to: "/ecosistema", label: "Ecosistema" },
  { to: "/aplicaciones", label: "Aplicaciones" },
  { to: "/soluciones", label: "Soluciones" },
  { to: "/inteligencia-juridica", label: "Inteligencia jurídica" },
  { to: "/planes", label: "Planes" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
] as const;

function toggleTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("lexia-theme", next);
  } catch {
    /* almacenamiento no disponible */
  }
}

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="lxs-nav" data-scrolled={scrolled}>
      <div className="lxs-nav-inner">
        <Link to="/" className="lxs-brand" aria-label="LexIA Paraguay — Inicio">
          <span className="lxs-brand-mark" aria-hidden="true">
            <Scale size={20} strokeWidth={1.6} />
          </span>
          <span className="lxs-brand-text">
            <strong>LEXIA PY</strong>
            <span>LXS · Legal Experience System</span>
          </span>
        </Link>

        <nav className="lxs-nav-links" aria-label="Navegación principal">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-active={isActive(pathname, link.to)}
              aria-current={isActive(pathname, link.to) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="lxs-nav-actions">
          <button
            type="button"
            className="lxs-theme-btn"
            aria-label="Cambiar entre tema claro y oscuro"
            title="Modo claro / oscuro"
            onClick={toggleTheme}
          >
            <Sun className="icon-sun" aria-hidden="true" />
            <Moon className="icon-moon" aria-hidden="true" />
          </button>
          <Link to="/acceder" className="lxs-btn lxs-btn-ghost lxs-btn-sm">
            Acceder
          </Link>
          <Link to="/solicitar-demostracion" className="lxs-btn lxs-btn-gold lxs-btn-sm">
            Solicitar demo
          </Link>
          <button
            type="button"
            className="lxs-theme-btn lxs-menu-btn"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="lxs-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        className="lxs-mobile-panel"
        id="lxs-mobile-menu"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="lxs-mobile-panel-inner">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-active={isActive(pathname, link.to)}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/acceder"
            className="lxs-btn lxs-btn-ghost lxs-btn-sm"
            onClick={() => setOpen(false)}
          >
            Acceder
          </Link>
          <Link
            to="/solicitar-demostracion"
            className="lxs-btn lxs-btn-gold lxs-btn-sm"
            onClick={() => setOpen(false)}
          >
            Solicitar demostración
          </Link>
        </div>
      </div>
    </header>
  );
}
