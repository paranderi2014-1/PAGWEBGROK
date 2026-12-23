import { Link } from "@tanstack/react-router";

/** 404 institucional: nunca la pantalla por defecto de la plantilla. */
export function NotFound() {
  return (
    <section className="notfound">
      <div className="notfound-inner">
        <p className="eyebrow">Error 404 · documento no hallado</p>
        <h1>Esta página no forma parte del archivo.</h1>
        <p className="notfound-lead">
          La dirección solicitada no existe en el portal. Podés volver a la portada, abrir el
          catálogo de las doce aplicaciones o escribirnos si el enlace debería funcionar.
        </p>
        <div className="notfound-actions">
          <Link to="/" className="btn btn-solid">
            Volver a la portada
          </Link>
          <Link to="/apps" className="btn btn-line">
            Ver las doce aplicaciones
          </Link>
          <Link to="/contacto" className="btn btn-line">
            Contacto
          </Link>
        </div>
        <span className="trace">LEX · 404 · RUTA NO REGISTRADA</span>
      </div>
    </section>
  );
}
