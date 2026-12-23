import { Link } from "@tanstack/react-router";

/** 404 institucional: nunca la pantalla por defecto de la plantilla. */
export function NotFound() {
  return (
    <section className="notfound">
      <div className="wrap">
        <p className="eyebrow">Error 404 · documento no hallado</p>
        <h1>Esta página no forma parte del archivo.</h1>
        <p className="notfound-lead">
          La dirección solicitada no existe en el portal. Podés volver a la portada, abrir el
          catálogo de las doce aplicaciones o escribirnos si el enlace debería funcionar.
        </p>
        <div className="notfound-actions">
          <Link to="/" className="btn btn-gold">
            Volver a la portada
          </Link>
          <Link to="/apps" className="btn btn-ghost">
            Ver las doce aplicaciones
          </Link>
          <Link to="/contacto" className="btn btn-ghost">
            Contacto
          </Link>
        </div>
        <p style={{ marginTop: "1.8rem" }}>
          <span className="trace">LEX · 404 · RUTA NO REGISTRADA</span>
        </p>
      </div>
    </section>
  );
}
