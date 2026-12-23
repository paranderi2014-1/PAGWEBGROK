import { LogIn, LogOut, ShieldCheck } from "lucide-react";
import { useFirebaseAuth } from "@/lib/firebase-context";

export function AccessPanel() {
  const { user, authReady, authBusy, authError, signInWithGoogle, signOutUser } = useFirebaseAuth();

  return (
    <div className="lxs-form">
      <div className="lxs-criterion-label">
        <ShieldCheck size={18} aria-hidden="true" />
        Acceso centralizado LXS
      </div>
      <h2 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 800 }}>Acceder a mi cuenta</h2>
      <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "0.94rem" }}>
        Una sola identidad para las aplicaciones habilitadas de tu organización. El acceso a cada
        producto se otorga según el plan y los permisos asignados.
      </p>

      {!authReady ? (
        <div className="lxs-form-status" role="status">
          Verificando sesión…
        </div>
      ) : user ? (
        <div className="lxs-form-status" data-state="ok">
          <strong>Sesión iniciada</strong>
          <br />
          {user.displayName || user.email}
          <br />
          {user.email}
        </div>
      ) : (
        <div className="lxs-form-status">
          Todavía no hay una sesión activa en este navegador.
        </div>
      )}

      <div className="lxs-form-actions">
        {user ? (
          <button
            type="button"
            className="lxs-btn lxs-btn-ghost"
            disabled={authBusy}
            onClick={() => void signOutUser()}
          >
            <LogOut size={16} aria-hidden="true" />
            {authBusy ? "Cerrando sesión…" : "Cerrar sesión"}
          </button>
        ) : (
          <button
            type="button"
            className="lxs-btn lxs-btn-gold"
            disabled={authBusy || !authReady}
            onClick={() => void signInWithGoogle()}
          >
            <LogIn size={16} aria-hidden="true" />
            {authBusy ? "Conectando…" : "Continuar con Google"}
          </button>
        )}
      </div>

      {authError ? (
        <div className="lxs-form-status" data-state="error" role="alert">
          No se pudo completar el acceso: {authError}
          <br />
          El acceso centralizado requiere la configuración del proyecto Firebase oficial del
          ecosistema. Si tu organización ya está habilitada, escribinos y lo revisamos.
        </div>
      ) : null}

      <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
        El alta de cuentas se gestiona desde la administración del ecosistema. Iniciar sesión no
        habilita por sí solo todas las aplicaciones ni implica una suscripción activa.
      </p>
    </div>
  );
}
