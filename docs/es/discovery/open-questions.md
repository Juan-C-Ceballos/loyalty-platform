# Preguntas abiertas

[English](../../en/discovery/open-questions.md) · **Español**

Estado: `open` · `answered → D-NN`. Responsable: quién debe responder (`product` = product owner, `tech` = equipo técnico, `legal` = abogado/contador).

| ID | Pregunta | Responsable | Estado |
|---|---|---|---|
| Q-01 | ¿Nombre del producto? Debe funcionar en noruego y en inglés. **Postergada** por el equipo | product | open |
| Q-02 | Tecnología del backend: ¿Spring Boot o NestJS? Comparación en `architecture/backend.md` | tech | answered → D-28 |
| Q-03 | ¿Hosting? Debe estar en la UE/EEE | tech | open |
| Q-04 | ¿Los puntos vencen? ¿En cuánto tiempo? | product | answered → D-22 |
| Q-05 | ¿Cuántos puntos por unidad de moneda por defecto (por ejemplo, 1 punto cada 10 NOK)? Es el "tipo de cambio" entre el dinero gastado y los puntos | product | answered → D-33 |
| Q-06 | En un programa compartido por locales de distintos dueños, ¿quién paga una recompensa canjeada en otro local? No es necesario mientras un programa pertenezca a una sola organización (D-25) | product | open |
| Q-07 | Precio de la licencia: ¿por organización, por local, con una cuota de clientes? Opciones en `business/licensing-model.md`. **Postergada** por el equipo | product | open |
| Q-08 | Inicio de sesión del cliente: ¿email, teléfono o ambos? Los SMS tienen un costo en Noruega | product | answered → D-34 |
| Q-09 | ¿Un cliente puede ganar puntos en una compra sin estar registrado todavía (reclamarlos después)? | product | answered → D-44 |
| Q-10 | ¿Cómo se traduce el texto que escribe cada restaurante (nombres de recompensas, nombre del programa)? Opción A: una columna `jsonb` por texto con un valor por idioma (propuesta). Opción B: una tabla de traducciones aparte. Detalle en `architecture/i18n.md` | tech | open |
| Q-11 | ¿Quién escribe los términos para el cliente final: el proveedor (template) o cada restaurante? | legal | open |
| Q-12 | ¿Los puntos no canjeados deben figurar como una deuda en la contabilidad del restaurante (ingreso diferido) y afectan el IVA en Noruega? Define qué reportes debe ofrecer la plataforma | legal | open |
| Q-13 | Entidad legal del proveedor: ¿persona física o empresa, y en qué país? Es quien firma el contrato de licencia y el DPA | legal | open |
| Q-14 | Proveedor de identidad para el inicio de sesión (D-17): ¿servicio gestionado con residencia de datos en la UE o autohospedado? Candidatos en `engineering/security.md` | tech | answered → D-29 (review before production) |
| Q-15 | Permisos de cada rol del personal (D-18, D-35). Los tres roles están confirmados: administrador, gerente del local y camarero; una persona puede tener varios. **Pendiente de modelar**: qué puede hacer cada rol | product | open |
| Q-16 | Modelo de suscripción: planes, límites (locales, clientes), funcionalidades por plan y ajustes a medida por parte del administrador de la plataforma. **Pendiente de modelar** | product | open |
| Q-17 | ¿Las organizaciones deberían poder enviar emails promocionales a sus clientes? Requiere consentimiento de marketing (GDPR) | product | answered → D-37 |
| Q-18 | Proveedor de email transaccional (códigos de inicio de sesión, invitaciones del personal, soporte), con residencia de datos en la UE | tech | open |
| Q-19 | ¿Se necesitan niveles de cliente (por ejemplo, niveles plata y oro con más beneficios)? | product | answered → D-37 |
| Q-20 | Volumen del local piloto: 100–115 comensales por día en invierno y 180–200 en verano; se espera que se sume entre el 5 y el 10 %. Estimación en `notes/2026-12-20-pilot-volume.md` | product | answered (2026-12-24) |
| Q-21 | Design system: faltan tokens para radios grandes, sombras de elevación y fondos neutros cálidos (detectado al construir el prototipo v2, que usa múltiplos de `--radius` y bordes en su lugar) | tech | answered → D-30 |
| Q-22 | Vencimiento por defecto de los puntos en los programas nuevos: ¿a los cuántos meses, o nunca? Cada programa puede cambiarlo (D-22) | product | answered → D-36 |
| Q-23 | Modelo de entrega: ¿una plataforma compartida, o una instalación por cliente sobre infraestructura que paga el cliente? Comparación, recomendación y decisiones afectadas en `business/delivery-model.md`. **Bloquea** Q-03, Q-07 y Q-16 | product | open |
| Q-24 | Contrato de mantenimiento: qué cubre, cómo se cobra y qué ocurre si el cliente deja de pagar. Opciones en `business/delivery-model.md` | legal | open |
| Q-25 | Para la segunda versión (D-47). Niveles de cliente (REQ-95): cuántos, cómo se sube (puntos, visitas o gasto), en qué período, si un nivel se puede perder y qué beneficios tiene cada uno | product | open |
| Q-26 | Integración con el sistema de comandas actual del piloto (REQ-90): el sistema está identificado (`notes/2026-12-28-pilot-membership.md`); si tiene API, si envía los productos de cada ticket, si se puede agregar un código o enlace al ticket y qué permite su administrador. **En espera** hasta que el product owner hable con ese administrador | product | open |
| Q-27 | Vipps en el piloto (REQ-97): ¿para iniciar sesión, para pagar, o para identificar al cliente y sumar los puntos al pagar? | product | answered → D-39 |
| Q-28 | El product owner hizo un comentario sobre las múltiples billeteras del prototipo v2; falta recuperar su contenido. Relacionada con Q-23: con una instalación por cliente, las billeteras de distintos clientes no comparten app | product | open |
| Q-29 | Cuentas de los camareros (REQ-43): ¿una cuenta compartida, o una por camarero vinculada al número que cada uno ya tiene en el sistema de comandas? Se propone una por camarero: el audit log necesita saber quién hizo cada acción (D-18) | product | answered → D-40 |
| Q-30 | Reportes (REQ-22, REQ-44): con qué frecuencia y por qué canal los recibe el administrador, y de dónde sale el gasto publicitario para calcular el ROAS | product | open |
| Q-31 | El piloto solo necesita noruego e inglés. ¿El español y el italiano siguen como idiomas de lanzamiento (D-03), o esperan a que un cliente los pida? | product | answered → D-41 |
| Q-32 | Límite de compras que una cuenta puede reclamar después (D-44): ¿cuántas y en qué período? Se sugieren 5 por mes, configurable por programa | product | answered → D-55 |
| Q-33 | ¿Cashback (un porcentaje en dinero) en lugar de puntos, o cada programa elige? Cambiaría D-33, el canje y la contabilidad (Q-12). `notes/2026-12-28-cashback-idea.md` | product | answered → D-52 |
| Q-34 | Segunda forma de sumar: el camarero escanea o escribe un código del cliente y los puntos se acreditan en el momento. ¿Se agrega junto al código QR de la compra? | product | answered → D-45 |
| Q-35 | Confirmación de la compra (D-54): ¿se pide un nuevo código por email a partir de cierto monto? Sugerido: no en la primera versión. `notes/2026-12-28-customer-confirmation-and-survey.md` | product | open |
| Q-36 | Recompensas por local con una billetera compartida: ¿quién las crea y el stock se cuenta por local? `notes/2026-12-28-rewards-per-location.md` | product | answered → D-46 |
| Q-37 | Categorías de productos con vigencia y beneficios por producto: ¿qué objetivo del negocio guía la primera versión? Las reglas por producto dependen de Q-26. `notes/2026-12-28-goals-and-categories.md` | product | answered → D-47 |
| Q-38 | ¿Las compras de alcohol pueden sumar puntos o cashback en Noruega, y el alcohol puede ser una recompensa? Excluido hasta tener respuesta. `notes/2026-12-28-loyalty-programs-research.md` | legal | answered → D-49 |
| Q-39 | ¿Qué ocurre cuando se anula una compra cuyos puntos ya se gastaron? | product | open |
| Q-40 | Otros rubros (gimnasios, línea blanca, concesionarias, inmobiliarias): ¿un objetivo de la primera versión, o solo una condición para el diseño? `notes/2026-12-28-goals-and-categories.md` | product | answered → D-51 |
| Q-41 | ¿Cómo se promociona un producto o una categoría en la primera versión (D-47)? Sugerencia: una recompensa destacada con fechas, que no necesita integración. Un beneficio por comprar el producto necesita el sistema de comandas (Q-26, D-50) | product | answered → D-57 |
| Q-42 | Para la segunda versión (D-47). Beneficio por volver: ¿cuál, y dentro de cuántos días desde la visita anterior? | product | open |
| Q-43 | Recompensas de descuento (D-52): ¿los puntos se calculan sobre el monto pagado después del descuento (sugerido), se puede usar un solo descuento por compra (sugerido), y hay un monto máximo para los descuentos sobre todo el pedido? | product | answered → D-53 |
| Q-44 | ¿Cuándo se suma un cliente a un programa (D-25)? Sugerido: al confirmar la primera compra en uno de sus locales; la pantalla de confirmación nombra el programa y pide aceptar sus términos una sola vez. Si la primera vez es con el código del cliente (D-45), los términos se aceptan en la app antes de poder usar los puntos | product | open |
