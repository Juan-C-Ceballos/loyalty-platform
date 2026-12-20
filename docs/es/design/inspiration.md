# Inspiración

[English](../../en/design/inspiration.md) · **Español**

Insumo para el design system. Las referencias son diseños de terceros y se guardan fuera del repositorio: no se copian, solo se toman las ideas de abajo. Objetivo (REQ-66): una app tranquila, cálida y apetitosa, cómoda de usar, que dé ganas de volver al local.

## Qué aporta cada referencia

| Referencia | Se toma | Se deja |
|---|---|---|
| Wireframes de fidelidad media de una app de marketplace | Arquitectura de la información: encabezado con saludo, búsqueda, tarjeta de promoción, grilla de productos con acción "agregar", detalle con galería, chips de categorías, filas de lista con miniatura y extracto, perfil con contadores y lista de ajustes, navegación inferior de 4 ítems | Carrito y checkout (fuera de alcance: solo consumo en el local) |
| App minimalista de tareas (acento oscuro) | Jerarquía tipográfica marcada, tarjetas grandes y redondeadas, carrusel horizontal de tarjetas, selector de días, línea de tiempo, acción central elevada en la navegación inferior, espacio en blanco generoso | Paleta oscura y monocromática |
| Flujo de registro paso a paso | Una pregunta por pantalla con indicador de pasos, ingreso numérico del código de un solo uso, tarjetas de opciones seleccionables, pantalla final de "listo", ilustraciones amigables | Paleta violeta saturada, pasos propios del fitness |
| Tienda de zapatillas | Fondo con degradado suave, banner de promoción con una sola acción, íconos de categorías, tarjetas con botones de favorito y agregar, botón principal redondeado | Verde saturado, selectores de talle y color |
| Concepto de cadena de cafeterías | Pantalla de bienvenida a todo color, fotografía de producto recortada, formas curvas, selector de cantidad | Elementos de marca corporativa |
| App de pedidos de café (paleta cálida) | **Referencia principal**: paleta crema y marrón, fotografía apetitosa, saludo "¿Qué le gustaría hoy?", banner de oferta, fila de populares, **tarjeta de recompensas con puntos y barra de progreso hasta la próxima recompensa**, tarjetas de recompensas con su costo en puntos, íconos de categorías, seguimiento por pasos | Seguimiento de delivery (fuera de alcance) |

## Dirección para el design system

- **Paleta**: cálida y tranquila. Fondos crema o blanco roto, un acento cálido (tonos terracota, oliva o café) y neutros suaves; colores saturados solo para estados. Los tokens v0 de `brand.md` (verde azulado frío) se reemplazan en el design system.
- **La comida primero**: fotografía grande de los platos y recompensas de cada tenant; áreas de imagen generosas en las tarjetas.
- **Formas**: radios grandes (16–24 px) en tarjetas y paneles, botones tipo píldora, sombras suaves en lugar de bordes.
- **Motivación para volver**: en el inicio, el saldo y una barra de progreso "faltan N puntos para la próxima recompensa"; una celebración breve y sutil al acreditar puntos (respetando el movimiento reducido).
- **Navegación**: navegación inferior de 4 ítems con un botón central elevado para **escanear el QR del consumo**, la acción principal de la app.
- **Onboarding**: un paso por pantalla con indicador de pasos; ingreso con código de un solo uso.
- **Tipografía**: una sans-serif amigable con pesos claros; números grandes para puntos y precios.
- **Estados**: skeletons en toda lista y tarjeta (D-15), estados vacíos con un mensaje breve y una acción.

## Pantallas cubiertas por las referencias

```mermaid
flowchart LR
  W["Bienvenida"] --> S["Ingreso con código"] --> H["Inicio: saldo, progreso, ofertas"]
  H --> Q["Escanear QR del consumo"] --> P["Puntos acreditados"]
  H --> R["Recompensas"] --> D["Detalle de recompensa"] --> C["Código de canje"]
  H --> Pr["Perfil e historial"]
```
