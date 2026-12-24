# FEAT-NN · Nombre

[English](../../en/features/_template.md) · **Español**

- **Estado**: draft
- **Requerimientos**: REQ-…
- **Roles**: cliente / camarero / encargado de local / admin de organización

## Objetivo
Una o dos oraciones: quién lo necesita y por qué.

## Flujo
```mermaid
sequenceDiagram
  actor Customer as Cliente
  Customer->>App: …
```

## Reglas de negocio
- …

## Pantallas
Referencia al prototipo y estados: cargando, vacío, error, éxito.

## Datos y API
- Tablas / columnas agregadas o modificadas (con `organization_id`).
- Endpoints: `METHOD /path` → respuesta, códigos de error.

## Configuración
Parámetros que la afectan (ver `docs/es/product/configuration.md`).

## Traducciones
Claves i18n nuevas (namespace + clave). Escritas en `en`, `nb`, `es`, `it`.

## Seguridad y privacidad
Quién puede hacerlo, qué datos personales toca, qué va al audit log.

## Casos de test
| # | Caso | Nivel (unit / integration / e2e) |
|---|---|---|
| 1 | … | … |

## Preguntas abiertas
Link a `Q-NN` en `docs/es/discovery/open-questions.md`.
