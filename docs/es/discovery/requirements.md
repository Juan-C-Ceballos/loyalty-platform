# Requerimientos

[English](../../en/discovery/requirements.md) · **Español**

Estado: `draft` (propuesto, a revisar) · `agreed` (aprobado por el product owner) · `later` (no es MVP).

## Cliente

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-01 | Los clientes se registran e inician sesión con un código de un solo uso (email o teléfono, Q-08) o con Google, sin contraseña (D-17) | draft |
| REQ-02 | Los clientes ganan puntos escaneando un código QR de un solo uso generado para su compra | draft |
| REQ-03 | Los clientes ven su saldo por programa, el avance hacia la próxima recompensa y su historial de transacciones | draft |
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
| REQ-43 | Invitar o crear usuarios del personal y asignarles roles; una organización siempre conserva al menos un admin (D-18) | draft |
| REQ-44 | Reportes a nivel de organización y de local: puntos emitidos, canjeados y pendientes, clientes activos | draft |
| REQ-45 | Asignar a cada usuario del personal uno o más roles fijos (administrador, gerente del local, cajero), por local cuando corresponda (Q-15) | draft |
| REQ-46 | Asignar locales a programas: los puntos de un programa se usan solo en sus locales (D-25) | draft |
| REQ-47 | Configurar el tema: habilitar el tema oscuro y definir los colores de la marca (D-24) | draft |

## Administrador de la plataforma

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-50 | Backoffice para gestionar organizaciones, suscripciones y ajustes a medida de los planes (Q-16) | draft |
| REQ-51 | Reportes de toda la plataforma, entre organizaciones | draft |
| REQ-52 | Emails transaccionales: códigos de inicio de sesión, invitaciones del personal, notificaciones de soporte (Q-18) | draft |
| REQ-53 | Landing page pública que presenta el producto a los restaurantes | draft |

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
| REQ-67 | Temas claro y oscuro; el tema oscuro se ofrece a los clientes cuando la organización lo habilita (D-24) | agreed |

## Fuera del MVP

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-90 | Integración con el POS | later |
| REQ-91 | Liquidación entre locales de distintos dueños | later |
| REQ-92 | Promociones ("puntos dobles los martes") | later |
| REQ-93 | Delivery / take away | later |
| REQ-94 | Emails promocionales a los clientes (Q-17) | later |
| REQ-95 | Niveles de cliente (Q-19) | later |
| REQ-96 | Traducción automática sugerida de los textos del tenant a los demás idiomas habilitados | later |
