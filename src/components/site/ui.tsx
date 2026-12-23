import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { LxsApp, LxsStatus } from "@/lib/lxs-apps";

export function PageHero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="lxs-page-hero">
      <span className="lxs-kicker">{kicker}</span>
      <h1>{title}</h1>
      <p>{lead}</p>
      {children ? <div className="lxs-page-actions">{children}</div> : null}
    </section>
  );
}

export function SectionHead({
  kicker,
  title,
  subtitle,
}: {
  kicker?: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <>
      {kicker ? <span className="lxs-kicker">{kicker}</span> : null}
      <h2 className="lxs-title">{title}</h2>
      {subtitle ? <p className="lxs-subtitle">{subtitle}</p> : null}
    </>
  );
}

export function StatusBadge({ status }: { status: LxsStatus }) {
  return (
    <span className="lxs-status" data-status={status}>
      {status}
    </span>
  );
}

export function AppCard({ app }: { app: LxsApp }) {
  return (
    <article className={`lxs-app-card lxs-tone-${app.tone}`}>
      <div className="lxs-app-head">
        <div>
          <span className="lxs-app-num">Aplicación {app.number}</span>
          <h3>{app.name}</h3>
        </div>
        <StatusBadge status={app.status} />
      </div>
      <span className="lxs-app-cat">{app.category}</span>
      <p>{app.description}</p>
      <div className="lxs-app-features">
        {app.features.slice(0, 3).map((feature) => (
          <span key={feature}>{feature}</span>
        ))}
      </div>
      <div className="lxs-app-foot">
        <Link to="/aplicaciones/$slug" params={{ slug: app.slug }} className="lxs-app-link">
          Conocer más
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <span className="lxs-app-num">Gen. {app.generation}</span>
      </div>
    </article>
  );
}

export function CtaBand({
  title,
  text,
  primaryLabel = "Solicitar demostración",
  primaryTo = "/solicitar-demostracion",
}: {
  title: string;
  text: string;
  primaryLabel?: string;
  primaryTo?: string;
}) {
  return (
    <section className="lxs-cta">
      <div className="lxs-cta-box reveal">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to={primaryTo} className="lxs-btn lxs-btn-gold">
          {primaryLabel}
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function Counter({
  target,
  suffix = "",
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setValue(target);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          const start = performance.now();
          const duration = 1600;
          const update = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.floor(eased * target));
            if (progress < 1) frame = requestAnimationFrame(update);
            else setValue(target);
          };
          frame = requestAnimationFrame(update);
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div className="lxs-stat" ref={ref}>
      <h2>
        {value.toLocaleString("es-PY")}
        {suffix}
      </h2>
      <p>{label}</p>
    </div>
  );
}
