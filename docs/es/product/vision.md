# Visión

[English](../../en/product/vision.md) · **Español**

## Qué es
Una plataforma de fidelización de clientes para restaurantes, vendida como **licencia**. Los clientes finales ganan puntos comiendo en el local y los canjean en el restaurante por comida, merchandising, etc.

## Quién la compra
- Un restaurante individual.
- Una franquicia.
- Un grupo gastronómico con varias marcas, que puede compartir un mismo programa de puntos entre todas.

## Principios
- **Licencia, no desarrollo a medida**: todo lo que varía es configuración ([`configuration.md`](configuration.md)).
- **Multimercado**: Noruega primero (noruego/inglés, NOK, GDPR), más idiomas y monedas sin cambios de código.
- **Solo consumo en el local**, sin integración con el POS en el MVP: el camarero ingresa el monto.
- **Solo web**: PWA instalable, sin tiendas de apps.

## Flujos principales
1. **Ganar**: el camarero ingresa el monto → código de un solo uso, mostrado como QR y texto → el cliente lo escanea, o lo ingresa después en la página (D-44) → se acreditan los puntos.
2. **Canjear**: el cliente elige una recompensa → código de canje con vencimiento → el camarero lo valida → se descuentan puntos y stock.

Lo que el sistema debe hacer, ítem por ítem: [`../discovery/requirements.md`](../discovery/requirements.md).
