# PLAN

[English](../en/plan.md) · **Español**

## Fase actual: Discovery

Objetivo: acordar los requerimientos del MVP con el product owner. El trabajo se hace en [`docs/es/discovery/`](discovery/README.md).

## Fases

1. **Discovery** ← ahora. Requerimientos `agreed`, preguntas abiertas del MVP respondidas.
2. **Definición del MVP**. Dividir los requerimientos acordados en etapas de construcción (un archivo por etapa, creado en ese momento).
3. **Construcción**.
4. **Piloto** con el primer cliente.

## Próximos pasos

- [ ] **Próximo: design system.** Insumos: `docs/es/design/inspiration.md`, D-15 y REQ-60 a REQ-66; el propietario del producto entrega el resto de las funcionalidades de interfaz. A partir de ellos se definen componentes, pantallas y tokens finales en `docs/es/design/design-system.md` (reemplaza los tokens v0 de `brand.md`).
- [x] Primera revisión enviada y respondida (`notes/2026-12-24-first-review-answers.md`).
- [ ] **Definir el modelo de entrega** (Q-23, `business/delivery-model.md`): afecta billeteras, backoffice, hosting y precio.
- [ ] Segunda ronda con el product owner: billeteras (Q-28), reportes (Q-30), y las ideas del 2026-12-28 (Q-35, Q-39).
- [x] Pantallas del camarero rediseñadas para teléfono en el prototipo v3 (D-38). Los comentarios sobre las billeteras siguen pendientes (Q-28).
- [ ] En espera: sistema de comandas del piloto (Q-26), hasta consultar a su administrador.
- [ ] **Pendiente de modelar**: roles y permisos del personal (Q-15) y planes de suscripción (Q-16), antes de la fase de construcción.
- [ ] Crear una dirección de email general para el proyecto (tests, notificaciones de soporte); tarea del propietario.
- [ ] Landing page para presentar el producto (REQ-53).
- [x] Backend: Spring Boot (D-28).
- [x] Proveedor de identidad: Keycloak por ahora (D-29).
- [ ] **Antes de producción**: revisar el proveedor de identidad con precios reales (mantener Keycloak o migrar, D-29).
- [ ] Responder Q-03 (hosting) antes de la fase de construcción. El detalle del despliegue (contenedores, entornos) se diseña con la primera etapa de construcción, que despliega un esqueleto mínimo en staging; no se deja para el final.
- [ ] Elegir un nombre de producto (Q-01, postergada).
- [x] Repositorio de GitHub creado y subido (`main`, `develop`).
- [x] Aplicar `docs/es/engineering/github-setup.md` (sección "Ahora").
- [x] Agregar `docs` como status check obligatorio (`docs/es/engineering/github-setup.md`).
- [x] Agregar `pr-title` como status check obligatorio cuando el workflow se haya ejecutado (`docs/es/engineering/github-setup.md`).
- [ ] Hacer revisar por un hablante nativo las columnas `nb` e `it` de `docs/es/glossary.md`.

## Registro

<!-- Lo más reciente primero: ### YYYY-MM-DD · qué ocurrió -->

### 2026-12-28
- Prototipos navegables v3: cliente, camarero y panel (`design/prototype.md`).
- Redondeo hacia arriba, un solo cliente por compra y reclamo posterior con un código (D-42 a D-44; D-23 reemplazada).
- Código del cliente, recompensas por local, objetivos de la primera versión, encuesta como módulo, alcohol excluido y stock de productos fuera de alcance (D-45 a D-51). Se mantienen los puntos y las recompensas pueden ser descuentos, que aplica el restaurante (D-52, D-53). El cliente confirma la compra (D-54). Sin límite de reclamos; en su lugar, un reporte (D-55). Cada recompensa se canjea por separado (D-56). Los productos se promocionan con una recompensa en oferta (D-57). El cliente se une a un programa en la app antes de sumar (D-58). Solo el administrador crea locales y programas (D-59).
- Roles de los colaboradores en el repositorio, `product` y `developer`, con las skills `set-role` y `save-work` (D-60). Todavía sin probar en una sesión real.
- Ideas registradas como notas y preguntas abiertas (Q-32 a Q-44): cashback, código del cliente, confirmación y encuesta, recompensas por local, categorías y objetivos, otros rubros, sistema de socios del piloto. Investigación sobre programas de millas.

### 2026-12-24
- Primera revisión respondida: rol de camarero, vencimiento a 24 meses, emails promocionales y niveles en el MVP, pantallas del camarero mobile first (D-35 a D-38); 12 requerimientos acordados.
- Preguntas nuevas Q-23 a Q-31; modelo de entrega por cliente en evaluación. Q-27, Q-29 y Q-31 respondidas (D-39 a D-41); propuesta de integraciones.

### 2026-12-20
- Estructura del repositorio, inglés en todo, enfoque de i18n, docs de discovery, borradores de configuración y legales.
- Nombre de trabajo `loyalty-platform`; locales de lanzamiento en, nb, es, it; políticas de ingeniería (`docs/es/engineering/`) y template de doc de feature.
- Decisión de base de datos (D-09), sin atribución de IA en los commits, docs bilingües en `docs/en/` y `docs/es/` (D-10).
- Diagramas solo en Mermaid (D-12); repositorio preparado para sesiones de trabajo: skills, configuración compartida, verificación de docs en el CI, glosario (D-13).
- Guía de marca con tokens v0 y skill `brand` (D-14); design system agendado como próximo paso.
- Reglas de calidad de la interfaz (D-15, REQ-60 a REQ-66), tokens de movimiento y breakpoints, análisis de inspiración.
- Changelog generado con git-cliff y check `pr-title` (D-16).
- Ronda 2 de discovery: inicio de sesión, autorización, entornos, contrato de la API, idempotencia, temas, billeteras, factories, escala (D-17 a D-27; Q-04 y Q-09 respondidas). Backend: Spring Boot (D-28). Estimación del volumen del piloto (`notes/2026-12-20-pilot-volume.md`). Proveedor de identidad: Keycloak, con revisión antes de producción (D-29). Mapa de entidades, prototipo v2 y primera página de revisión; ronda de comentarios: marca v0.1, barra lateral, billeteras apiladas, propuesta de roles fijos (D-30 a D-32). Respuestas: 1 punto cada 10 (D-33), ingreso por email sin SMS (D-34); Q-01 y Q-07 postergadas.
