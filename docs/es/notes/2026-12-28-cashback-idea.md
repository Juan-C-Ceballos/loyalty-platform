# Idea: cashback en lugar de puntos

[English](../../en/notes/2026-12-28-cashback-idea.md) · **Español**

> Decidido después: se mantienen los puntos (D-52); D-50.

Idea del responsable del proyecto, **a revisar**. Nada de lo que sigue está decidido.

- Siempre cashback, nunca puntos: el cliente recupera un porcentaje de la compra.
- El porcentaje puede aplicarse a un producto (el producto X devuelve x %, otro producto no devuelve nada), a toda la tienda en un momento dado, o variar entre locales.
- Promociones de productos y gestión de stock.
- Compatible con otros rubros (gimnasios, por ejemplo), no solo restaurantes.

## Qué afectaría

| Tema | Hoy | Con cashback |
|---|---|---|
| Unidad del saldo | Puntos, 1 cada 10 unidades de moneda (D-33) | Dinero, en la moneda de la organización (D-04) |
| Canje | Recompensas con costo en puntos (REQ-05, REQ-42) | A definir: descuento en la próxima compra, recompensas con precio en dinero, o ambos |
| Porcentaje por local o para toda la tienda | Una tasa por programa | Posible solo con el monto del ticket |
| Porcentaje por producto | No previsto | Necesita los productos de cada ticket: desde el sistema de comandas (Q-26, REQ-90) o cargados a mano |
| Promociones | Fuera del MVP (REQ-92) | Parte del núcleo |
| Stock | Solo de recompensas (REQ-42) | A definir: solo recompensas, o todos los productos |
| Contabilidad e impuestos | Abierto (Q-12) | La misma pregunta, más urgente: el saldo es un monto de dinero que se debe al cliente |
| Vocabulario | Camarero, solo consumo en el local | Términos genéricos para otros rubros |

Lo que se mantiene: el libro de movimientos de solo inserción, una billetera por programa (D-25), los códigos de un solo uso y la idempotencia (D-21).

## Por responder

1. ¿El cashback reemplaza a los puntos, o cada programa elige uno de los dos?
2. ¿Cómo gasta el cliente el saldo?
3. Si varios porcentajes aplican al mismo producto, ¿gana el más específico, el más alto, o se suman?
4. ¿El porcentaje por producto es necesario desde el inicio, dado que depende del sistema de comandas?
5. ¿La gestión de stock abarca la venta de productos? El sistema de comandas suele cubrirla.
6. ¿Los otros rubros son un objetivo de la primera versión, o solo una condición para el diseño?
