import { Link } from "@tanstack/react-router";
import { Scale } from "lucide-react";

const COLUMNS = [
  {
    title: "Ecosistema",
    links: [
      { to: "/ecosistema", label: "Arquitectura LXS" },
      { to: "/aplicaciones", label: "Doce aplicaciones" },
      { to: "/soluciones", label: "Soluciones" },
      { to: "/inteligencia-juridica", label: "Inteligencia jurídica" },
    ],
  },
  {
    title: "Comercial",
    links: [
      { to: "/planes", label: "Planes y prueba" },
      { to: "/solicitar-demostracion", label: "Solicitar demostración" },
      { to: "/contacto", label: "Contacto" },
      { to: "/acceder", label: "Acceder" },
    ],
  },
  {
    title: "Institucional",
    links: [
      { to: "/nosotros", label: "Nosotros" },
      { to: "/legal", label: "Marco legal" },
      { to: "/contacto", label: "Asunción, Paraguay" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="lxs-footer">
      <div className="lxs-footer-grid">
        <div className="lxs-footer-brand">
          <Link to="/" className="lxs-brand" aria-label="LexIA Paraguay — Inicio">
            <span className="lxs-brand-mark" aria-hidden="true">
              <Scale size={20} strokeWidth={1.6} />
            </span>
            <span className="lxs-brand-text">
              <strong>LEXIA PY</strong>
              <span>LXS · Legal Experience System</span>
            </span>
          </Link>
          <p>
            Ecosistema LegalTech premium para el ejercicio profesional en la República del Paraguay.
            Doce aplicaciones especializadas, una identidad central y una infraestructura compartida.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={`${column.title}-${link.label}`}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="lxs-footer-bottom">
        <p>
          © 2026 LexIA Paraguay · LXS — Legal Experience System · Asunción, República del Paraguay
        </p>
        <nav aria-label="Enlaces legales">
          <Link to="/legal">Marco legal</Link>
          <Link to="/legal">Privacidad</Link>
          <Link to="/legal">Aviso de IA</Link>
        </nav>
      </div>
    </footer>
  );
}
