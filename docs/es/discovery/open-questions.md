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
| Q-09 | ¿Un cliente puede ganar puntos en una compra sin estar registrado todavía (reclamarlos después)? | product | answered → D-23 |
| Q-10 | ¿Cómo se traduce el texto que escribe cada restaurante (nombres de recompensas, nombre del club)? Opción A: una columna `jsonb` por texto con un valor por idioma (propuesta). Opción B: una tabla de traducciones aparte. Detalle en `architecture/i18n.md` | tech | open |
| Q-11 | ¿Quién escribe los términos para el cliente final: el proveedor (template) o cada restaurante? | legal | open |
| Q-12 | ¿Los puntos no canjeados deben figurar como una deuda en la contabilidad del restaurante (ingreso diferido) y afectan el IVA en Noruega? Define qué reportes debe ofrecer la plataforma | legal | open |
| Q-13 | Entidad legal del proveedor: ¿persona física o empresa, y en qué país? Es quien firma el contrato de licencia y el DPA | legal | open |
| Q-14 | Proveedor de identidad para el inicio de sesión (D-17): ¿servicio gestionado con residencia de datos en la UE o autohospedado? Candidatos en `engineering/security.md` | tech | answered → D-29 (review before production) |
| Q-15 | Roles y permisos del personal (D-18). Propuesta del equipo: tres roles fijos con permisos definidos (administrador, gerente del local, cajero), cada uno para un área distinta; el administrador decide qué roles tiene cada persona (uno o varios). No se prevén roles a medida. **Pendiente de modelar** con más conocimiento del dominio | product | open |
| Q-16 | Modelo de suscripción: planes, límites (locales, clientes), funcionalidades por plan y ajustes a medida por parte del administrador de la plataforma. **Pendiente de modelar** | product | open |
| Q-17 | ¿Las organizaciones deberían poder enviar emails promocionales a sus clientes? Requiere consentimiento de marketing (GDPR). Todavía no se ha conversado con el product owner | product | open |
| Q-18 | Proveedor de email transaccional (códigos de inicio de sesión, invitaciones del personal, soporte), con residencia de datos en la UE | tech | open |
| Q-19 | ¿Se necesitan niveles de cliente (por ejemplo, niveles plata y oro con más beneficios)? Propuesta: no en el MVP (REQ-95) | product | open |
| Q-20 | Dato parcial: el local piloto hace unas 300 pizzas por día además de otros platos (estimación en `notes/2026-12-20-pilot-volume.md`). Falta saber: ¿incluyen takeaway y delivery, cuántos tickets por día hay y qué proporción de comensales se espera que se sume al club? Valida la escala (D-27) y la cuota de clientes de la licencia (Q-07) | product | open |
| Q-21 | Design system: faltan tokens para radios grandes, sombras de elevación y fondos neutros cálidos (detectado al construir el prototipo v2, que usa múltiplos de `--radius` y bordes en su lugar) | tech | answered → D-30 |
| Q-22 | Vencimiento por defecto de los puntos en los programas nuevos: ¿a los cuántos meses, o nunca? Cada programa puede cambiarlo (D-22) | product | open |
