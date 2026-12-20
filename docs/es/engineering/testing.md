# Testing

[English](../../en/engineering/testing.md) · **Español**

| Nivel | Qué cubre | Frontend | Backend | Dónde se ejecuta |
|---|---|---|---|---|
| **Unitario** | Lógica pura: cálculo de puntos, formateo, validación, componentes aislados | Vitest + Testing Library | JUnit 5 + Mockito | cada PR |
| **Integración** | API + base de datos real: endpoints, transacciones, migraciones, aislamiento de tenants | — | Spring Boot Test + Testcontainers (PostgreSQL) | cada PR |
| **UI / end-to-end** | Navegador real contra la app completa | Playwright | — | smoke en cada PR; suite completa en staging |
| **Contrato de la API** | Cada endpoint contra `openapi.yaml`: códigos de estado y esquemas de respuesta | — | Colección de Postman generada a partir de OpenAPI, ejecutada con Newman | después del deploy a staging, antes del release |
| **Regresión** | Toda la suite E2E + todo lo anterior | | | después del deploy a staging, nightly, antes del release |

(Las herramientas de backend son las de Spring Boot, D-28. Se usa Vitest en lugar de Jest: la misma API, pero comparte la configuración de Vite.)

## Data factories para los tests (D-26)

Cada entidad tiene una factory que devuelve un objeto válido con valores falsos; cada test reemplaza solo lo que le importa:

```ts
// frontend/src/test/factories/customer.ts
export const customerFactory = (overrides: Partial<Customer> = {}): Customer => ({
  id: faker.string.uuid(),
  email: faker.internet.email(),
  preferredLocale: 'en',
  ...overrides,
});

const customer = customerFactory({ preferredLocale: 'nb' });
```

- Una factory por entidad, válida por defecto, en `src/test/factories/` (frontend) y en el paquete de tests equivalente del backend.
- Sin fixtures mutables compartidas: cada test crea sus propios datos.
- Las mismas factories cargan la base de datos local y alimentan la colección de Postman.

## Reglas
- Tests al lado del código (`*.test.ts(x)`; `src/test/java/...`). Tests E2E en `e2e/`.
- Cada bug fix viene con un test que falla sin el fix: así crece la suite de regresión.
- Cada feature lista sus casos de test en su doc de feature (`docs/es/features/`), y cada caso está cubierto en algún nivel.
- **Tests obligatorios**, sea cual sea la feature:
  - Aislamiento de tenants: una organización no puede leer ni cambiar los datos de otra.
  - Ledger: no se pueden acreditar puntos dos veces con el mismo código QR; las transacciones nunca se actualizan ni se borran.
  - Permisos: cada rol solo puede hacer lo que le corresponde.
  - i18n: cada clave existe en `en`, `nb`, `es` e `it`.
  - Idempotencia: repetir un request de escritura con la misma clave no cambia el resultado (D-21).
  - Matriz de autorización: cada endpoint deniega los roles que no están permitidos (D-18).
- Los tests E2E se ejecutan en al menos dos locales (`en` y `nb`) y en un viewport mobile para la app del cliente.
- La cobertura se reporta, no se exige; el objetivo es que las reglas de negocio estén 100% cubiertas por tests unitarios.
- Los datos de test son falsos. Nunca datos de producción.
