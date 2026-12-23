import {
  Component,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GoogleAuthProvider, signInWithPopup, type User } from "firebase/auth";
import { auth, createWorkspaceProvider } from "@/lib/firebase";
import { ensureUserProfile } from "@/lib/lexia-firestore";
import { useAuth } from "@/lib/auth/firebase-auth";

let cachedAccessToken: string | null = null;

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  workspaceAccessToken: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  clearWorkspaceToken: () => void;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(undefined);

/**
 * Compatibilidad de las pantallas del espacio de trabajo con una única sesión
 * Firebase. La identidad y su persistencia pertenecen exclusivamente a
 * FirebaseAuthProvider; este contexto sólo conserva el token OAuth de Workspace.
 */
export function FirebaseProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady, busy, error, signOutUser: signOutFromAuth } = useAuth();
  const [workspaceBusy, setWorkspaceBusy] = useState(false);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);
  const [workspaceAccessToken, setWorkspaceAccessToken] = useState<string | null>(
    () => cachedAccessToken,
  );

  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      cachedAccessToken = null;
      setWorkspaceAccessToken(null);
      return;
    }

    let active = true;
    void ensureUserProfile(user).catch((err) => {
      if (!active) return;
      const message =
        err instanceof Error ? err.message : "No se pudo sincronizar el perfil con Firestore.";
      setWorkspaceError(message);
      console.error("Failed to sync user profile:", err);
    });
    return () => {
      active = false;
    };
  }, [authReady, user?.uid]);

  const signInWithGoogle = useCallback(async () => {
    setWorkspaceBusy(true);
    setWorkspaceError(null);
    try {
      const result = await signInWithPopup(auth, createWorkspaceProvider());
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential?.accessToken ?? null;
      cachedAccessToken = token;
      setWorkspaceAccessToken(token);
      await ensureUserProfile(result.user);
      return result.user;
    } catch (caught) {
      const message =
        caught instanceof Error ? caught.message : "No se pudo conectar con Google Workspace.";
      setWorkspaceError(message);
      return null;
    } finally {
      setWorkspaceBusy(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    const result = await signOutFromAuth();
    if (result.ok) {
      cachedAccessToken = null;
      setWorkspaceAccessToken(null);
      setWorkspaceError(null);
    } else {
      setWorkspaceError(result.message ?? "No se pudo cerrar sesión.");
    }
  }, [signOutFromAuth]);

  const clearWorkspaceToken = useCallback(() => {
    cachedAccessToken = null;
    setWorkspaceAccessToken(null);
  }, []);

  const value = useMemo<FirebaseContextValue>(
    () => ({
      user,
      authReady,
      authBusy: busy || workspaceBusy,
      authError: workspaceError ?? error,
      workspaceAccessToken,
      signInWithGoogle,
      signOutUser,
      clearWorkspaceToken,
    }),
    [
      user,
      authReady,
      busy,
      error,
      workspaceBusy,
      workspaceError,
      workspaceAccessToken,
      signInWithGoogle,
      signOutUser,
      clearWorkspaceToken,
    ],
  );

  return <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>;
}

export function useFirebaseAuth(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error("useFirebaseAuth must be used inside FirebaseProvider");
  }
  return ctx;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class FirebaseErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: unknown) {
    console.error("LexIA workspace boundary caught error:", error);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="panel" role="alert" style={{ margin: "1.5rem auto", maxWidth: 680 }}>
          <p className="meta">Mesa de trabajo</p>
          <p style={{ marginTop: "0.5rem" }}>
            Ocurrió un inconveniente al sincronizar sus datos privados. Intente recargar la vista.
          </p>
          <button
            type="button"
            className="btn btn-gold"
            style={{ marginTop: "0.75rem" }}
            onClick={() => this.setState({ hasError: false })}
          >
            Reintentar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
