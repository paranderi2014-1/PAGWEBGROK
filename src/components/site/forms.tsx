import { useState, type FormEvent } from "react";
import { LXS_APPS } from "@/lib/lxs-apps";

type SubmitState =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "ok"; reference: number; email: string }
  | { state: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function sendRequest(payload: Record<string, unknown>) {
  const response = await fetch("/api/portal-request", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await response.json().catch(() => null)) as
    | { ok?: boolean; id?: number; error?: string }
    | null;
  if (!response.ok || !data?.ok || typeof data.id !== "number") {
    throw new Error(data?.error ?? "No pudimos registrar la solicitud. Intente nuevamente.");
  }
  return data.id;
}

const CONTACT_TYPES = [
  "Información general",
  "Demostración",
  "Planes y contratación",
  "Soporte técnico",
  "Alianzas institucionales",
  "Otro",
];

const TEAM_SIZES = ["1 profesional", "2 a 5", "6 a 20", "21 a 50", "Más de 50"];

const NEEDS = [
  "Investigación jurídica",
  "Gestión de expedientes",
  "Contratos",
  "Compliance y riesgos",
  "Litigios y evidencias",
  "Gestión notarial y registral",
  "Automatización de flujos",
  "Experiencia de cliente",
  "Identidad y accesos",
  "Otra necesidad",
];

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <span className="lxs-field-error">{message}</span>;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submit, setSubmit] = useState<SubmitState>({ state: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const mensaje = String(data.get("mensaje") ?? "").trim();
    const honeypot = String(data.get("sitio_web") ?? "");

    const nextErrors: Record<string, string> = {};
    if (nombre.length < 2) nextErrors.nombre = "Ingrese su nombre completo.";
    if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Ingrese un correo electrónico válido.";
    if (mensaje.length < 10) nextErrors.mensaje = "Contanos brevemente tu consulta (mínimo 10 caracteres).";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (honeypot) return;

    setSubmit({ state: "sending" });
    try {
      const id = await sendRequest({
        kind: "contacto",
        nombre,
        email,
        organizacion: String(data.get("organizacion") ?? "").trim(),
        telefono: String(data.get("telefono") ?? "").trim(),
        aplicacion: String(data.get("aplicacion") ?? "").trim(),
        tipoConsulta: String(data.get("tipoConsulta") ?? "").trim(),
        mensaje,
      });
      setSubmit({ state: "ok", reference: id, email });
      form.reset();
    } catch (error) {
      setSubmit({
        state: "error",
        message: error instanceof Error ? error.message : "No pudimos registrar la consulta.",
      });
    }
  }

  return (
    <form className="lxs-form" onSubmit={onSubmit} noValidate>
      <div className="lxs-form-grid">
        <div className="lxs-field">
          <label htmlFor="contacto-nombre">Nombre y apellido *</label>
          <input id="contacto-nombre" name="nombre" autoComplete="name" required />
          <FieldError message={errors.nombre} />
        </div>
        <div className="lxs-field">
          <label htmlFor="contacto-email">Correo electrónico *</label>
          <input id="contacto-email" name="email" type="email" autoComplete="email" required />
          <FieldError message={errors.email} />
        </div>
        <div className="lxs-field">
          <label htmlFor="contacto-organizacion">Organización o estudio jurídico</label>
          <input id="contacto-organizacion" name="organizacion" autoComplete="organization" />
        </div>
        <div className="lxs-field">
          <label htmlFor="contacto-telefono">Teléfono</label>
          <input id="contacto-telefono" name="telefono" type="tel" autoComplete="tel" />
        </div>
        <div className="lxs-field">
          <label htmlFor="contacto-aplicacion">Aplicación de interés</label>
          <select id="contacto-aplicacion" name="aplicacion" defaultValue="">
            <option value="">Todas / no estoy seguro</option>
            {LXS_APPS.map((app) => (
              <option key={app.slug} value={app.name}>
                {app.number} · {app.name}
              </option>
            ))}
          </select>
        </div>
        <div className="lxs-field">
          <label htmlFor="contacto-tipo">Tipo de consulta</label>
          <select id="contacto-tipo" name="tipoConsulta" defaultValue={CONTACT_TYPES[0]}>
            {CONTACT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="lxs-field lxs-field-full">
          <label htmlFor="contacto-mensaje">Mensaje *</label>
          <textarea id="contacto-mensaje" name="mensaje" required />
          <FieldError message={errors.mensaje} />
        </div>
      </div>

      <input
        type="text"
        name="sitio_web"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
      />

      <div className="lxs-form-actions">
        <button type="submit" className="lxs-btn lxs-btn-gold" disabled={submit.state === "sending"}>
          {submit.state === "sending" ? "Enviando…" : "Enviar consulta"}
        </button>
        <span className="lxs-app-num">Los campos con * son obligatorios.</span>
      </div>

      {submit.state === "ok" ? (
        <div className="lxs-form-status" data-state="ok" role="status">
          <strong>Consulta registrada.</strong> Referencia #{submit.reference}. Responderemos a{" "}
          {submit.email} a la brevedad posible.
        </div>
      ) : null}
      {submit.state === "error" ? (
        <div className="lxs-form-status" data-state="error" role="alert">
          {submit.message}
        </div>
      ) : null}
    </form>
  );
}

export function DemoForm({ defaultApplications = [] }: { defaultApplications?: string[] }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submit, setSubmit] = useState<SubmitState>({ state: "idle" });
  const [selected, setSelected] = useState<string[]>(defaultApplications);

  function toggleApplication(name: string) {
    setSelected((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const organizacion = String(data.get("organizacion") ?? "").trim();
    const necesidad = String(data.get("necesidad") ?? "").trim();
    const honeypot = String(data.get("sitio_web") ?? "");

    const nextErrors: Record<string, string> = {};
    if (nombre.length < 2) nextErrors.nombre = "Ingrese su nombre completo.";
    if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Ingrese un correo electrónico válido.";
    if (organizacion.length < 2) nextErrors.organizacion = "Indique su organización o estudio.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (honeypot) return;

    setSubmit({ state: "sending" });
    try {
      const id = await sendRequest({
        kind: "demostracion",
        nombre,
        email,
        organizacion,
        cargo: String(data.get("cargo") ?? "").trim(),
        aplicaciones: selected,
        usuarios: String(data.get("usuarios") ?? "").trim(),
        necesidad,
        mensaje: String(data.get("mensaje") ?? "").trim(),
      });
      setSubmit({ state: "ok", reference: id, email });
      form.reset();
      setSelected([]);
    } catch (error) {
      setSubmit({
        state: "error",
        message: error instanceof Error ? error.message : "No pudimos registrar la solicitud.",
      });
    }
  }

  return (
    <form className="lxs-form" onSubmit={onSubmit} noValidate>
      <div className="lxs-form-grid">
        <div className="lxs-field">
          <label htmlFor="demo-nombre">Nombre y apellido *</label>
          <input id="demo-nombre" name="nombre" autoComplete="name" required />
          <FieldError message={errors.nombre} />
        </div>
        <div className="lxs-field">
          <label htmlFor="demo-email">Correo electrónico *</label>
          <input id="demo-email" name="email" type="email" autoComplete="email" required />
          <FieldError message={errors.email} />
        </div>
        <div className="lxs-field">
          <label htmlFor="demo-organizacion">Organización o estudio *</label>
          <input id="demo-organizacion" name="organizacion" autoComplete="organization" required />
          <FieldError message={errors.organizacion} />
        </div>
        <div className="lxs-field">
          <label htmlFor="demo-cargo">Cargo</label>
          <input id="demo-cargo" name="cargo" autoComplete="organization-title" />
        </div>
        <div className="lxs-field">
          <label htmlFor="demo-usuarios">Cantidad aproximada de usuarios</label>
          <select id="demo-usuarios" name="usuarios" defaultValue={TEAM_SIZES[0]}>
            {TEAM_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        <div className="lxs-field">
          <label htmlFor="demo-necesidad">Necesidad principal</label>
          <select id="demo-necesidad" name="necesidad" defaultValue={NEEDS[0]}>
            {NEEDS.map((need) => (
              <option key={need} value={need}>
                {need}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="lxs-field lxs-field-full" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.6px",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              marginBottom: 10,
            }}
          >
            Aplicaciones de interés
          </legend>
          <div className="lxs-check-grid">
            {LXS_APPS.map((app) => (
              <label key={app.slug} className="lxs-check">
                <input
                  type="checkbox"
                  name="aplicaciones"
                  value={app.name}
                  checked={selected.includes(app.name)}
                  onChange={() => toggleApplication(app.name)}
                />
                <span>
                  {app.number} · {app.name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="lxs-field lxs-field-full">
          <label htmlFor="demo-mensaje">Mensaje</label>
          <textarea
            id="demo-mensaje"
            name="mensaje"
            placeholder="Contanos qué querés resolver y cómo trabaja hoy tu equipo."
          />
        </div>
      </div>

      <input
        type="text"
        name="sitio_web"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
      />

      <div className="lxs-form-actions">
        <button type="submit" className="lxs-btn lxs-btn-gold" disabled={submit.state === "sending"}>
          {submit.state === "sending" ? "Enviando…" : "Solicitar demostración"}
        </button>
        <span className="lxs-app-num">Prueba gratuita de 7 días disponible.</span>
      </div>

      {submit.state === "ok" ? (
        <div className="lxs-form-status" data-state="ok" role="status">
          <strong>Solicitud de demostración registrada.</strong> Referencia #{submit.reference}.
          Coordinaremos la demostración con {submit.email}.
        </div>
      ) : null}
      {submit.state === "error" ? (
        <div className="lxs-form-status" data-state="error" role="alert">
          {submit.message}
        </div>
      ) : null}
    </form>
  );
}
