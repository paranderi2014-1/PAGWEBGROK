import { useRef, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

/**
 * Hero original del repositorio (fotografía arquitectónica en video, degradado
 * dorado y paralaje suave) con el contenido del ecosistema de doce aplicaciones.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  function onMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--px", x.toFixed(4));
    el.style.setProperty("--py", y.toFixed(4));
    el.style.setProperty("--sx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--sy", `${((y + 0.5) * 100).toFixed(1)}%`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
    el.style.setProperty("--sx", "50%");
    el.style.setProperty("--sy", "36%");
  }

  return (
    <section id="top" className="hero" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-spot" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-copy">
        <div className="kicker">
          <i />
          Tecnología jurídica premium · Paraguay
        </div>
        <h1>
          <span className="hero-line">El ecosistema</span>
          <span className="film-gradient">LegalTech</span>
          <span className="hero-place">del Paraguay</span>
        </h1>
        <p className="hero-lead">
          Doce aplicaciones para la operación jurídica y la infraestructura empresarial del derecho.
          Investigación con fuentes citadas, expedientes, contratos y compliance, con criterio humano
          al final de cada resultado.
        </p>
        <div className="hero-actions">
          <Link to="/apps" className="btn btn-gold">
            Explorar las doce aplicaciones
            <ArrowUpRight size={18} />
          </Link>
          <Link to="/demo" className="btn btn-ghost">
            Solicitar demostración
          </Link>
        </div>
      </div>

      <div className="spatial">
        <Link to="/apps" className="visor visor-a">
          <span>Catálogo</span>
          <strong>12 aplicaciones</strong>
          <p>Dos generaciones: operación jurídica diaria e infraestructura empresarial del derecho.</p>
        </Link>
        <Link to="/plataforma" className="visor visor-b">
          <span>Identidad</span>
          <strong>Un solo proveedor</strong>
          <p>Acceso con Firebase. La navegación por el portal no requiere iniciar sesión.</p>
        </Link>
        <Link to="/criterio" className="visor visor-c">
          <span>Criterio</span>
          <strong>Revisión humana</strong>
          <p>Cada resultado es orientativo y se contrasta en la fuente oficial. Nada es un dictamen.</p>
        </Link>
      </div>
    </section>
  );
}
