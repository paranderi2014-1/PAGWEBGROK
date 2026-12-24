/**
 * Configuración pública de Firebase, leída del entorno.
 *
 * La configuración anterior vivía en `firebase-applet-config.json` y apuntaba
 * a un proyecto Firebase distinto del proyecto oficial declarado
 * (`pagina-web-oficial-12apps`). Para evitar volver a usar esa configuración,
 * el portal toma los datos públicos exclusivamente del entorno de compilación.
 *
 * Estas claves son configuración pública de cliente (no secretos), pero no se
 * escriben en el repositorio: se entregan por variables `VITE_FIREBASE_*` para
 * que cada entorno (vista previa, despliegue) use las suyas.
 *
 * Variables requeridas (sólo nombres, nunca valores):
 *   VITE_FIREBASE_API_KEY
 *   VITE_FIREBASE_AUTH_DOMAIN
 *   VITE_FIREBASE_PROJECT_ID
 *   VITE_FIREBASE_APP_ID
 * Opcionales:
 *   VITE_FIREBASE_STORAGE_BUCKET
 *   VITE_FIREBASE_MESSAGING_SENDER_ID
 *   VITE_FIREBASE_FIRESTORE_DATABASE_ID
 */

const env = (import.meta.env ?? {}) as Record<string, string | undefined>;

function read(name: string): string {
  return (env[name] ?? "").trim();
}

export type FirebaseWebConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
  storageBucket: string;
  messagingSenderId: string;
  firestoreDatabaseId: string;
};

export const firebaseConfig: FirebaseWebConfig = {
  apiKey: read("VITE_FIREBASE_API_KEY"),
  authDomain: read("VITE_FIREBASE_AUTH_DOMAIN"),
  projectId: read("VITE_FIREBASE_PROJECT_ID"),
  appId: read("VITE_FIREBASE_APP_ID"),
  storageBucket: read("VITE_FIREBASE_STORAGE_BUCKET"),
  messagingSenderId: read("VITE_FIREBASE_MESSAGING_SENDER_ID"),
  firestoreDatabaseId: read("VITE_FIREBASE_FIRESTORE_DATABASE_ID"),
};

const REQUIRED: (keyof FirebaseWebConfig)[] = ["apiKey", "authDomain", "projectId", "appId"];

/** Nombres de las variables que faltan (nunca sus valores). */
export const missingFirebaseKeys: string[] = REQUIRED.filter((key) => !firebaseConfig[key]).map(
  (key) =>
    `VITE_FIREBASE_${key
      .replace(/([A-Z])/g, "_$1")
      .toUpperCase()
      .replace(/^_/, "")}`,
);

/**
 * `true` cuando hay configuración suficiente para hablar con Firebase Auth.
 * Si es `false`, el portal funciona igual y las pantallas de acceso muestran un
 * estado de configuración explícito (nunca una pantalla bloqueada).
 */
export const firebaseConfigured = missingFirebaseKeys.length === 0;

export const FIREBASE_PROJECT_HINT = "pagina-web-oficial-12apps";
