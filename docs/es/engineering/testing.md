# Testing

[English](../../en/engineering/testing.md) · **Español**

| Nivel | Qué cubre | Frontend | Backend | Dónde se ejecuta |
|---|---|---|---|---|
| **Unitario** | Lógica pura: cálculo de puntos, formateo, validación, componentes aislados | Vitest + Testing Library | JUnit 5 + Mockito | cada PR |
| **Integración** | API + base de datos real: endpoints, transacciones, migraciones, aislamiento de tenants | — | Spring Boot Test + Testcontainers (PostgreSQL) | cada PR |
| **UI / end-to-end** | Navegador real contra la app completa | Playwright | — | smoke en cada PR; suite completa en staging |
| **Regresión** | Toda la suite E2E + todo lo anterior | | | después del deploy a staging, nightly, antes del release |

(Las herramientas de backend asumen Spring Boot, Q-02.)

## Reglas
- Tests al lado del código (`*.test.ts(x)`; `src/test/java/...`). Tests E2E en `e2e/`.
- Cada bug fix viene con un test que falla sin el fix: así crece la suite de regresión.
- Cada feature lista sus casos de test en su doc de feature (`docs/es/features/`), y cada caso está cubierto en algún nivel.
- **Tests obligatorios**, sea cual sea la feature:
  - Aislamiento de tenants: una organización no puede leer ni cambiar los datos de otra.
  - Ledger: no se pueden acreditar puntos dos veces con el mismo código QR; las transacciones nunca se actualizan ni se borran.
  - Permisos: cada rol solo puede hacer lo que le corresponde.
  - i18n: cada clave existe en `en`, `nb`, `es` e `it`.
- Los tests E2E se ejecutan en al menos dos locales (`en` y `nb`) y en un viewport mobile para la app del cliente.
- La cobertura se reporta, no se exige; el objetivo es que las reglas de negocio estén 100% cubiertas por tests unitarios.
- Los datos de test son falsos. Nunca datos de producción.
