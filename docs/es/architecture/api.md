# API

[English](../../en/architecture/api.md) · **Español**

Reglas para la API del backend. Las herramientas específicas de la tecnología son las de Spring Boot (D-28).

## Contrato (D-20)

```mermaid
flowchart LR
  B["Código del backend"] --> O["openapi.yaml"]
  O --> T["Frontend: tipos, cliente, esquemas de validación"]
  O --> P["Colección de Postman con tests de contrato"]
  O --> S["Swagger UI: solo local y staging"]
```

- La descripción OpenAPI se genera a partir del código (springdoc-openapi) y se versiona como `backend/openapi.yaml`. El CI la regenera y falla si el archivo versionado difiere.
- **Swagger UI es privado**: se habilita solo en local y staging, detrás de inicio de sesión con una cuenta de administrador de la plataforma o de desarrollador; se deshabilita en producción.
- Cada endpoint declara su permiso (D-18); un test rechaza todo endpoint que no lo declare.

## Validación

Las reglas se escriben una sola vez, en el backend, y llegan al frontend a través del contrato:

1. El backend las declara en los objetos de request (Bean Validation): campos obligatorios, longitudes, rangos, patrones.
2. Aparecen en `openapi.yaml` como restricciones del esquema.
3. El frontend genera sus esquemas de validación a partir de él (por ejemplo Zod con orval) y los usa en cada formulario.

Formatos compartidos:

| Dato | Formato |
|---|---|
| Identificadores | UUID |
| Email | Dirección RFC 5322, guardada en minúsculas |
| Teléfono | E.164 (`+4712345678`) |
| Dinero | Entero en unidades menores (øre, centavos) más el código de moneda ISO 4217; nunca punto flotante |
| Puntos | Entero |
| Fechas y horas | ISO 8601 en UTC; se muestran en la zona horaria del local |
| Idioma | `en`, `nb`, `es`, `it` |

Los errores siguen RFC 9457 (`application/problem+json`) con un `code` estable (p. ej. `PURCHASE_TOKEN_EXPIRED`) que el frontend traduce.

## Idempotencia (D-21)

Los requests de escritura que mueven puntos llevan un header `Idempotency-Key` (un UUID que el cliente genera por acción y reutiliza en los reintentos).

```mermaid
sequenceDiagram
  participant App
  participant API
  participant DB
  App->>API: POST reclamar purchase token (Idempotency-Key: k1)
  API->>DB: Buscar la clave k1
  alt Clave ya procesada
    DB-->>API: Respuesta guardada
    API-->>App: Misma respuesta, sin puntos nuevos
  else Clave nueva
    API->>DB: Una transacción: marcar el token como usado, agregar el movimiento earn, guardar k1 y la respuesta
    API-->>App: Puntos acreditados
  end
```

- Las claves se guardan durante 24 horas junto con una huella del request; la misma clave con un request distinto se rechaza.
- Las restricciones de unicidad lo respaldan: un purchase token se puede usar una sola vez, y cada operación de origen produce un único movimiento del ledger.
- Dos requests simultáneos con la misma clave: el segundo espera o recibe un `409` y reintenta.

## Colección de Postman (D-20, D-26)

- Se genera a partir de `openapi.yaml` (por ejemplo con Portman), nunca se edita a mano; el CI la regenera cuando cambia el contrato.
- Tests de contrato por endpoint: códigos de estado, esquema de la respuesta, permiso denegado para los demás roles.
- Los datos de los requests provienen de las factories mediante pre-request scripts.
- Se ejecuta con Newman contra staging después de cada deploy; se puede usar desde Postman por cualquier persona con acceso.
