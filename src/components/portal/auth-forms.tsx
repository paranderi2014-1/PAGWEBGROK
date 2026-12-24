import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { confirmPasswordReset, verifyPasswordResetCode } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { authErrorMessage, useAuth } from "@/lib/auth/firebase-auth";

/**
 * Pantallas de acceso del portal: un único proveedor (Firebase), estados
 * explícitos de carga, error y éxito. Si faltan claves de configuración se
 * informa en pantalla; nunca se queda «pensando».
 */

export function AuthConfigNotice() {
  const { configured, missingKeys } = useAuth();
  if (configured) return null;
  return (
    <div className="alert alert-warn" role="status">
      <strong>El acceso todavía no está configurado.</strong>
      <p>
        Faltan las claves públicas de Firebase del proyecto <code>pagina-web-oficial-12apps</code>.
        El portal funciona con normalidad; sólo el inicio de sesión queda inactivo hasta que la
        dirección cargue:
      </p>
      <ul>
        {missingKeys.map((key) => (
          <li key={key}>
            <code>{key}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ErrorBox({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p className="alert alert-error" role="alert">
      {message}
    </p>
  );
}

export function SignInForm() {
  const { signInEmail, signInGoogle, busy, error, configured } = useAuth();
  const navigate = useNavigate();
  const [localError, setLocalError] = useState<string | null>(null);
  const [googleBusy, setGoogleBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = await signInEmail(String(data.get("email") ?? ""), String(data.get("password") ?? ""));
    if (result.ok) {
      await navigate({ to: "/" });
      return;
    }
    setLocalError(result.message ?? null);
  }

  async function onGoogle() {
    setGoogleBusy(true);
    setLocalError(null);
    const result = await signInGoogle();
    setGoogleBusy(false);
    if (result.ok) await navigate({ to: "/" });
    else setLocalError(result.message ?? null);
  }

  return (
    <div className="panel">
      <AuthConfigNotice />
      <form onSubmit={onSubmit} className="form" noValidate>
        <label>
          <span className="meta">Correo electrónico</span>
          <input className="field" name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span className="meta">Contraseña</span>
          <input
            className="field"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        <ErrorBox message={localError ?? error} />
        <div className="auth-actions">
          <button type="submit" className="btn btn-gold" disabled={busy || !configured}>
            {busy ? "Verificando…" : "Iniciar sesión"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => void onGoogle()}
            disabled={googleBusy || busy || !configured}
          >
            {googleBusy ? "Abriendo Google…" : "Continuar con Google"}
          </button>
        </div>
      </form>
      <div className="auth-links">
        <Link to="/forgot-password">Olvidé mi contraseña</Link>
        <Link to="/register">Crear una cuenta</Link>
      </div>
    </div>
  );
}

export function SignUpForm() {
  const { signUpEmail, busy, error, configured } = useAuth();
  const navigate = useNavigate();
  const [localError, setLocalError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    const confirmation = String(data.get("confirmation") ?? "");
    if (password !== confirmation) {
      setLocalError("Las contraseñas no coinciden.");
      return;
    }
    if (password.length < 8) {
      setLocalError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (data.get("consentimiento") !== "on") {
      setLocalError("Necesitamos tu consentimiento para crear la cuenta.");
      return;
    }
    const result = await signUpEmail(
      String(data.get("email") ?? ""),
      password,
      String(data.get("nombre") ?? ""),
    );
    if (result.ok) {
      await navigate({ to: "/" });
      return;
    }
    setLocalError(result.message ?? null);
  }

  return (
    <div className="panel">
      <AuthConfigNotice />
      <form onSubmit={onSubmit} className="form" noValidate>
        <label>
          <span className="meta">Nombre y apellido</span>
          <input className="field" name="nombre" type="text" autoComplete="name" required />
        </label>
        <label>
          <span className="meta">Correo electrónico</span>
          <input className="field" name="email" type="email" autoComplete="email" required />
        </label>
        <div className="form-row">
          <label>
            <span className="meta">Contraseña</span>
            <input
              className="field"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          <label>
            <span className="meta">Repetir contraseña</span>
            <input
              className="field"
              name="confirmation"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
        </div>
        <div className="field-check">
          <label>
            <input name="consentimiento" type="checkbox" />
            <span>Acepto los términos y la política de privacidad del portal.</span>
          </label>
        </div>
        <ErrorBox message={localError ?? error} />
        <div className="auth-actions">
          <button type="submit" className="btn btn-gold" disabled={busy || !configured}>
            {busy ? "Creando cuenta…" : "Crear cuenta"}
          </button>
        </div>
      </form>
      <div className="auth-links">
        <Link to="/login">Ya tengo una cuenta</Link>
      </div>
    </div>
  );
}

export function ForgotPasswordForm() {
  const { resetPassword, busy, error, configured } = useAuth();
  const [sent, setSent] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = await resetPassword(String(data.get("email") ?? ""));
    if (result.ok) {
      setSent(true);
      return;
    }
    setLocalError(result.message ?? null);
  }

  return (
    <div className="panel">
      <AuthConfigNotice />
      {sent ? (
        <div className="alert alert-ok" role="status">
          <strong>Revisá tu correo.</strong>
          <p>
            Si la dirección está registrada, enviamos un enlace para restablecer la contraseña.
            Revisá también la carpeta de correo no deseado.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="form" noValidate>
          <label>
            <span className="meta">Correo electrónico</span>
            <input className="field" name="email" type="email" autoComplete="email" required />
          </label>
          <ErrorBox message={localError ?? error} />
          <div className="auth-actions">
            <button type="submit" className="btn btn-gold" disabled={busy || !configured}>
              {busy ? "Enviando…" : "Enviar enlace de restablecimiento"}
            </button>
          </div>
        </form>
      )}
      <div className="auth-links">
        <Link to="/login">Volver al acceso</Link>
      </div>
    </div>
  );
}

/** Paso final del enlace de Firebase: `?oobCode=…` en la URL. */
export function ResetPasswordForm() {
  const [oobCode, setOobCode] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "checking" | "ready" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("oobCode");
    if (code) setOobCode(code);
  }, []);

  async function onVerify() {
    if (!oobCode) return;
    setState("checking");
    setError(null);
    try {
      await verifyPasswordResetCode(auth, oobCode);
      setState("ready");
    } catch (caught) {
      setError(authErrorMessage(caught));
      setState("idle");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!oobCode) return;
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    try {
      await confirmPasswordReset(auth, oobCode, password);
      setState("done");
    } catch (caught) {
      setError(authErrorMessage(caught));
    }
  }

  return (
    <div className="panel">
      {!oobCode && (
        <div className="alert alert-warn" role="status">
          <strong>Falta el código del enlace.</strong>
          <p>
            Abrí el enlace que llegó a tu correo. Si el enlace expiró, solicitá uno nuevo desde
            «Olvidé mi contraseña».
          </p>
        </div>
      )}

      {oobCode && state === "idle" && (
        <button type="button" className="btn btn-gold" onClick={() => void onVerify()}>
          Verificar enlace
        </button>
      )}

      {state === "checking" && <p className="form-note">Verificando el enlace…</p>}

      {state === "ready" && (
        <form onSubmit={onSubmit} className="form" noValidate>
          <label>
            <span className="meta">Nueva contraseña</span>
            <input
              className="field"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          <ErrorBox message={error} />
          <div className="auth-actions">
            <button type="submit" className="btn btn-gold">
              Guardar contraseña
            </button>
          </div>
        </form>
      )}

      {state === "done" && (
        <div className="alert alert-ok" role="status">
          <strong>Contraseña actualizada.</strong>
          <p>Ya podés iniciar sesión con la nueva contraseña.</p>
          <Link to="/login" className="btn btn-ghost">
            Ir al acceso
          </Link>
        </div>
      )}

      <ErrorBox message={state === "idle" ? error : null} />
    </div>
  );
}
