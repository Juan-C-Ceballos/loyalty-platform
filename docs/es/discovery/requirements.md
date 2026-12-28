# Requerimientos

[English](../../en/discovery/requirements.md) · **Español**

Estado: `draft` (propuesto, a revisar) · `agreed` (aprobado por el product owner) · `later` (no es MVP).

## Cliente

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-01 | Los clientes se registran e inician sesión con un código de un solo uso enviado por email o con Google, sin contraseña (D-17, D-34) | agreed |
| REQ-02 | Los clientes ganan puntos escaneando un código QR de un solo uso generado para su compra | agreed |
| REQ-03 | Los clientes ven su saldo por programa, el avance hacia la próxima recompensa y su historial de transacciones | agreed |
| REQ-04 | Los clientes navegan las recompensas por local y categoría | agreed |
| REQ-05 | Los clientes piden una recompensa y reciben un código de canje con vencimiento | agreed |
| REQ-06 | Los clientes eligen el idioma de la app entre los habilitados por la organización (el piloto habilita noruego e inglés) | agreed |
| REQ-07 | Los clientes pueden exportar y borrar sus datos | agreed |
| REQ-08 | Los clientes reclaman una compra después ingresando su código, dentro del plazo que define el programa (D-44) | draft |
| REQ-09 | Los clientes pueden responder una encuesta breve de satisfacción después de cada compra que suma puntos, si la organización la activa; preguntas y frecuencia configurables (D-48) | draft |
| REQ-11 | Los clientes revisan la compra (local, monto, puntos, cuenta) y la confirman antes de recibir los puntos, o la rechazan (D-54) | draft |
| REQ-12 | Los clientes se unen a un programa en la app, aceptando sus términos una sola vez, antes de sumar puntos en él (D-58) | draft |

## Personal

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-20 | El camarero obtiene el código QR de compra desde un teléfono. El product owner pide que el monto llegue del sistema de comandas al cerrar la mesa (Q-26); sin esa integración, el camarero ingresa el monto y el número de ticket | draft |
| REQ-21 | El camarero valida códigos de canje | agreed |
| REQ-22 | El camarero ve las transacciones del día de su local, y el administrador recibe reportes frecuentes (Q-30) | draft |
| REQ-23 | El camarero acredita puntos escaneando o escribiendo el código del cliente (D-45) | draft |
| REQ-24 | Al validar una recompensa de descuento, el camarero ve el porcentaje y sobre qué se aplica, y lo aplica a mano en el sistema de comandas (D-52) | draft |

## Admin de la organización

| ID | Requerimiento | Estado |
|---|---|---|
| REQ-40 | Gestionar marcas y locales, incluso crearlos; solo el administrador (D-59), con asesoramiento del proveedor durante la puesta en marcha | draft |
| REQ-41 | Crear programas y configurarlos; solo el administrador (D-59), con asesoramiento del proveedor durante la puesta en marcha: ver [`../product/configuration.md`](../product/configuration.md) | draft |
| REQ-42 | Gestionar recompensas (costo en puntos, stock, vigencia, traducciones) | agreed |
| REQ-43 | Invitar o crear usuarios del personal y asignarles roles; una organización siempre conserva al menos un admin (D-18). Cada camarero tiene su propia cuenta, que puede guardar su número en el sistema de comandas (D-40) | draft |
| REQ-44 | Reportes a nivel de organización y de local: puntos emitidos, canjeados, pendientes y por vencer (próximos 30, 60 y 90 días), clientes activos, costo de las recompensas, nuevos clientes frecuentes, tiempo promedio hasta el canje y ROAS (Q-30) | draft |
| REQ-45 | Asignar a cada usuario del personal uno o más roles fijos (administrador, gerente del local, camarero), por local cuando corresponda (D-35, Q-15) | draft |
| REQ-46 | Asignar locales a programas: los puntos de un programa se usan solo en sus locales (D-25) | agreed |
| REQ-47 | Configurar el tema: habilitar el tema oscuro y definir los colores de la marca (D-24) | agreed |
| REQ-48 | El administrador y el gerente del local crean recompensas de un local, con stock opcional por local; los reportes muestran los puntos ganados en un local y gastados en otro (D-46) | draft |
| REQ-49 | Poner una recompensa en oferta entre dos fechas: menos puntos y primera en la lista, para un producto o una categoría (D-57) | draft |
| REQ-54 | El gerente del local ve un reporte de las cuentas con muchas compras reclamadas después (D-55) | draft |
| REQ-94 | Enviar emails promocionales a los clientes que dieron su consentimiento de marketing, con opción de baja en cada email (D-37) | agreed |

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
| REQ-60 | La app es responsiva: mobile first para clientes y camareros, tablet y escritorio para gerentes y administradores (D-15, D-38) | agreed |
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
| REQ-90 | Integración con el sistema de comandas o POS; para el piloto, ver Q-26 | later |
| REQ-91 | Liquidación entre locales de distintos dueños | later |
| REQ-92 | Promociones ("puntos dobles los martes") | later |
| REQ-93 | Delivery / take away | later |
| REQ-10 | Los clientes reciben un beneficio por volver dentro de un plazo; segunda versión (D-47, Q-42) | later |
| REQ-95 | Los clientes tienen un nivel con sus propios beneficios; segunda versión (D-47, Q-25) | later |
| REQ-96 | Traducción automática sugerida de los textos del tenant a los demás idiomas habilitados | later |
| REQ-97 | Sumar los puntos cuando el cliente paga con Vipps (D-39); depende de REQ-90 | later |
