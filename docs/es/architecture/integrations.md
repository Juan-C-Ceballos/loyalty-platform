# Integraciones

[English](../../en/architecture/integrations.md) · **Español**

**Propuesta** para conectar los sistemas de cada cliente sin cambiar el producto (depende de Q-23).

## Idea
El núcleo no sabe qué sistema usa cada restaurante. Solo entiende sus propios mensajes, como "se registró un consumo". Un **adaptador** pequeño por cada sistema externo traduce hacia ese mensaje y desde él.

```mermaid
flowchart LR
  M["Carga manual del camarero"] --> P["Mensaje común:<br/>consumo registrado"]
  A["Sistema de comandas A"] --> AA["Adaptador A"] --> P
  B["Sistema de comandas B"] --> AB["Adaptador B"] --> P
  G["Cualquier otro sistema"] --> API["API pública de integración"] --> P
  P --> C["Núcleo: reglas, puntos, recompensas"]
```

El mensaje común es siempre el mismo: local, número de ticket, monto, moneda, camarero, hora y el identificador del consumo en el sistema externo.

## Cómo se conecta un cliente nuevo

| Caso | Qué se hace | Trabajo |
|---|---|---|
| No tiene sistema, o no se puede conectar | Carga manual; siempre disponible | Ninguno |
| Usa un sistema que ya tiene adaptador | Se activa y se configura el adaptador | Bajo |
| Su sistema puede llamar a una API | Envía el mensaje a la API de integración | Bajo para el proveedor; lo hace el otro sistema |
| Usa un sistema nuevo con API | Se escribe un adaptador nuevo, que luego se reutiliza con otros clientes | Se cotiza aparte |

## Reglas
- Los adaptadores viven en el mismo código, están desactivados por defecto y se activan por local, con sus credenciales en variables de entorno.
- Un adaptador solo traduce. Los puntos, los niveles y el vencimiento los calcula siempre el núcleo.
- Un consumo es único por sistema e identificador externo: recibirlo dos veces suma los puntos una sola vez (D-21).
- Si el sistema externo falla, el camarero siempre puede cargar el consumo a mano.
- Todos los adaptadores pasan los mismos tests de contrato, con respuestas simuladas del sistema externo.
- Si un pedido no entra en un adaptador ni en la configuración, o bien sirve a todos los clientes y entra en el producto, o bien se rechaza. El núcleo nunca contiene reglas de un cliente específico (D-05).

## Vipps (REQ-97, D-39)
Objetivo: sumar los puntos cuando el cliente paga con Vipps. Según la documentación pública, revisada el 2026-12-24:

- Los [pagos presenciales](https://developer.vippsmobilepay.com/docs/APIs/epayment-api/how-it-works/in-store/) se crean desde el sistema de caja, que identifica al cliente por su número de teléfono.
- En el [flujo de fidelización recomendado](https://developer.vippsmobilepay.com/docs/recommended-flows/loyalty-in-pos/), también es el sistema de caja el que registra la compra en la cuenta del miembro.
- No se encontró una notificación de Vipps que sume puntos directamente en un sistema de fidelización externo.

Consecuencias:
- Vipps depende de la integración con el sistema de comandas del piloto (Q-26); no es un atajo para evitarla.
- Vincular un pago con un miembro probablemente requiera el número de teléfono, que hoy no se recolecta (D-34). Sería opcional y con consentimiento.
- A confirmar con Vipps: disponibilidad del flujo de fidelización en Noruega y condiciones para un proveedor externo.
