# Requerimientos

[English](../../en/discovery/requirements.md) · **Español**

Estado: `draft` (propuesto, a revisar) · `agreed` (aprobado por el product owner) · `later` (no es MVP).

## Cliente

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-01 | Los clientes se registran e inician sesión con email o teléfono y un código de un solo uso, sin contraseña | draft |
| REQ-02 | Los clientes ganan puntos escaneando un código QR de un solo uso generado para su compra | draft |
| REQ-03 | Los clientes ven su saldo, nivel e historial de transacciones | draft |
| REQ-04 | Los clientes navegan las recompensas por local y categoría | draft |
| REQ-05 | Los clientes piden una recompensa y reciben un código de canje con vencimiento | draft |
| REQ-06 | Los clientes eligen el idioma de la app entre los habilitados por la organización | draft |
| REQ-07 | Los clientes pueden exportar y borrar sus datos | draft |

## Personal

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-20 | El cajero ingresa el monto y el número de ticket y obtiene un código QR de compra | draft |
| REQ-21 | El cajero valida códigos de canje | draft |
| REQ-22 | El cajero ve las transacciones del día de su local | draft |

## Admin de la organización

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-40 | Gestionar marcas y locales | draft |
| REQ-41 | Configurar el programa: ver [`../product/configuration.md`](../product/configuration.md) | draft |
| REQ-42 | Gestionar recompensas (costo en puntos, stock, vigencia, traducciones) | draft |
| REQ-43 | Gestionar usuarios del personal y roles | draft |
| REQ-44 | Reporte básico: puntos emitidos, canjeados, clientes activos | draft |

## Calidad de la interfaz

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-60 | La app es responsiva: mobile first para clientes, tablet y escritorio para el staff (D-15) | agreed |
| REQ-61 | Sin colores, tamaños ni duraciones escritos a mano: solo tokens de diseño (D-14) | agreed |
| REQ-62 | Sin texto visible escrito a mano: solo claves de i18n en `en`, `nb`, `es`, `it` (D-03) | agreed |
| REQ-63 | Transiciones suaves que respetan `prefers-reduced-motion` (D-15) | agreed |
| REQ-64 | Skeleton loading sin saltos de layout, y estados vacíos y de error (D-15) | agreed |
| REQ-65 | Accesibilidad WCAG 2.2 AA (D-14) | agreed |
| REQ-66 | Estilo visual tranquilo, cálido y apetitoso que incentive volver al local (`design/inspiration.md`) | agreed |

## Fuera del MVP

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-90 | Integración con el POS | later |
| REQ-91 | Liquidación entre locales de distintos dueños | later |
| REQ-92 | Promociones ("puntos dobles los martes") | later |
| REQ-93 | Delivery / take away | later |
