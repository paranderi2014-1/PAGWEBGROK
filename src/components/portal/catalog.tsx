import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  APPS,
  GENERATION_LABEL,
  STATUS_LABEL,
  type AppEntry,
  type AppStatus,
} from "@/lib/portal/apps";

type GenerationFilter = "todas" | 1 | 2;
type StatusFilter = "todos" | AppStatus;

const STATUSES: AppStatus[] = ["disponible", "demostracion", "en-desarrollo", "proximamente"];

function AppCard({ app }: { app: AppEntry }) {
  return (
    <article className="app-card" style={{ ["--accent" as string]: app.accent, ["--accent-ink" as string]: app.ink }}>
      <div className="app-card-top">
        <span className="app-card-num">{String(app.n).padStart(2, "0")}</span>
        <span className="app-card-glyph" aria-hidden="true">
          {app.glyph}
        </span>
      </div>
      <h3>{app.name}</h3>
      <p className="app-card-role">{app.role}</p>
      <p className="app-card-tagline">{app.tagline}</p>
      <div className="app-card-foot">
        <span className={`status status-${app.status}`}>{STATUS_LABEL[app.status]}</span>
        <Link to="/apps/$slug" params={{ slug: app.slug }} className="app-card-link">
          Ver ficha <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

/** Catálogo público con las doce aplicaciones agrupadas por generación. */
export function Catalog() {
  const [generation, setGeneration] = useState<GenerationFilter>("todas");
  const [status, setStatus] = useState<StatusFilter>("todos");

  const filtered = useMemo(
    () =>
      APPS.filter((app) => {
        const generationOk = generation === "todas" || app.generation === generation;
        const statusOk = status === "todos" || app.status === status;
        return generationOk && statusOk;
      }),
    [generation, status],
  );

  const groups: { generation: 1 | 2; apps: AppEntry[] }[] = [1, 2]
    .map((value) => ({
      generation: value as 1 | 2,
      apps: filtered.filter((app) => app.generation === value),
    }))
    .filter((group) => group.apps.length > 0);

  return (
    <div className="catalog">
      <div className="catalog-controls">
        <div className="filter-group" role="group" aria-label="Filtrar por generación">
          <span className="filter-label">Generación</span>
          {(["todas", 1, 2] as GenerationFilter[]).map((value) => (
            <button
              key={String(value)}
              type="button"
              className={`chip ${generation === value ? "is-active" : ""}`}
              aria-pressed={generation === value}
              onClick={() => setGeneration(value)}
            >
              {value === "todas" ? "Todas" : value === 1 ? "Generación I" : "Generación II"}
            </button>
          ))}
        </div>

        <div className="filter-group" role="group" aria-label="Filtrar por estado">
          <span className="filter-label">Estado</span>
          <button
            type="button"
            className={`chip ${status === "todos" ? "is-active" : ""}`}
            aria-pressed={status === "todos"}
            onClick={() => setStatus("todos")}
          >
            Todos
          </button>
          {STATUSES.map((value) => (
            <button
              key={value}
              type="button"
              className={`chip ${status === value ? "is-active" : ""}`}
              aria-pressed={status === value}
              onClick={() => setStatus(value)}
            >
              {STATUS_LABEL[value]}
            </button>
          ))}
        </div>
      </div>

      <p className="catalog-count" aria-live="polite">
        {filtered.length} de {APPS.length} aplicaciones
      </p>

      {groups.length === 0 ? (
        <div className="catalog-empty">
          <p>No hay aplicaciones con esa combinación de filtros.</p>
          <button
            type="button"
            className="btn btn-line btn-sm"
            onClick={() => {
              setGeneration("todas");
              setStatus("todos");
            }}
          >
            Quitar filtros
          </button>
        </div>
      ) : (
        groups.map((group) => (
          <section key={group.generation} className="catalog-group" aria-labelledby={`gen-${group.generation}`}>
            <div className="catalog-group-head">
              <h2 id={`gen-${group.generation}`}>{GENERATION_LABEL[group.generation]}</h2>
              <span className="trace">{group.apps.length} aplicaciones</span>
            </div>
            <div className="app-grid">
              {group.apps.map((app) => (
                <AppCard key={app.slug} app={app} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
