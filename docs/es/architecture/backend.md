# Backend

[English](../../en/architecture/backend.md) · **Español**

API del producto. Tecnología pendiente de Q-02 (`docs/es/discovery/open-questions.md`); candidata: Java 21 + Spring Boot 3 + PostgreSQL + Flyway.

Devuelve códigos de error en lugar de mensajes (el frontend los traduce) y usa message bundles (`messages_{en,nb,es,it}.properties`) solo para el texto que envía directamente, como los emails con el código de inicio de sesión. Ver `docs/es/architecture/i18n.md`.

Se crea en la fase de build (ver `docs/es/plan.md`).
