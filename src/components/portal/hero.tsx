import { Link } from "@tanstack/react-router";

/**
 * Portada de referencia de LEX IA Paraguay.
 * Conserva la proporción original 4:3 (1536 × 1152).
 * Los enlaces transparentes se superponen a los controles de la imagen.
 */
const COVER_IMAGE =
  "https://media.base44.com/images/public/6b2b3a837ef6fe4520d634e7/9f1705e9dc6df185602b4d02bcea269f_lexia-portada.webp";

const hotspots = [
  { label: "Inicio", to: "/", left: "29.2%", top: "17.5%", width: "4.2%", height: "5.8%" },
  { label: "Soluciones", to: "/apps", left: "32.8%", top: "17.5%", width: "5.2%", height: "5.8%" },
  { label: "Legislación", to: "/marco-legal", left: "38.2%", top: "17.5%", width: "5.2%", height: "5.8%" },
  { label: "Jurisprudencia", to: "/criterio", left: "43.3%", top: "17.5%", width: "6.3%", height: "5.8%" },
  { label: "Nosotros", to: "/plataforma", left: "49.4%", top: "17.5%", width: "5.1%", height: "5.8%" },
  { label: "Contacto", to: "/contacto", left: "66.8%", top: "17.5%", width: "7.2%", height: "5.8%" },
  { label: "Explorar soluciones", to: "/apps", left: "8.8%", top: "65.8%", width: "13.2%", height: "5.7%" },
  { label: "Conocer LexIA Paraguay", to: "/plataforma", left: "68.5%", top: "65.5%", width: "14.1%", height: "5.8%" },
] as const;

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "Telegram", href: "https://telegram.org/" },
  { label: "X", href: "https://x.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
] as const;

export function Hero() {
  return (
    <section id="top" className="reference-cover" aria-label="Portada oficial de LexIA Paraguay">
      <img
        className="reference-cover-image"
        src={COVER_IMAGE}
        alt="LexIA Paraguay: El futuro del Derecho comienza aquí. Ecosistema jurídico digital de la República del Paraguay."
        width="1536"
        height="1152"
        fetchPriority="high"
        decoding="async"
      />
      <nav className="reference-hotspots" aria-label="Navegación principal de la portada">
        {hotspots.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="reference-hotspot"
            style={{
              left: item.left,
              top: item.top,
              width: item.width,
              height: item.height,
            }}
            aria-label={item.label}
            title={item.label}
          />
        ))}
        {socials.map((item, index) => (
          <a
            key={item.label}
            className="reference-hotspot"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              left: `${75.0 + index * 1.48}%`,
              top: "17.7%",
              width: "1.55%",
              height: "4.4%",
            }}
            aria-label={item.label}
            title={item.label}
          />
        ))}
      </nav>
    </section>
  );
}
