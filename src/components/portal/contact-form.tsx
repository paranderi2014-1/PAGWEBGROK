import { useState, type FormEvent } from "react";
import { APPS } from "@/lib/portal/apps";

type Intent = "contacto" | "demo";

type FieldErrors = Record<string, string>;

const INTERESTS = [
  { value: "general", label: "Consulta general" },
  ...APPS.map((app) => ({ value: app.slug, label: `${String(app.n).padStart(2, "0")} · ${app.name}` })),
  { value: "planes", label: "Planes y modalidades" },
];

/**
 * Formulario funcional de contacto y de solicitud de demostración.
 *
 * - Valida en cliente y en servidor (zod en `/api/contact`).
 * - Muestra estados de envío, éxito y error; nunca simula un envío exitoso.
 * - Registra la solicitud con una referencia para su seguimiento comercial.
 */
export function ContactForm({ intent }: { intent: Intent }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      nombre: String(data.get("nombre") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      organizacion: String(data.get("organizacion") ?? "").trim(),
      interes: String(data.get("interes") ?? "general"),
      mensaje: String(data.get("mensaje") ?? "").trim(),
      consentimiento: data.get("consentimiento") === "on",
      origen: intent,
      website: String(data.get("website") ?? ""),
    };

    const localErrors: FieldErrors = {};
    if (payload.nombre.length < 2) localErrors.nombre = "Indicá tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
      localErrors.email = "Indicá un correo electrónico válido.";
    }
    if (payload.mensaje.length < 10) localErrors.mensaje = "Contanos brevemente qué necesitás.";
    if (!payload.consentimiento) localErrors.consentimiento = "Necesitamos tu consentimiento.";

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      setState("error");
      setMessage("Revisá los campos marcados.");
      return;
    }

    setErrors({});
    setState("sending");
    setMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; ref?: string; message?: string; errors?: FieldErrors }
        | null;

      if (!response.ok || !result?.ok) {
        setState("error");
        setErrors(result?.errors ?? {});
        setMessage(
          result?.message ?? "No pudimos registrar la solicitud. Intentá de nuevo en unos minutos.",
        );
        return;
      }

      setState("sent");
      setReference(result.ref ?? null);
      form.reset();
    } catch {
      setState("error");
      setMessage("No hay conexión con el servidor. Revisá tu conexión e intentá otra vez.");
    }
  }

  if (state === "sent") {
    return (
      <div className="form-success" role="status">
        <h3>Solicitud registrada</h3>
        <p>
          Recibimos tu mensaje{reference ? ` con la referencia ` : "."}
          {reference && <strong>{reference}</strong>}. El equipo comercial lo revisa y responde al
          correo indicado.
        </p>
        <p className="form-note">
          No se envió ningún pago ni se creó una cuenta: la contratación se coordina con el equipo.
        </p>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setState("idle");
            setReference(null);
          }}
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span className="meta">Nombre y apellido *</span>
          <input
            className="field"
            name="nombre"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.nombre)}
            aria-describedby={errors.nombre ? `${intent}-nombre-error` : undefined}
          />
          {errors.nombre && (
            <p className="field-error" id={`${intent}-nombre-error`}>
              {errors.nombre}
            </p>
          )}
        </label>

        <label>
          <span className="meta">Correo electrónico *</span>
          <input
            className="field"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${intent}-email-error` : undefined}
          />
          {errors.email && (
            <p className="field-error" id={`${intent}-email-error`}>
              {errors.email}
            </p>
          )}
        </label>
      </div>

      <div className="form-row">
        <label>
          <span className="meta">Estudio u organización</span>
          <input className="field" name="organizacion" type="text" autoComplete="organization" />
        </label>

        <label>
          <span className="meta">Interés</span>
          <select className="field" name="interes" defaultValue="general">
            {INTERESTS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        <span className="meta">
          {intent === "demo" ? "¿Qué querés evaluar en la demostración? *" : "Mensaje *"}
        </span>
        <textarea
          className="area"
          name="mensaje"
          rows={5}
          required
          aria-invalid={Boolean(errors.mensaje)}
          aria-describedby={errors.mensaje ? `${intent}-mensaje-error` : undefined}
        />
        {errors.mensaje && (
          <p className="field-error" id={`${intent}-mensaje-error`}>
            {errors.mensaje}
          </p>
        )}
      </label>

      <div className="field-check">
        <label>
          <input name="consentimiento" type="checkbox" aria-invalid={Boolean(errors.consentimiento)} />
          <span>
            Autorizo el tratamiento de mis datos para responder esta solicitud, conforme a la
            política de privacidad.
          </span>
        </label>
        {errors.consentimiento && <p className="field-error">{errors.consentimiento}</p>}
      </div>

      {/* Trampa antispam: invisible para personas, completada por bots. */}
      <div className="hp-field" aria-hidden="true">
        <label>
          Sitio web
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-gold" disabled={state === "sending"}>
          {state === "sending" ? "Enviando…" : intent === "demo" ? "Solicitar demostración" : "Enviar mensaje"}
        </button>
        <p className="form-note">
          Respondemos al correo indicado. No compartimos tus datos con terceros ajenos al ecosistema.
        </p>
      </div>

      <div aria-live="polite">
        {state === "error" && message && <p className="alert alert-error">{message}</p>}
      </div>
    </form>
  );
}
