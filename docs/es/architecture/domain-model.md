# Modelo de dominio

[English](../../en/architecture/domain-model.md) · **Español**

## Jerarquía de tenants

```mermaid
flowchart TD
  O["Organización<br/>titular de la licencia, plan/suscripción"] --> B["Marca<br/>marca comercial de la organización"]
  B --> L["Local<br/>restaurante físico: se acumulan y canjean puntos"]
  P["Programa<br/>el club de puntos y sus reglas"] -. "locales adheridos<br/>(pueden ser de varias marcas; a futuro, de distintos dueños)" .-> L
```

Mantener **Program** separado de **Organization** permite que un grupo comparta puntos entre todas sus marcas y, más adelante, crear programas con locales de distintos dueños.

## Entidades

| Entidad (tabla) | Qué es | Notas |
|---|---|---|
| `organization` | Titular de la licencia | Plan, estado de la suscripción, moneda, locale por defecto, locales habilitados |
| `brand` | Marca comercial de la organización | El logo y los colores pueden reemplazar a los de la organización |
| `location` | Restaurante físico | Pertenece a una marca |
| `program` | El club de puntos | Puntos por unidad de moneda, vencimiento, niveles |
| `program_location` | Locales que participan en un programa | |
| `customer` | La persona, cuenta **global** | Inicia sesión con email o teléfono + código de un solo uso; locale preferido |
| `membership` | Cliente ↔ Programa | Una persona puede pertenecer a varios clubes; nivel actual |
| `purchase` | Registrada por el local | Monto, número de ticket, cajero, local |
| `purchase_token` | El código QR de una compra | Único, de un solo uso, vence en minutos |
| `points_transaction` | Ledger, **insert-only** | Tipo: earn, redeem, expire, adjust. Registra el local de origen |
| `reward` | Catálogo por local o programa | Costo en puntos, stock, vigencia, categoría (comida, merch); nombre y descripción traducibles |
| `redemption` | Un pedido de recompensa | Código con vencimiento; lo valida el cajero |
| `staff_user` + `role` | Personal | Admin de la organización, encargado del local, cajero |
| `settings` | Branding y reglas extra | Logo, colores, nombre del club (traducible), subdominio, reglas extra (p. ej. "puntos dobles los martes") |

## Reglas clave
- **Saldo = suma de transacciones**. No hay un campo de saldo que se sobrescriba: esto proporciona auditoría y vencimiento sin costo adicional (se puede cachear más adelante, pero el ledger es la fuente de verdad).
- **Origen de cada punto**: cada transacción registra el local donde se ganó, aunque al principio no se use. Es necesario para la liquidación entre locales (Q-06).
- **Multi-tenancy**: cada tabla de negocio tiene `organization_id` y cada consulta del dashboard filtra por ella. El cliente es global, pero sus membresías y transacciones pertenecen a un programa.
- **Contenido traducible**: el texto que cargan los tenants (nombres de recompensas, nombre del club) se guarda por locale (Q-10).

## El código QR
Un código QR fijo en la mesa no es válido (cualquiera puede escanearlo muchas veces). En cambio:
1. El cajero ingresa el monto → el backend crea un `purchase_token` aleatorio, de un solo uso, que vence en pocos minutos.
2. El cliente lo escanea e inicia sesión; en una sola transacción el backend marca el token como usado y crea la transacción de earn.
3. El canje funciona a la inversa: el cliente muestra su código de canje y el cajero lo valida.

## Arquitectura de alto nivel

```mermaid
flowchart LR
  C["PWA del cliente"] --> API["API backend"]
  S["Panel del staff"] --> API
  API --> DB[("PostgreSQL")]
```

- Frontend: una sola app React con dos áreas (cliente y dashboard).
- Backend: API REST (tecnología: Q-02).
- Base de datos: PostgreSQL 17 con migraciones versionadas; local en Docker, gestionada en staging/producción (D-09).
