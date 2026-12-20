# Backend

[English](../../en/architecture/backend.md) · **Español**

API del producto en Java con Spring Boot (D-28); contrato, validación e idempotencia en `api.md`.

## Tecnología (Q-02, decidida en D-28)

| | Spring Boot (Java 21) | NestJS (TypeScript) |
|---|---|---|
| Lenguaje | Distinto del frontend | El mismo que el frontend |
| Transacciones y ledger | Muy maduro (`@Transactional`, JPA/JDBC) | Bueno (Prisma o TypeORM) |
| Validación de tokens OpenID Connect | Spring Security resource server, muy maduro | Passport, bueno |
| Generación de OpenAPI | springdoc-openapi | `@nestjs/swagger` |
| Validación | Bean Validation | class-validator o Zod |
| Tests de integración | JUnit + Testcontainers | Vitest + Testcontainers |
| Migraciones | Flyway | Prisma Migrate o Flyway |

**Decisión: Spring Boot (D-28).** Es la preferencia declarada del equipo y es especialmente sólido en lo que más importa aquí: transacciones de base de datos, seguridad y multi-tenancy. La principal ventaja de NestJS, un solo lenguaje para frontend y backend, queda cubierta en gran parte por el contrato OpenAPI (D-20): los tipos, el cliente y los esquemas de validación llegan al frontend generados, no escritos dos veces. NestJS es la mejor opción solo si el equipo prefiere trabajar en un único lenguaje.

Devuelve códigos de error en lugar de mensajes (el frontend los traduce) y usa message bundles (`messages_{en,nb,es,it}.properties`) solo para el texto que envía directamente, como los emails con el código de inicio de sesión. Ver `docs/es/architecture/i18n.md`.

Se crea en la fase de build (ver `docs/es/plan.md`).
