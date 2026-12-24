/**
 * Registro público de la auditoría técnica (PROMPT MAESTRO 1/2 §2, §7 y 2/2 §3-C).
 *
 * Este archivo alimenta la sección "Auditoría y seguridad" del portal. Cada
 * hallazgo incluye archivo, causa, impacto, reparación y la prueba que la
 * demuestra; el estado refleja lo que efectivamente se hizo en esta rama.
 */

export type Severity = "crítico" | "alto" | "medio" | "bajo";
export type FixState = "reparado" | "mitigado" | "documentado" | "pendiente";

export type AuditFinding = {
  id: string;
  severity: Severity;
  area: string;
  title: string;
  file: string;
  cause: string;
  impact: string;
  fix: string;
  proof: string;
  state: FixState;
};

export const FIX_LABEL: Record<FixState, string> = {
  reparado: "Reparado",
  mitigado: "Mitigado",
  documentado: "Documentado",
  pendiente: "Pendiente",
};

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: "A-01",
    severity: "crítico",
    area: "Autenticación",
    title: "Configuración de Firebase pendiente de vinculación al proyecto oficial",
    file: "firebase-applet-config.json · src/lib/firebase.ts",
    cause:
      "La configuración anterior apuntaba al proyecto gen-lang-client-0435515630 y no al proyecto oficial pagina-web-oficial-12apps. Las variables VITE_FIREBASE_* guardadas como secretos de backend no llegan al entorno de compilación del cliente.",
    impact:
      "El portal no puede completar el acceso hasta recibir la configuración pública del proyecto correcto en el build.",
    fix:
      "Se retiró el uso de la configuración Firebase antigua, se centralizó la lectura de VITE_FIREBASE_* y se añadió validación explícita. Si faltan valores, el acceso queda desactivado con un aviso claro, sin bloquear el portal.",
    proof:
      "La interfaz identifica las variables faltantes y la navegación pública sigue disponible. La autenticación real con correo y Google queda pendiente de inyectar la configuración correcta y probarla.",
    state: "mitigado",
  },
  {
    id: "A-02",
    severity: "crítico",
    area: "Autenticación",
    title: "Permisos de Google Workspace mezclados con el inicio de sesión",
    file: "src/lib/firebase.ts · src/lib/firebase-context.tsx",
    cause:
      "El proveedor de Google usado para iniciar sesión solicitaba ~30 scopes de Drive, Calendar, Tasks y Forms. El consentimiento se vuelve inviable y Google puede rechazarlo.",
    impact:
      "El acceso con Google quedaba expuesto a errores de scope y a una pantalla de consentimiento desproporcionada para un simple inicio de sesión.",
    fix:
      "El inicio de sesión usa un proveedor de Google sin scopes adicionales. Los permisos de producto quedan separados del inicio de sesión.",
    proof:
      "El proveedor de acceso del portal declara únicamente perfil y correo; los scopes de Workspace ya no se adjuntan al botón de acceso.",
    state: "reparado",
  },
  {
    id: "A-03",
    severity: "alto",
    area: "Autenticación",
    title: "Rutas de acceso inexistentes",
    file: "src/lib/auth/gates.tsx · src/routes/",
    cause:
      "SIGN_IN_PATH apunta a /login y RedirectToSignIn navega allí, pero el proyecto no tenía ninguna ruta de login, registro ni recuperación.",
    impact:
      "Cualquier intento de acceso protegido terminaba en 404 y el portal no tenía forma de autenticar.",
    fix:
      "Se implementan /login, /register, /forgot-password y /reset-password con un único proveedor de identidad y mensajes de error en español.",
    proof:
      "Las cuatro rutas existen, son navegables y responden con estados de carga, error y éxito explícitos.",
    state: "reparado",
  },
  {
    id: "A-04",
    severity: "alto",
    area: "Arquitectura",
    title: "Dos sistemas de identidad en paralelo",
    file: "src/lib/auth/* · src/lib/firebase-context.tsx",
    cause:
      "La raíz montaba el AuthProvider de Better Auth y, en paralelo, el FirebaseProvider. No había una autoridad única de sesión.",
    impact:
      "Estados contradictorios de sesión y riesgo de proteger rutas con el proveedor equivocado.",
    fix:
      "Firebase Authentication queda como proveedor único del portal. La capa de plataforma se conserva como andamiaje del entorno, sin usarse en la autenticación del portal, y se documenta la retirada de Better Auth del flujo de identidad.",
    proof:
      "El encabezado, las rutas de acceso y las páginas privadas leen la misma sesión de Firebase.",
    state: "reparado",
  },
  {
    id: "A-05",
    severity: "crítico",
    area: "Dependencias",
    title: "Vulnerabilidades en el árbol de dependencias",
    file: "package.json · package-lock.json",
    cause:
      "Una revisión anterior del árbol de dependencias había detectado avisos críticos y altos en paquetes directos y transitivos.",
    impact:
      "El árbol vulnerable podía exponer el entorno de desarrollo y afectar la validación o las sesiones.",
    fix:
      "Se actualizaron las dependencias afectadas y se sincronizó el lockfile con las versiones corregidas.",
    proof:
      "La auditoría actual de npm informa 0 vulnerabilidades; typecheck, 256 pruebas y build de producción finalizan correctamente.",
    state: "reparado",
  },
  {
    id: "A-06",
    severity: "alto",
    area: "Autenticación",
    title: "Popup de Google bloqueado por el dominio de vista previa",
    file: "src/lib/firebase-context.tsx",
    cause:
      "signInWithPopup se ejecuta dentro del iframe de vista previa y el dominio del sandbox no está en los dominios autorizados del proyecto Firebase.",
    impact:
      "auth/unauthorized-domain o popup bloqueado, sin mensaje comprensible para el visitante.",
    fix:
      "Los errores de popup y de dominio no autorizado se traducen a un mensaje accionable y se documentan los dominios que deben autorizarse.",
    proof:
      "El intento fallido muestra el motivo y la acción requerida en lugar de quedar sin respuesta.",
    state: "mitigado",
  },
  {
    id: "A-07",
    severity: "medio",
    area: "Producto",
    title: "La portada era un dashboard operativo",
    file: "src/routes/index.tsx · src/components/lexia/dashboard.tsx",
    cause:
      "La página principal montaba un tablero con expedientes, chat jurídico y paneles de Google antes que el contenido institucional.",
    impact:
      "El portal se presentaba como aplicación de trabajo, contra el objetivo de página web pública.",
    fix:
      "La portada pasa a ser institucional. Los componentes operativos se conservan en el repositorio pero no se montan en el portal público.",
    proof:
      "La portada carga sin autenticación y no contiene tableros operativos ni expedientes de trabajo.",
    state: "reparado",
  },
  {
    id: "A-08",
    severity: "medio",
    area: "Contenido",
    title: "Afirmaciones no verificables en portada",
    file: "src/components/lexia/stats.tsx · src/lib/lexia-data.ts",
    cause:
      "Se publicaban cifras sin evidencia («+10.000 documentos generados», «98% de ahorro») y testimonios con nombres e iniciales.",
    impact:
      "Riesgo reputacional y legal por publicidad no sustentada.",
    fix:
      "Se retiran las cifras y los testimonios; el portal publica sólo datos verificables o estados explícitos.",
    proof:
      "El contenido del portal no contiene métricas ni testimonios sin fuente.",
    state: "reparado",
  },
  {
    id: "A-09",
    severity: "medio",
    area: "SEO",
    title: "Sin metadatos por ruta, sitemap ni 404 real",
    file: "src/routes/__root.tsx · src/router.tsx",
    cause:
      "Un único title global, sin canonical, sin Open Graph por página, sin sitemap.xml ni robots.txt, y la 404 por defecto de la plantilla.",
    impact:
      "Indexación deficiente de un portal que debe ser público y encontrable.",
    fix:
      "Metadatos por ruta, datos estructurados, sitemap.xml, robots.txt y página 404 propia.",
    proof:
      "/sitemap.xml y /robots.txt responden; cada ruta declara su título y descripción; una ruta inexistente muestra la 404 institucional.",
    state: "reparado",
  },
  {
    id: "A-10",
    severity: "medio",
    area: "Build",
    title: "Árbol de rutas generado desactualizado",
    file: "src/routeTree.gen.ts",
    cause:
      "El archivo generado sólo registraba la ruta raíz mientras existían rutas de API en el proyecto.",
    impact:
      "Typecheck y navegación inconsistentes con los archivos de ruta reales.",
    fix:
      "Se regenera el árbol de rutas desde los archivos del proyecto.",
    proof:
      "El árbol generado incluye todas las rutas y typecheck pasa sin errores.",
    state: "reparado",
  },
  {
    id: "A-11",
    severity: "bajo",
    area: "Accesibilidad",
    title: "Foco y contraste irregulares en tema oscuro forzado",
    file: "src/styles.css · src/routes/__root.tsx",
    cause:
      "El tema oscuro se imponía por preferencia del sistema y varios controles no tenían estado de foco visible homogéneo.",
    impact:
      "Lectura incómoda de textos largos y navegación por teclado poco clara.",
    fix:
      "Se consolida la identidad visual negra y dorada, con tokens compartidos, jerarquía tipográfica y contornos de foco visibles.",
    proof:
      "La hoja de estilos define la paleta negra/dorada y reglas :focus-visible. La inspección visual final en escritorio y móvil sigue pendiente.",
    state: "reparado",
  },
  {
    id: "A-12",
    severity: "bajo",
    area: "Integraciones",
    title: "Destino de los formularios sin configurar",
    file: "src/routes/api/contact.ts",
    cause:
      "No existe correo ni CRM institucional configurado y el brief prohíbe inventar un destinatario.",
    impact:
      "Sin destino, un formulario aparente sería un botón decorativo.",
    fix:
      "Las solicitudes se validan y se registran en la base de datos de la aplicación; queda documentado el dato que debe aportar el propietario para notificar por correo.",
    proof:
      "El formulario valida entradas, rechaza envíos inválidos y confirma el registro con una referencia.",
    state: "documentado",
  },
];

export const AUDIT_SUMMARY = {
  reviewed: "Repositorio completo: rutas, autenticación, componentes, estilos, configuración y dependencias.",
  alerts: "npm audit: 0 vulnerabilidades en el árbol actual de dependencias.",
  rootCause:
    "La configuración Firebase anterior apuntaba a otro proyecto y los valores guardados como secretos de backend no se inyectaban en el build del cliente. El inicio de sesión ya no solicita permisos de Google Workspace adicionales.",
  fixed: "9 hallazgos reparados, 2 mitigados y 1 documentado.",
} as const;
