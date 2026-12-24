# Modelo de entrega

[English](../../en/business/delivery-model.md) · **Español**

**Propuesta en evaluación (Q-23).** El equipo considera un template implementado para cada cliente, que paga la infraestructura, en lugar de una plataforma compartida.

## Opciones

| | A. Plataforma compartida | B. Una instalación por cliente, mismo código | C. Una copia del código por cliente |
|---|---|---|---|
| Infraestructura | La paga el proveedor | La paga el cliente | La paga el cliente |
| Una corrección o mejora | Se publica una vez | Se publica una vez, se instala N veces | Se reescribe N veces |
| Diferencias entre clientes | Configuración | Configuración y módulos opcionales (Vipps, sistema de comandas) | Cambios libres en el código |
| Datos del cliente | Separados por `organization_id` | Físicamente separados | Físicamente separados |
| Trabajo por cliente nuevo | Bajo | Medio: instalar, monitorear, actualizar | Alto, y crece cada año |

**Recomendación: B, nunca C.** "Template" debe significar el mismo producto instalado varias veces, no una copia que se edita: con copias, cada cliente se convierte en un producto distinto para mantener. Las necesidades específicas se construyen como módulos opcionales que se activan por cliente ([integraciones](../architecture/integrations.md)).

La infraestructura de un restaurante es pequeña (~700–1.300 miembros, `notes/2026-12-20-pilot-volume.md`). El costo que crece con B es el **tiempo** dedicado a instalar, actualizar y monitorear cada instalación, por lo que debe formar parte del precio.

El piloto puede comenzar como una instalación propia tanto con A como con B, así que la elección final puede esperar hasta que haya un segundo cliente, siempre que `organization_id` siga en el modelo.

## Qué cambia con B

| Tema | Hoy | Con B |
|---|---|---|
| Billeteras (D-25, D-32) | Una app con billeteras de varias organizaciones | Cada cliente tiene su propia app; varias billeteras solo si ese cliente tiene varios programas |
| Backoffice y reportes de la plataforma (REQ-50, REQ-51) | Gestionar todas las organizaciones desde un lugar | No es posible como está diseñado; se reemplaza por un registro de instalaciones, versiones y contratos |
| Proveedor de identidad (D-29) | Un Keycloak | Uno por instalación, o uno compartido por el proveedor |
| Entornos (D-19) | Una producción | Una producción por cliente; instalación y actualizaciones automatizadas |
| Hosting (Q-03) | Cuenta del proveedor | Cuenta del cliente, con acceso para el proveedor |
| Suscripción (Q-16) | Planes con límites | Costo de implementación más contrato de mantenimiento |
| Protección de datos (`legal/README.md`) | El proveedor aloja los datos como encargado del tratamiento | Los aloja el cliente; el proveedor sigue siendo encargado cuando accede a los datos para dar soporte |

## Pago y mantenimiento (Q-24)
Si la infraestructura es del cliente, el proveedor no puede interrumpir el servicio apagándola. Lo que protege al proveedor es el contrato:

- **Costo de implementación** antes de la puesta en producción y **mantenimiento pagado por adelantado** (mensual o anual).
- El mantenimiento cubre actualizaciones, correcciones de seguridad, soporte y monitoreo. Sin pago, se detienen después de un aviso y un período de gracia.
- El derecho a usar el software es una licencia ligada al contrato; el código sigue siendo propiedad del proveedor (D-08).
- Si la licencia puede vencer en el software, el contrato lo indica, el cliente recibe un aviso previo y la exportación de datos sigue disponible. Nunca se incluye un apagado oculto: perjudica a los clientes finales que tienen puntos y genera un riesgo legal.
- El contrato también define la salida: exportación de datos, qué ocurre con los puntos pendientes y baja del acceso del proveedor.

Un abogado noruego debe revisar estos términos.
