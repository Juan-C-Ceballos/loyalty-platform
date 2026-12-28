# Modelo de dominio

[English](../../en/architecture/domain-model.md) · **Español**

## Jerarquía de tenants

```mermaid
flowchart TD
  O["Organización<br/>titular de la licencia, plan/suscripción"] --> B["Marca<br/>marca comercial de la organización"]
  B --> L["Local<br/>restaurante físico: se acumulan y canjean puntos"]
  P["Programa<br/>el programa de puntos y sus reglas"] -. "locales adheridos<br/>(pueden ser de varias marcas; a futuro, de distintos dueños)" .-> L
```

Mantener **Program** separado de **Organization** permite que un grupo comparta puntos entre todas sus marcas y, más adelante, crear programas con locales de distintos dueños.

## Mapa de entidades

Cómo se lee: cada flecha va desde la entidad que guarda la referencia (la clave foránea) hacia la entidad a la que apunta, igual que en las tablas. `N : 1` significa "muchos de la izquierda pertenecen a uno de la derecha" (por ejemplo, muchas membresías pertenecen a un programa: `membership.program_id`); `N : N` necesita una tabla intermedia.

```mermaid
flowchart TD
  ADM["Administrador de la plataforma<br/>Personal del proveedor, fuera de las organizaciones"]
  ORG["Organización<br/>Titular de la licencia"]
  SUB["Suscripción<br/>Plan y límites de la organización"]
  BRA["Marca<br/>Marca comercial"]
  LOC["Local<br/>Restaurante físico"]
  PRO["Programa<br/>Programa de puntos y sus reglas"]
  REW["Recompensa<br/>Artículo que se obtiene con puntos"]
  STA["Usuario del personal<br/>Empleado de la organización"]
  ROL["Rol<br/>Administrador, gerente del local o camarero"]
  CUS["Cliente<br/>Persona con una cuenta global"]
  MEM["Membresía (billetera)<br/>Puntos del cliente en un programa"]
  PUR["Consumo<br/>Cuenta registrada en la caja"]
  TOK["QR del consumo<br/>Código de un solo uso de un consumo"]
  RED["Canje<br/>Pedido de una recompensa con un código"]
  TRX["Movimiento de puntos<br/>Entrada del libro: acumulación, canje, vencimiento, ajuste"]

  ADM -. "administra" .-> ORG
  SUB -- "1 : 1" --> ORG
  BRA -- "N : 1" --> ORG
  LOC -- "N : 1" --> BRA
  PRO -- "N : 1" --> ORG
  PRO -- "N : N" --- LOC
  REW -- "N : 1" --> PRO
  STA -- "N : 1" --> ORG
  STA -- "N : N" --- ROL
  MEM -- "N : 1" --> CUS
  MEM -- "N : 1" --> PRO
  PUR -- "N : 1" --> LOC
  TOK -- "1 : 1" --> PUR
  RED -- "N : 1" --> MEM
  RED -- "N : 1" --> REW
  TRX -- "N : 1" --> MEM
  TRX -- "0..1 : 1 puntos ganados" --> PUR
  TRX -- "1 : 1 canje" --> RED
```

## Entidades

| Entidad (tabla) | Qué es | Notas |
|---|---|---|
| `organization` | Titular de la licencia | Moneda, locale por defecto, locales habilitados, configuración del tema |
| `subscription` + `plan` | El plan de la organización | Límites y funcionalidades por plan; ajustes a medida por parte del administrador de la plataforma (Q-16, pendiente de modelar) |
| `brand` | Marca comercial de la organización | El logo y los colores pueden reemplazar a los de la organización |
| `location` | Restaurante físico | Pertenece a una marca |
| `program` | El programa de puntos | Puntos por unidad de moneda, vencimiento (D-22) |
| `program_location` | Locales que participan en un programa | |
| `customer` | La persona, cuenta **global** | Inicia sesión con un código de un solo uso por email o con Google (D-34); locale preferido; código de identificación, solo para sumar (D-45) |
| `membership` | Cliente ↔ Programa: la **billetera** del cliente en ese programa | Una persona puede tener varias billeteras; los puntos se usan solo en los locales del programa (D-25); se crea cuando el cliente se une, antes de sumar (D-58) |
| `purchase` | Registrada por el local | Monto, número de ticket, camarero, local |
| `purchase_token` | El código de una compra, mostrado como QR y como texto | Aleatorio, de un solo uso; válido durante el plazo de reclamo del programa (D-44). Un solo cliente por compra (D-43) |
| `points_transaction` | Ledger, **insert-only** | Tipo: earn, redeem, expire, adjust. Registra el local de origen |
| `reward` | Catálogo por local o programa | Tipo: artículo o descuento (porcentaje, sobre el pedido o un producto; D-52). Local opcional (D-46). Costo en puntos, stock opcional por local (D-50), oferta (costo en puntos y fechas, D-57), vigencia, categoría (comida, merch); nombre y descripción traducibles |
| `redemption` | Un pedido de recompensa | Código con vencimiento; lo valida el camarero |
| `staff_user` | Personal de una organización | Invitado o creado por un admin; inicia sesión a través del proveedor de identidad (D-17) |
| `role` + `permission` | Roles fijos (administrador, gerente del local, camarero), cada uno con permisos definidos; un usuario puede tener varios (`staff_role`, por local cuando corresponda) | Denegado por defecto; al menos un administrador por organización (D-18, Q-15, pendiente de modelar) |
| `platform_admin` | Personal del proveedor (super admin) | Fuera de toda organización; backoffice y reportes de la plataforma (D-18) |
| `identity_link` | Vínculo entre un usuario interno y el subject del proveedor de identidad | Mantiene reemplazable al proveedor (D-29) |
| `idempotency_key` | Clave, huella del request y respuesta guardada de los requests de escritura | Hace seguros los reintentos (D-21) |
| `settings` | Branding y reglas extra | Logo, colores, nombre del programa (traducible), subdominio, reglas extra (p. ej. "puntos dobles los martes") |

## Reglas clave
- **Saldo = suma de transacciones**. No hay un campo de saldo que se sobrescriba: esto proporciona auditoría y vencimiento sin costo adicional (se puede cachear más adelante, pero el ledger es la fuente de verdad).
- **Origen de cada punto**: cada transacción registra el local donde se ganó, aunque al principio no se use. Es necesario para los reportes y, si alguna vez un programa mezcla dueños, para la liquidación (Q-06).
- **Billeteras**: una membresía por cliente y programa; el saldo de una billetera es la suma de sus transacciones (D-25).
- **Idempotencia**: acreditar, canjear y ajustar puntos se puede reintentar de forma segura (D-21).
- **Escala**: unos 50 restaurantes, del orden de 100.000 clientes y algunos millones de movimientos del ledger por año; ledger indexado y saldo cacheado por membresía (D-27).
- **Multi-tenancy**: cada tabla de negocio tiene `organization_id` y cada consulta del dashboard filtra por ella. El cliente es global, pero sus membresías y transacciones pertenecen a un programa.
- **Contenido traducible**: el texto que cargan los tenants (nombres de recompensas, nombre del programa) se guarda por locale (Q-10).

## El código QR
Un código QR fijo en la mesa no es válido (cualquiera puede escanearlo muchas veces). En cambio:
1. El camarero ingresa el monto → el backend crea un `purchase_token` aleatorio, de un solo uso, válido durante el plazo de reclamo del programa (1 mes por defecto, D-44).
2. El cliente lo escanea, o lo ingresa después en la página, inicia sesión, se une al programa si todavía no es miembro (D-58) y confirma la compra (D-54); en una sola transacción de base de datos el backend marca el token como usado y agrega un movimiento del ledger de tipo `earn` (los puntos acreditados). Escanearlo de nuevo no tiene efecto: el token ya está usado (D-21).
3. El canje funciona a la inversa: el cliente muestra su código de canje y el camarero lo valida.

## Arquitectura de alto nivel

```mermaid
flowchart LR
  C["PWA del cliente"] --> API["API backend"]
  S["Panel del staff"] --> API
  A["Backoffice de la plataforma"] --> API
  C -.-> IdP["Proveedor de identidad (OIDC)"]
  S -.-> IdP
  A -.-> IdP
  API --> DB[("PostgreSQL")]
  API --> M["Servicio de email"]
```

- Frontend: una sola app React con dos áreas (cliente y dashboard).
- Backend: API REST descrita con OpenAPI (Spring Boot, D-28; contrato: `api.md`).
- Inicio de sesión: proveedor de identidad externo con OpenID Connect (D-17); autorización en el backend (D-18).
- Base de datos: PostgreSQL 17 con migraciones versionadas; local en Docker, gestionada en staging/producción (D-09).
