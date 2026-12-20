# Política de seguridad

[English](../../en/engineering/security.md) · **Español**

Borrador. Debe revisarse antes de la puesta en producción del primer cliente.

## Clientes (usuarios finales)
- **Inicio de sesión sin contraseña**: código de un solo uso por email o SMS (Q-08). 6 dígitos, válido 10 minutos, de un solo uso, máximo 5 intentos; después se requiere un código nuevo.
- **Rate limiting** en los pedidos de código por email/teléfono y por IP.
- **Sesiones**: access token de vida corta + refresh token en una cookie `HttpOnly`, `Secure`, `SameSite`. Cerrar sesión revoca el refresh token.
- **Datos**: solo email o teléfono, nombre (opcional) e idioma preferido. Exportar y borrar la cuenta desde la app (GDPR); el borrado anonimiza al cliente sin tocar el ledger.

## Staff
- Email + contraseña (mínimo 12 caracteres, verificada contra contraseñas filtradas conocidas) y **2FA obligatorio para los admins de organización**.
- Roles con mínimo privilegio: `org_admin`, `location_manager`, `cashier`. Un cajero solo ve su local.
- Las cuentas las crea un admin; no hay registro público para el staff.
- Bloqueo después de varios inicios de sesión fallidos; las sesiones del staff expiran por inactividad.

## Plataforma
- Cada request se limita a la organización del usuario en el servidor; el cliente nunca elige el `organization_id`.
- Códigos de QR y de canje: aleatorios, imposibles de adivinar, de un solo uso, con vencimiento corto.
- Audit log de las acciones sensibles (ajustes de puntos, cambios de rol, validación de recompensas): quién, cuándo, desde dónde.
- Solo HTTPS; datos en reposo encriptados por el proveedor de hosting; hosting en la UE/EEE.
- Secrets solo en los secrets de GitHub/hosting; se rotan si quedan expuestos.
- Dependencias escaneadas en CI (Dependabot, CodeQL); los hallazgos high/critical bloquean el merge.

## Incidentes
- Una brecha de datos personales se reporta al restaurante afectado (el responsable del tratamiento) sin demora indebida, para que pueda notificar a Datatilsynet dentro de las 72 horas (GDPR art. 33).
- Cada incidente se registra en `docs/es/notes/` con qué ocurrió, el impacto y el fix.
