import { getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { firebaseConfig } from "@/lib/firebase-config";

/**
 * Inicialización única de Firebase.
 *
 * La configuración viene del entorno (`src/lib/firebase-config.ts`). Cuando no
 * hay claves válidas se inicializa con marcadores inertes para que el árbol de
 * módulos cargue y el portal siga siendo público; ninguna pantalla intenta
 * autenticar hasta que `firebaseConfigured` sea verdadero.
 */
const appConfig = {
  apiKey: firebaseConfig.apiKey || "unconfigured",
  authDomain: firebaseConfig.authDomain || "unconfigured.invalid",
  projectId: firebaseConfig.projectId || "unconfigured",
  appId: firebaseConfig.appId || "unconfigured",
  storageBucket: firebaseConfig.storageBucket || undefined,
  messagingSenderId: firebaseConfig.messagingSenderId || undefined,
};

const app = getApps().find((candidate) => candidate.name === "[DEFAULT]") ?? initializeApp(appConfig);

/**
 * Scopes de Google Workspace para los flujos de producto que lo requieren.
 * NO se adjuntan al inicio de sesión del portal: mezclar identidad con permisos
 * de Drive/Calendar era parte del fallo de acceso (hallazgo A-02).
 */
export const GOOGLE_WORKSPACE_SCOPES = [
  "https://www.googleapis.com/auth/documents",
  "https://www.googleapis.com/auth/drive",
  "https://www.googleapis.com/auth/drive.file",
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/calendar.events",
  "https://www.googleapis.com/auth/tasks",
  "https://www.googleapis.com/auth/forms.body",
] as const;

export const auth = getAuth(app);
export const db = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

/** Proveedor de acceso: sólo identidad (perfil y correo). */
export const googleAuthProvider = new GoogleAuthProvider();
googleAuthProvider.setCustomParameters({ prompt: "select_account" });

/** Proveedor con permisos de Workspace, reservado a flujos de producto. */
export function createWorkspaceProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  for (const scope of GOOGLE_WORKSPACE_SCOPES) provider.addScope(scope);
  return provider;
}

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
