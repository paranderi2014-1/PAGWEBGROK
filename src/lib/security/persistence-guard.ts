export type DatabaseSource = "neon" | "pglite";

/**
 * PGLite is process-local and ephemeral. It is acceptable for local preview,
 * but not as the success path for contact submissions in production.
 */
export function canPersistContactInEnvironment(
  isProduction: boolean,
  databaseSource: DatabaseSource,
): boolean {
  return !isProduction || databaseSource === "neon";
}
