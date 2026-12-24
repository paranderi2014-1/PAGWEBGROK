import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { auth, googleAuthProvider } from "@/lib/firebase";
import { firebaseConfigured, missingFirebaseKeys } from "@/lib/firebase-config";

/**
 * Autoridad única de identidad del portal: Firebase Authentication.
 *
 * Objetivos que resuelve (hallazgos A-01…A-04 de la auditoría):
 * - Nunca deja la pantalla bloqueada: `ready` siempre termina en `true` y cada
 *   acción tiene timeout y mensaje de error comprensible.
 * - Un solo proveedor: correo/contraseña y Google. Sin usuarios ficticios.
 * - Sesión persistente entre recargas (persistencia local del navegador).
 * - Si faltan las claves de configuración, lo informa en lugar de fallar en
 *   silencio.
 */

const ACTION_TIMEOUT_MS = 25_000;

export type AuthActionResult = { ok: boolean; message?: string };

type AuthContextValue = {
  user: User | null;
  ready: boolean;
  busy: boolean;
  error: string | null;
  configured: boolean;
  missingKeys: string[];
  signInEmail: (email: string, password: string) => Promise<AuthActionResult>;
  signUpEmail: (email: string, password: string, displayName: string) => Promise<AuthActionResult>;
  signInGoogle: () => Promise<AuthActionResult>;
  resetPassword: (email: string) => Promise<AuthActionResult>;
  signOutUser: () => Promise<AuthActionResult>;
  clearError: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function codeOf(error: unknown): string {
  return typeof error === "object" && error !== null && "code" in error
    ? String((error as { code?: unknown }).code ?? "")
    : "";
}

/** Traduce los códigos de Firebase a mensajes accionables en español. */
export function authErrorMessage(error: unknown, host?: string): string {
  const code = codeOf(error);
  const where = host ? ` (${host})` : "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "El correo o la contraseña no son correctos. Verificá los datos e intentá de nuevo.";
    case "auth/invalid-email":
      return "El correo electrónico no tiene un formato válido.";
    case "auth/missing-password":
      return "Ingresá tu contraseña.";
    case "auth/user-disabled":
      return "Esta cuenta está deshabilitada. Contactá a la dirección del estudio.";
    case "auth/email-already-in-use":
      return "Ya existe una cuenta con ese correo. Probá iniciar sesión.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 8 caracteres.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Esperá unos minutos antes de volver a probar.";
    case "auth/network-request-failed":
      return "No hay conexión con el servicio de acceso. Revisá tu conexión e intentá otra vez.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Se canceló el acceso con Google. Podés intentarlo de nuevo.";
    case "auth/popup-blocked":
      return "El navegador bloqueó la ventana de Google. Habilitá las ventanas emergentes para este sitio.";
    case "auth/unauthorized-domain":
      return `Este dominio no está autorizado en el proyecto Firebase${where}. La dirección debe agregarse en Authentication → Settings → Dominios autorizados.`;
    case "auth/operation-not-allowed":
      return "El método de acceso no está habilitado en Firebase (Authentication → Sign-in method).";
    case "auth/api-key-not-valid":
    case "auth/invalid-api-key":
      return "La configuración pública de Firebase no es válida: revisá la apiKey del entorno.";
    case "auth/account-exists-with-different-credential":
      return "Ese correo ya está registrado con otro método de acceso. Usá el método original.";
    case "auth/internal-error":
      return "El servicio de acceso respondió con un error interno. Intentá de nuevo en unos instantes.";
    default:
      return error instanceof Error && error.message
        ? error.message
        : "No se pudo completar la operación de acceso. Intentá de nuevo.";
  }
}

function withTimeout<T>(promise: Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      const timeout = new Error(
        "El servicio de acceso no respondió a tiempo. Revisá tu conexión e intentá de nuevo.",
      );
      timeout.name = "AuthTimeout";
      reject(timeout);
    }, ACTION_TIMEOUT_MS);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

export function FirebaseAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(!firebaseConfigured);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!firebaseConfigured) {
      setReady(true);
      return;
    }
    let active = true;
    let unsubscribe = () => {};
    let guard: ReturnType<typeof setTimeout> | undefined;

    // Establecer persistencia local ANTES de observar la sesión o permitir acciones.
    void setPersistence(auth, browserLocalPersistence)
      .catch(() => {
        /* Si el navegador bloquea el almacenamiento, Firebase mantiene la sesión en memoria. */
      })
      .finally(() => {
        if (!active) return;
        unsubscribe = onAuthStateChanged(
          auth,
          (nextUser) => {
            if (!active) return;
            setUser(nextUser);
            setReady(true);
          },
          () => {
            if (!active) return;
            setReady(true);
          },
        );
        // Red de seguridad: la interfaz no queda bloqueada si el SDK no responde.
        guard = setTimeout(() => {
          if (active) setReady(true);
        }, ACTION_TIMEOUT_MS);
      });

    return () => {
      active = false;
      if (guard) clearTimeout(guard);
      unsubscribe();
    };
  }, []);

  const run = useCallback(async (action: () => Promise<unknown>): Promise<AuthActionResult> => {
    if (!firebaseConfigured) {
      const message =
        "El acceso todavía no está configurado: faltan las claves públicas de Firebase del proyecto pagina-web-oficial-12apps.";
      setError(message);
      return { ok: false, message };
    }
    setBusy(true);
    setError(null);
    try {
      await withTimeout(action());
      return { ok: true };
    } catch (caught) {
      const message = authErrorMessage(
        caught,
        typeof window !== "undefined" ? window.location.host : undefined,
      );
      setError(message);
      return { ok: false, message };
    } finally {
      setBusy(false);
    }
  }, []);

  const signInEmail = useCallback(
    (email: string, password: string) =>
      run(() => signInWithEmailAndPassword(auth, email.trim(), password)),
    [run],
  );

  const signUpEmail = useCallback(
    (email: string, password: string, displayName: string) =>
      run(async () => {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (displayName.trim()) {
          await updateProfile(credential.user, { displayName: displayName.trim() });
        }
        return credential;
      }),
    [run],
  );

  const signInGoogle = useCallback(() => run(() => signInWithPopup(auth, googleAuthProvider)), [run]);

  const resetPassword = useCallback(
    (email: string) => run(() => sendPasswordResetEmail(auth, email.trim())),
    [run],
  );

  const signOutUser = useCallback(() => run(() => signOut(auth)), [run]);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      ready,
      busy,
      error,
      configured: firebaseConfigured,
      missingKeys: missingFirebaseKeys,
      signInEmail,
      signUpEmail,
      signInGoogle,
      resetPassword,
      signOutUser,
      clearError,
    }),
    [
      user,
      ready,
      busy,
      error,
      signInEmail,
      signUpEmail,
      signInGoogle,
      resetPassword,
      signOutUser,
      clearError,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de FirebaseAuthProvider");
  }
  return context;
}

export function displayNameOf(user: User | null): string {
  if (!user) return "";
  return user.displayName?.split(" ")[0] || user.email?.split("@")[0] || "Cuenta";
}
