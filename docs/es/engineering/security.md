# Política de seguridad

[English](../../en/engineering/security.md) · **Español**

Borrador. Debe revisarse antes de la puesta en producción del primer cliente.

## Clientes (usuarios finales)
- **Inicio de sesión sin contraseña** a través del proveedor de identidad (D-17): código de un solo uso por email (D-34), o Google. 6 dígitos, válido 10 minutos, de un solo uso, máximo 5 intentos; después hace falta un código nuevo.
- **Rate limiting** en los pedidos de código por email y por IP.
- **Sesiones**: access token de vida corta + refresh token en una cookie `HttpOnly`, `Secure`, `SameSite`. Cerrar sesión revoca el refresh token.
- **Datos**: solo email, nombre (opcional) e idioma preferido; sin número de teléfono (D-34). Exportar y borrar la cuenta desde la app (GDPR); el borrado anonimiza al cliente sin tocar el ledger.

## Staff
- Email + contraseña (mínimo 12 caracteres, verificada contra contraseñas filtradas conocidas) o Google, y **2FA obligatorio para los admins de organización**.
- **Denegado por defecto** (D-18): todo endpoint requiere un permiso explícito; los roles son conjuntos de permisos configurados por organización (Q-15). Una organización siempre conserva al menos un admin. Un camarero solo ve su local.
- Las cuentas las crea un admin; no hay registro público para el staff.
- Bloqueo después de varios inicios de sesión fallidos; las sesiones del staff expiran por inactividad.

## Administrador de la plataforma
- Rol de super admin para el backoffice del proveedor, fuera de toda organización (D-18).
- 2FA obligatorio; cada acción queda en el audit log; acceso a los datos de una organización solo para soporte.

## Proveedor de identidad (Q-14)

OpenID Connect estándar, para que el backend no dependa de un único proveedor (D-17). Candidatos (precios y residencia de datos a verificar):

| Opción | Tipo | Ventajas | Desventajas |
|---|---|---|---|
| Keycloak | Open source, autohospedado | Sin costo de licencia, completo, inicio de sesión con Google, amplio soporte en Spring | Hay que operarlo, actualizarlo y respaldarlo |
| Zitadel | Open source, nube gestionada o autohospedado | Sin contraseña, inicio de sesión con Google, multi-tenant por diseño | Ecosistema más pequeño |
| Auth0 / Okta | Gestionado | Muy completo, bien documentado | El costo crece con los usuarios activos mensuales: caro con muchos clientes |
| Firebase Authentication | Gestionado | Bajo costo, inicio de sesión con Google, links por email | Ata el producto a Google Cloud |

**Decisión (D-29)**: Keycloak para el desarrollo y las primeras etapas; la elección se revisa antes de producción con precios reales.

### Cambio de proveedor de identidad
El diseño mantiene reemplazable al proveedor:
- El backend solo valida tokens estándar de OpenID Connect (emisor, audiencia, firma); cambiar de proveedor implica cambiar configuración, no código.
- Cada usuario tiene un identificador interno en la base de la plataforma, vinculado al subject del proveedor (`identity_link(user_id, provider, subject)`). Los roles, permisos y billeteras dependen del identificador interno, nunca del del proveedor.
- Los clientes inician sesión sin contraseña (código de un solo uso o Google), así que no hay contraseñas que migrar: en el nuevo proveedor se vuelven a vincular por email verificado o cuenta de Google.
- Personal con contraseña: se exportan los hashes si el nuevo proveedor puede importar ese algoritmo; si no, se fuerza un cambio de contraseña por email.
- La configuración de Keycloak vive en el repositorio, así que su equivalente en otro proveedor se puede reconstruir y revisar.
- Pasos de la migración: configurar el nuevo proveedor, operar ambos en paralelo durante un período corto, vincular a los usuarios existentes en su siguiente inicio de sesión y después cambiar el emisor que acepta el backend.

## Plataforma
- Cada request se limita a la organización del usuario en el servidor; el cliente nunca elige el `organization_id`.
- Códigos de QR y de canje: aleatorios, imposibles de adivinar, de un solo uso, con vencimiento corto.
- Las operaciones de puntos son idempotentes (D-21).
- Un test por endpoint verifica que los roles sin el permiso reciben `403` (D-18).
- Audit log de las acciones sensibles (ajustes de puntos, cambios de rol, validación de recompensas): quién, cuándo, desde dónde.
- Solo HTTPS; datos en reposo encriptados por el proveedor de hosting; hosting en la UE/EEE.
- Secrets solo en los secrets de GitHub/hosting; se rotan si quedan expuestos.
- Dependencias escaneadas en CI (Dependabot, CodeQL); los hallazgos high/critical bloquean el merge.

## Incidentes
- Una brecha de datos personales se reporta al restaurante afectado (el responsable del tratamiento) sin demora indebida, para que pueda notificar a Datatilsynet dentro de las 72 horas (GDPR art. 33).
- Cada incidente se registra en `docs/es/notes/` con qué ocurrió, el impacto y el fix.
