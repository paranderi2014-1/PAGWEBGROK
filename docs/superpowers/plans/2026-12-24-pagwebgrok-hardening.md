# Plan de correcciones — PAGWEBGROK
Fecha: 2026-12-24
Rama autorizada: build-public-portal
Checkpoint previo: 6b2c910eb9534e74008308d5

## Objetivo
Reducir los riesgos confirmados en las API públicas, la recuperación de fuentes oficiales y el cálculo de plazos; impedir que el formulario prometa persistencia cuando producción no tiene una base duradera; y dejar la auditoría documental coherente con el estado real.

## Decisiones y límites
- Mantener el chat público (no activar autenticación obligatoria ni cambiar el comportamiento de acceso sin una decisión específica).
- Aplicar límites de solicitudes y tamaño de cuerpo en el servidor. El limitador en memoria es una defensa básica por instancia; no sustituye un almacén compartido distribuido en producción.
- Solo recuperar URLs HTTPS pertenecientes a dominios oficiales permitidos; validar cada redirección y limitar el tamaño descargado.
- No afirmar vigencia jurídica a partir de palabras clave o de un índice RAG. Mantener explícita la limitación del calendario referencial de 2026.
- No cambiar reglas publicadas de Firebase ni crear/provisionar servicios externos.
- No desplegar ni fusionar. Todo el trabajo permanece en build-public-portal.

## Tareas
1. Añadir pruebas para límites de solicitudes, lectura acotada de JSON, URL oficial HTTPS y redirecciones no oficiales.
2. Implementar el guard de solicitudes y aplicarlo a /api/legal-chat y /api/transcribe, con respuestas 400/413/429 claras y Retry-After.
3. Endurecer el fetch de documentos oficiales: redirecciones manuales con validación por salto, HTTPS, límite de saltos, timeout y límite de bytes.
4. Ajustar el cálculo de plazos para advertir cuando el período exceda el calendario referencial 2026; no presentarlo como calendario oficial completo.
5. Evitar en producción que el formulario de contacto informe éxito cuando solo se usa PGLite efímera.
6. Corregir la matriz de reglas para reflejar que la verificación de correo es opcional en la regla actual; dejar explícito que el emulador todavía debe ejecutarse.
7. Actualizar docs/auditoria-y-pendientes.md con commit, pruebas y limitaciones verificadas.

## Verificación
- Ejecutar pruebas de regresión nuevas y la suite completa.
- Ejecutar typecheck, lint, build:dev y npm audit.
- Revisar diff, estado limpio/sincronización de rama y no realizar merge ni deploy.
