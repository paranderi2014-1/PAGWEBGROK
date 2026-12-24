# Auditoría técnica y correcciones — PAGWEBGROK

Fecha de revisión: 24/12/2026  
Rama de trabajo: `build-public-portal`  
Proyecto: PAGWEBGROK / LexIA Paraguay

## 1. Alcance y límites

Se revisaron el árbol de código, rutas de servidor, autenticación Firebase, reglas Firestore, extracción de fuentes jurídicas, índice RAG, cálculo de plazos, persistencia, scripts y configuración de compilación.

Los cambios se realizaron únicamente en `build-public-portal`. No se publicó la aplicación, no se creó ni modificó infraestructura externa, no se cambiaron las reglas en Firebase Console y no se fusionó ninguna rama.

## 2. Correcciones implementadas

### 2.1 Protección de API públicas
- Se incorporó un guard común para limitar el tamaño real de los cuerpos JSON mediante lectura por streaming.
- `/api/legal-chat`: máximo 64 KiB por cuerpo, 4.000 caracteres de consulta, hasta 20 URLs de 2.048 caracteres y validación de los datos del expediente.
- `/api/transcribe`: límite del cuerpo de audio, validación de Base64 y lista permitida de formatos de audio.
- Límites temporales por dirección de cliente: 12 consultas jurídicas y 5 transcripciones por ventana de 10 minutos; el formulario de contacto conserva 6 envíos por ventana de 10 minutos.
- Las respuestas de exceso incluyen HTTP 429 y `Retry-After`; los errores internos ya no devuelven al visitante mensajes crudos del proveedor.

**Limitación importante:** el limitador conserva estado en memoria por instancia. Es una defensa básica y no una garantía distribuida entre instancias serverless. Para producción con tráfico real debe conectarse a un almacén compartido o a un mecanismo de rate limiting del proveedor de hosting. No se creó ese servicio.

### 2.2 Recuperación de fuentes oficiales
- Se aceptan exclusivamente URLs HTTPS de dominios incluidos en la lista institucional.
- Se rechazan HTTP, credenciales embebidas, puertos alternativos, direcciones IP y nombres locales.
- Las redirecciones se siguen manualmente y cada destino se valida antes de efectuar la siguiente petición.
- Se limita el número de redirecciones, se conserva el timeout y se limita la lectura del documento HTML a 1,5 MB.
- Los cuerpos de respuestas que no se procesan se cancelan para evitar descargas innecesarias.

Esto reduce el riesgo de redirección hacia destinos externos y de descargas ilimitadas. No convierte una extracción HTML en una verificación de autenticidad, integridad o vigencia jurídica del documento.

### 2.3 Cómputo de plazos
- Se separó el cálculo en un módulo verificable.
- La lista de feriados sigue siendo referencial para 2026.
- Si el período calculado incluye un año no cubierto por esa lista, el resultado ahora lo advierte expresamente y no presenta el vencimiento como concluyente.

No se afirma que la lista de feriados de 2026 sea un calendario oficial completo. Deben contrastarse feriados, asuetos, acordadas y reglas específicas del fuero.

### 2.4 Persistencia del formulario de contacto
- Se mantiene PGLite para la vista previa local.
- En producción, si la aplicación solo dispone de PGLite efímera y no de Postgres persistente, el endpoint devuelve HTTP 503 e informa que el mensaje no fue guardado.
- Así se evita mostrar una referencia de éxito cuando el registro podría perderse al reiniciar la instancia.

Para habilitar el formulario en producción sigue siendo necesario configurar una base persistente mediante `DATABASE_URL`.

### 2.5 Matriz Firestore
- Se corrigió el nombre del caso de prueba que confundía correo no verificado con una denegación por autenticación.
- La regla actual define la verificación de correo como opcional: `isVerified()` solo exige sesión autenticada. El caso de la matriz sigue siendo denegado por tener un payload incompleto.
- No se cambió ni publicó ninguna regla en Firebase Console.

La ejecución contra Firebase Emulator Suite sigue pendiente; la matriz declarativa no equivale a una prueba real del motor de reglas.

## 3. Hallazgos que permanecen abiertos

1. **Rate limiting distribuido:** el control actual es por instancia. Hace falta un almacén compartido o control nativo del hosting antes de considerar mitigado por completo el abuso de API.
2. **Firebase Auth:** Google y correo electrónico aparecen habilitados en Firebase, pero no se pudo probar un inicio de sesión real desde el dominio final. PAGWEBGROK todavía no está publicada y no deben agregarse dominios de otro proyecto.
3. **Firestore:** falta ejecutar pruebas contra el emulador y comprobar en entorno real el aislamiento por UID. La consola y el repositorio deben mantenerse sincronizados cuando se modifiquen reglas.
4. **Base de datos:** no se ha provisionado ni conectado Postgres persistente. El formulario de contacto queda protegido por el cierre preventivo en producción.
5. **RAG jurídico:** el índice interno contiene alrededor de 32 fichas estáticas y usa búsqueda por coincidencia de términos. No es una base exhaustiva de legislación paraguaya ni un repositorio íntegro de jurisprudencia. Los estados de vigencia del índice no reemplazan la consulta de la ficha oficial, sus reformas, derogaciones y decisiones judiciales.
6. **Documentos PDF:** el extractor identifica disponibilidad y tipo PDF, pero no extrae el texto completo del PDF. La lectura y análisis íntegro de esos documentos requieren un pipeline documental adicional.
7. **Calendario procesal:** no hay calendario oficial completo para todos los años. El resultado es orientativo y debe verificarse con fuente oficial y regla procesal aplicable.
8. **Verificación visual y autenticación:** no se completó un recorrido end-to-end en navegador. La prueba automatizada anterior no pudo iniciar Chromium por una dependencia del entorno; la compilación sí se verificó por separado.
9. **Publicación:** no se realizó despliegue. La vinculación de Vercel, las variables de producción y los dominios autorizados de Firebase siguen pendientes.

## 4. Verificaciones ejecutadas tras las correcciones

| Comprobación | Resultado |
| --- | --- |
| Pruebas de scripts | 197 aprobadas, 0 fallidas |
| Pruebas TypeScript | 77 aprobadas, 0 fallidas |
| Total | 274 aprobadas, 0 fallidas |
| TypeScript | `npm run typecheck` sin errores |
| ESLint | 0 errores; 6 advertencias preexistentes de Fast Refresh |
| Build | `npm run build:dev` finalizó correctamente |
| Dependencias | `npm audit`: 0 vulnerabilidades conocidas en el árbol auditado |

Las pruebas nuevas cubren límites de tasa, límites de tamaño de cuerpo, JSON inválido, URL HTTPS oficial, redirecciones oficiales/no oficiales, límites de descarga, persistencia en producción y años de calendario no cubiertos.

## 5. Estado de ramas y publicación

- Rama autorizada: `build-public-portal`.
- No se realizó merge ni PR de fusión.
- No se modificaron `main` ni `github-export-public-lexia`.
- No se desplegó PAGWEBGROK.
- El estado de compilación del constructor Base44 había mostrado `error`; la compilación de desarrollo ejecutada directamente en el proyecto terminó con código 0. Debe distinguirse ese estado del constructor del resultado del build local.

## 6. Próximos requisitos para producción

1. Configurar un rate limiter compartido o nativo del hosting.
2. Conectar Postgres persistente y verificar migraciones.
3. Configurar y validar las variables de producción de Firebase y Gemini, sin exponer secretos.
4. Publicar solo cuando se autorice y agregar exclusivamente los dominios reales de PAGWEBGROK a Firebase Auth.
5. Ejecutar Firebase Emulator Suite y pruebas de seguridad.
6. Realizar pruebas end-to-end de registro, Google Login, chat, dictado, contacto, expedientes y recuperación de documentos oficiales.
7. Ampliar el RAG con documentos oficiales íntegros, identificadores estables, historial de reformas y trazabilidad de cada versión normativa.
