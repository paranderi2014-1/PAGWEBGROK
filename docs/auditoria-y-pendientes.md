# Auditoría técnica y pendientes — LexIA Paraguay

Documento de ingeniería de la rama `build-public-portal`. Complementa la página
pública `/auditoria` (fuente: `src/lib/portal/audit.ts`, hallazgos A-01…A-12) con
el método, la evidencia ejecutada y lo que queda abierto.

## 1. Alcance y método

1. **Inventario** del repositorio importado: stack (TanStack Start + Vite),
   rutas, componentes, `package.json`, `package-lock.json`, `bun.lock`,
   `firebase-applet-config.json`, `firestore.rules`, `security_spec.md`.
2. **Lectura del flujo de identidad** de punta a punta: montaje de proveedores en
   `src/routes/__root.tsx`, pantallas de acceso, configuración de Firebase y
   andamiaje de acceso de la plantilla (`src/lib/auth/*`).
3. **Auditoría de dependencias** con `npm audit` y verificación de las versiones
   realmente instaladas leyendo el `package.json` de cada paquete.
4. **Pruebas y comprobaciones**: `npm test`, `npm run typecheck`, `npm run lint`.
5. **Verificación en el navegador** del portal servido en la vista previa.

## 2. Causa raíz del fallo de autenticación

La configuración con la que se importó el proyecto no podía autenticar a nadie:

- `firebase-applet-config.json` conserva una configuración heredada del
  proyecto `gen-lang-client-0435515630`, distinto del proyecto previsto para
  el portal (`pagina-web-oficial-12apps`). Ese archivo contiene una clave API
  de cliente del proyecto antiguo y no debe utilizarse para autenticar el
  portal.
- Coexistían **dos autoridades de sesión**: el `AuthProvider` de la plantilla
  (Better Auth) y el `FirebaseProvider` del proyecto. Ninguna pantalla leía la
  misma sesión que la otra.
- Las rutas de acceso de la plantilla (`/login`, `/register`, …) no existían en
  el árbol de rutas, así que el enlace de acceso terminaba en una página no
  encontrada.

**Reparación**: Firebase Authentication queda como único proveedor del portal.
La configuración pública se lee de variables `VITE_FIREBASE_*`
(`src/lib/firebase-config.ts`) y, cuando faltan claves, la interfaz muestra un
estado de configuración explícito en lugar de fallar en silencio. Las rutas de
acceso existen y comparten la sesión de Firebase. La revisión del código confirma
que `legal-agent.server.ts` también construye su configuración de Firebase AI
Logic a partir de `firebaseConfig`, alimentado por esas variables de entorno;
no lee el `projectId` del archivo JSON. Por tanto, `firebase-applet-config.json`
es actualmente un artefacto heredado no consumido por el código de ejecución.
La clave API incluida en ese archivo es una clave de cliente, no una contraseña;
aun así, corresponde restringirla en Google Cloud y retirarla del repositorio si
ninguna herramienta externa la necesita.

## 3. Dependencias

`npm audit` reportaba 7 avisos sobre el árbol instalado. La revisión mostró que
los avisos provenían del `package-lock.json` versionado, que se había quedado en
las versiones anteriores a la actualización de `package.json`:

| Paquete | Lockfile anterior | Resuelto e instalado | Aviso |
| --- | --- | --- | --- |
| vite | 8.3.4 | 8.4.5 | GHSA-p4f5-76q4-ffq7 (RCE en servidor de desarrollo) |
| zod | 4.6.5 | 4.6.7 | GHSA-mrhx-c7xc-m3w5 (memoria) |
| better-auth | 1.6.33 | 1.7.31 | 5 avisos (OAuth proxy, magic link, teléfono) |
| semver | 6.3.1 | 6.3.2 | ReDoS |
| seroval | 1.6.9 | 1.9.5 | inyección en serialización |

Se regeneró `package-lock.json` a partir de `package.json`, de modo que el
lockfile fija exactamente las versiones corregidas que ya estaban instaladas.
Better Auth sigue en el árbol como andamiaje del entorno, pero no participa en
la autenticación del portal.

## 4. Pruebas heredadas de la plantilla

Doce pruebas de la plantilla fallaban. La revisión distinguió dos causas:

- **Nueve** asumían un espacio de trabajo sin marca propia: el `title` de
  `src/lib/og/site.json` se imponía sobre el `<title>` de cada página (malo para
  SEO en un portal multipágina) y el `public/og.jpg` real se detectaba como
  tarjeta personalizada. Se retiró `title` de `site.json` —el `og:title` pasa a
  ser el de cada ruta— y las dos pruebas del camino de reserva
  (`og.grok.me`) se aislaron con un directorio temporal para que ejerciten ese
  camino en lugar de la tarjeta real del portal.
- **Tres** verificaban que la plantilla "envía el acceso apagado"
  (`.grok/app-env.json`). El archivo existía en `.gitignore` y no se versionaba,
  así que las pruebas dependían del estado del sandbox. Se versionó el archivo
  (`{"VITE_AUTH_ENABLED": "false"}`): el portal autentica con Firebase y este
  indicador sólo gobierna el andamiaje de la plantilla.

## 5. Verificación ejecutada

| Comprobación | Resultado |
| --- | --- |
| `npm test` (197 pruebas de `scripts/` + 59 de `src/`) | 256 aprobadas, 0 fallidas |
| `npm run typecheck` | sin errores |
| `npm run lint` | 0 errores, 6 avisos `react-refresh` |
| `/` y `/apps` en la vista previa (480 px) | renderizan, sin desborde horizontal ni errores de consola |
| Catálogo | 12 fichas enlazadas (`/apps/<slug>`) |
| Ficha `/apps/corporate-gold` | renderiza con su título propio |
| Formulario de contacto | validación de servidor (4 errores de campo) y alta real con referencia `LEX-…` |
| `/login` | renderiza (no es 404) |
| `/robots.txt`, `/sitemap.xml` | responden con el contenido esperado |
| Ruta inexistente | responde `404` |

## 6. Pendientes

1. **Configuración real de Firebase**: cargar `VITE_FIREBASE_API_KEY`,
   `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID` y
   `VITE_FIREBASE_APP_ID` del proyecto `pagina-web-oficial-12apps`. Sin ellas el
   acceso muestra su estado de configuración (no bloquea la navegación, pero
   nadie puede iniciar sesión).
2. **`VITE_SITE_URL`**: habilita las URL canónicas y las URL absolutas del
   sitemap. Sin ella el sitemap usa el origen de la petición.
3. **Persistencia de las solicitudes**: sin `DATABASE_URL` la base es PGLite
   embebida y las solicitudes de contacto viven sólo mientras el proceso está en
   marcha. Antes de publicar hay que conectar una base Postgres gestionada.
4. **Reglas de Firestore**: `firestore.rules` y `firestore.rules.test.ts` no se
   ejecutaron en esta rama (requieren el emulador). Revisarlas antes de exponer
   datos de usuario.
5. **`GEMINI_API_KEY`**: el asistente jurídico y el dictado la usan del lado del
   servidor; sin ella esas rutas responden con un mensaje explícito.
6. **Despliegue**: el portal se despliega en Vercel (`vercel.json`). Falta
   publicar y volver a ejecutar la verificación de navegador contra el dominio
   real, incluida la inyección de metadatos de la plataforma.
7. **Bun**: el repositorio conserva `bun.lock`, que no se regeneró en esta rama;
   conviene alinearlo o retirarlo para no dejar dos lockfiles con versiones
   distintas.

## 7. Verificación de sincronización y entorno — 23/12/2026

- **Base44 ↔ GitHub**: la rama `build-public-portal` apunta en ambas plataformas
  al commit `f02cb5bbd3566ee2288f1b372449a96d39ce6d70`; el árbol de trabajo está
  limpio. No hay diferencias pendientes de sincronización.
- **Relación con `main`**: `build-public-portal` está 18 commits por delante y
  ninguno por detrás. No se realizó ni se recomienda una fusión automática.
- **Pruebas ejecutadas en esta revisión**: `npm test` — 256 aprobadas, 0
  fallidas; `npm run typecheck` — correcto; `npm run lint` — 0 errores y 6
  advertencias `react-refresh`; `npm audit` — 0 vulnerabilidades.
- **Variables del entorno de auditoría Base44**: no estaban configuradas
  `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`,
  `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`, `VITE_SITE_URL`,
  `DATABASE_URL` ni `GEMINI_API_KEY`. Esto describe el entorno inspeccionado,
  no demuestra por sí solo el estado de otros entornos.
- **Vercel**: en el equipo LexIAParaguay no se encontró un proyecto vinculado al
  repositorio `paranderi2014-1/PAGWEBGROK`. Los proyectos visibles están ligados
  a otros repositorios. El despliegue de este repositorio queda pendiente de
  vincular al proyecto Vercel correcto y configurar sus variables; no se creó
  ni modificó ningún proyecto de Vercel durante esta revisión.

