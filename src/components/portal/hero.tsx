import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { APPS } from "@/lib/portal/apps";
import { Trace } from "./section";

/**
 * "The Sentinel Entry": entrada a sangre con la declaración de misión a la
 * izquierda y el medidor de integridad técnica a la derecha.
 *
 * El paralaje mueve la textura de pergamino más despacio que el texto. Se
 * desactiva con `prefers-reduced-motion`.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const paint = () => {
      frame = 0;
      node.style.setProperty("--parallax", `${Math.min(window.scrollY, 900) * 0.08}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="entrada" className="hero" ref={ref}>
      <div className="hero-plate" aria-hidden="true" />
      <div className="hero-lines" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            Ecosistema LegalTech · Paraguay · {new Date().getFullYear()}
          </p>
          <h1 className="hero-title">
            <span>El ecosistema</span>
            <span className="hero-title-accent">LegalTech</span>
            <span>del Paraguay</span>
          </h1>
          <p className="hero-lead">
            Doce aplicaciones para la operación jurídica y la infraestructura empresarial del
            derecho. Investigación con fuentes citadas, expedientes, contratos y compliance, con
            criterio humano al final de cada resultado.
          </p>
          <div className="hero-actions">
            <Link to="/apps" className="btn btn-solid">
              Explorar las doce aplicaciones
            </Link>
            <Link to="/demo" className="btn btn-line">
              Solicitar demostración
            </Link>
          </div>
          <p className="hero-note">
            Portal público. La navegación no requiere registro; el acceso es una acción secundaria.
          </p>
        </div>

        <aside className="hero-aside" aria-label="Integridad técnica del portal">
          <IntegrityGauge />
          <div className="hero-aside-foot">
            <Trace>Auditoría 2026 · causa raíz resuelta</Trace>
            <Trace>Sin enlaces simulados</Trace>
          </div>
        </aside>
      </div>

      <div className="hero-strip">
        <span>{APPS.length} aplicaciones publicadas</span>
        <span>Generación I · 01–06</span>
        <span>Generación II · 07–12</span>
        <span>Fuentes oficiales citadas</span>
      </div>
    </section>
  );
}

/** Medidor de integridad: los doce pilares y los tres hechos auditados. */
export function IntegrityGauge() {
  const total = APPS.length;
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const ratio = 1;

  const facts = [
    { label: "Pilares publicados", value: `${total}/${total}` },
    { label: "Proveedores de identidad", value: "1" },
    { label: "Botones decorativos", value: "0" },
  ];

  return (
    <div className="gauge">
      <div className="gauge-ring">
        <svg viewBox="0 0 200 200" role="img" aria-label={`${total} de ${total} pilares publicados`}>
          <circle className="gauge-track" cx="100" cy="100" r={radius} />
          <circle
            className="gauge-value"
            cx="100"
            cy="100"
            r={radius}
            strokeDasharray={`${circumference * ratio} ${circumference}`}
          />
        </svg>
        <div className="gauge-center">
          <strong>{total}</strong>
          <span>pilares</span>
        </div>
      </div>
      <p className="gauge-caption">Integridad técnica del portal</p>
      <ul className="gauge-facts">
        {facts.map((fact) => (
          <li key={fact.label}>
            <span>{fact.label}</span>
            <strong>{fact.value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
