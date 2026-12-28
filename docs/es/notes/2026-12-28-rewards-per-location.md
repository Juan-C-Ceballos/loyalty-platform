# Idea: recompensas por local con una billetera compartida

[English](../../en/notes/2026-12-28-rewards-per-location.md) · **Español**

> Decidido después: D-46.

Idea del responsable del proyecto, **a revisar**: cada local puede tener sus propias recompensas, aunque varios locales compartan la misma billetera.

- El saldo se comparte entre los locales del programa (D-25); el catálogo no necesariamente.
- Una recompensa de un local se canjea solo en ese local. Una recompensa del programa se canjea en cualquiera de sus locales.
- Encaja con lo ya escrito: las recompensas pueden definirse por local o por programa (`product/configuration.md`) y los clientes las navegan por local (REQ-04).
- A ajustar si se aprueba: el mapa de entidades de `architecture/domain-model.md` vincula la recompensa solo con su programa; también necesita un local opcional.

## Por responder

1. ¿Quién crea las recompensas de un local: su gerente o solo el administrador de la organización (Q-15)?
2. ¿El stock de las recompensas del programa se cuenta por local?
3. ¿Los reportes muestran los puntos ganados en un local y gastados en otro? El costo de la recompensa recae en el local que la entrega.
