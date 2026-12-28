# Decisiones

[English](../en/decisions.md) · **Español**

Solo decisiones cerradas. Los temas abiertos están en [`discovery/open-questions.md`](discovery/open-questions.md). Los números nunca se reutilizan; para revertir una decisión, se agrega una nueva que la reemplace.

### D-01 · Monorepo
2026-12-20. Un solo repositorio con `frontend/`, `backend/`, `docs/es/` y `design/`. Se puede dividir más adelante.

### D-02 · Inglés en todo
2026-12-20. El producto se orienta primero a Noruega y después a otros mercados: código, base de datos, docs y nombres de archivo en inglés. El texto que ve el usuario siempre pasa por i18n.

### D-03 · i18n del frontend con react-i18next
2026-12-20. `i18next` + `react-i18next`, archivos JSON por locale; montos y fechas con `Intl`. Locales de lanzamiento: `en` (fallback), `nb`, `es`, `it`, traducidos feature por feature durante el desarrollo. Es la opción más usada en React y sus archivos son fáciles de entregar a un traductor.

### D-04 · Una moneda por organización
2026-12-20. Cada organización trabaja en una sola moneda (p. ej. NOK), definida en el onboarding. Sin multimoneda: los montos que se ingresan en la caja siempre están en esa moneda, y cualquier conversión para un cliente que paga en otra moneda se realiza fuera de la app (tarjeta/terminal de pago).

### D-05 · Producto genérico, el piloto como un cliente más
2026-12-20. Los docs y el código describen el producto en general. El cliente piloto es solo la primera organización configurada; únicamente se menciona en `docs/es/notes/`.

### D-06 · Nombre de trabajo `loyalty-platform`
2026-12-20. Nombre de la carpeta y del repositorio hasta que se elija el nombre del producto (Q-01).

### D-07 · Políticas de ingeniería
2026-12-20. Git flow con `main`/`develop`, Conventional Commits, squash a `develop`, releases con SemVer; GitHub Actions con staging en `develop` y producción en `main` tras aprobación manual; tests unitarios + de integración + E2E con regresión completa antes de cada release; un doc por feature. Detalles en `docs/es/engineering/`.

### D-08 · Repositorio público, licencia propietaria
2026-12-20. El repositorio es público para que GitHub aplique los rulesets de branches en el plan gratuito. Visible no es open source: `LICENSE` se reserva todos los derechos. Nunca commitear secretos, datos reales de clientes, precios ni contratos: las cotizaciones van en `docs/private/quotes/` (ignorado por git).

### D-09 · PostgreSQL estándar, base alojada que se cambia por variables de entorno
2026-12-20. Desarrollo y tests usan PostgreSQL 17 en Docker (misma versión mayor que la alojada). Staging y producción usan un PostgreSQL gestionado (Supabase es el candidato, región UE, Q-03), al que se accede solo con `DB_URL`, `DB_USER` y `DB_PASSWORD`. La app usa Supabase **solo como host de Postgres**: sin Supabase Auth, políticas RLS ni SDK de cliente, de modo que la base pueda trasladarse a cualquier proveedor. Los cambios de esquema van solo por las migraciones del backend, nunca a mano en el dashboard de Supabase.

### D-10 · Documentación bilingüe (inglés + español)
2026-12-20. Refina D-02 para los docs: los docs viven en dos carpetas espejo, `docs/en/` (inglés, fuente de verdad) y `docs/es/` (español), con las mismas subcarpetas y nombres de archivo, actualizadas juntas en el mismo commit. El equipo trabaja en español; la versión en inglés es para clientes y futuros colaboradores. Código, identificadores y nombres de archivo quedan en inglés. Solo en inglés: el `README.md` raíz, `CLAUDE.md`, los README cortos de las carpetas de código y diseño, templates de `.github/`, `LICENSE`.

### D-11 · Tono impersonal y formal
2026-12-20. La app y la documentación usan un tono impersonal y formal en todos los idiomas: sin expresiones coloquiales, sin modismos y sin dirigirse al lector cuando una forma impersonal alcanza ("Escanear el código", "Puntos acreditados", "El cajero valida el código"). Cuando es inevitable dirigirse al usuario: `en` "you", `es` "usted", `it` "Lei", `nb` "du" (la única forma estándar en el noruego actual). El español es neutro, no regional. Detalle en `architecture/i18n.md`.

### D-12 · Diagramas solo en Mermaid
2026-12-20. Todo diagrama (funcional o técnico) se escribe en Mermaid dentro del documento Markdown al que pertenece, en `docs/en/` y `docs/es/` con las etiquetas traducidas. No se usan otras herramientas de diagramas ni archivos de imagen para diagramas. Motivos: es texto que se revisa en los diffs y que GitHub y las páginas HTML de revisión muestran como diagrama. Los diagramas grandes se dividen en varios más chicos.

### D-13 · Repositorio preparado para sesiones de trabajo con Claude
2026-12-20. Las sesiones parten de `CLAUDE.md` y `docs/en/plan.md` y leen solo `docs/en/` como contexto. La configuración compartida está en `.claude/settings.json` (permisos, sin atribución de IA y sin lectura del bundle del prototipo). Los flujos repetibles son skills en `.claude/skills/` (`new-feature`, `new-decision`, `close-session`, `review-page`). `scripts/check-docs.py` verifica el espejo de los documentos y los links, en local y en el job `docs` del CI. `docs/es/glossary.md` fija un término por concepto. Las páginas de revisión para el product owner están en `docs/reviews/`, solo en español.

### D-14 · Marca en dos capas, solo con tokens
> Ampliada por D-24 (temas y colores del tenant).

2026-12-20. La plataforma tiene su propia marca (tokens fijos para neutros, estados, tipografía y espaciado) y cada tenant puede reemplazar solo el color principal y el logo en la app del cliente, sujeto a un contraste de 4,5:1. Toda página HTML y toda pantalla usan los tokens de `design/brand.md`, nunca valores escritos a mano. Los tokens v0 son provisorios hasta que se defina el design system.

### D-15 · Reglas de calidad de la interfaz
2026-12-20. Toda pantalla de la app cumple estas reglas (REQ-60 a REQ-66):
- **Responsiva**, mobile first para la app del cliente, con los breakpoints de `design/brand.md`. El panel del staff funciona desde el ancho de una tablet en adelante.
- **Sin valores visuales escritos a mano** (colores, tamaños, espaciado, radios, duraciones): solo tokens (D-14).
- **Sin texto escrito a mano**: solo claves de i18n (D-03).
- **Animaciones suaves**: transiciones cortas sobre `transform` y `opacity`, con los tokens de movimiento; se reducen o eliminan cuando el usuario activa `prefers-reduced-motion`.
- **Skeleton loading** para el contenido que se carga desde la API, con el mismo layout que el contenido final (sin saltos de layout), y estados vacíos y de error explícitos.
- **Estilo visual tranquilo, cálido y apetitoso**, que invite a los clientes a volver; dirección y referencias en `design/inspiration.md`.

### D-16 · Changelog generado, títulos de pull request validados
2026-12-20. Dos registros separados: el **registro** de `plan.md` sigue las sesiones de trabajo (solo las últimas cinco entradas; las anteriores pasan a `log-archive.md`), y **`CHANGELOG.md`** sigue los cambios del producto por versión. El changelog nunca se escribe a mano: en cada release se genera con git-cliff (`cliff.toml`) a partir de los commits del squash, cuyos mensajes son los títulos de los pull requests. El check obligatorio `pr-title` rechaza todo pull request cuyo título no sea un Conventional Commit, así el changelog siempre sale bien formado. Se descartó un check que obligue a editar el changelog en cada pull request: todos los pull requests chocarían en las mismas líneas y la información se escribiría dos veces.

### D-17 · Inicio de sesión con un proveedor externo de OpenID Connect
2026-12-20. El inicio de sesión se delega a un proveedor de identidad que implementa OpenID Connect (un estándar de la industria); la plataforma no guarda contraseñas ni construye el inicio de sesión desde cero. Clientes: código de un solo uso y Google. Personal: email y contraseña con 2FA, o Google. El backend solo valida los tokens del proveedor, por lo que el proveedor puede reemplazarse. Qué proveedor: Q-14.

### D-18 · Autorización denegada por defecto
2026-12-20. El proveedor de identidad indica quién es el usuario; lo que el usuario puede hacer se guarda en la base de datos de la plataforma. Todo endpoint está denegado salvo que la matriz de permisos lo permita explícitamente para un permiso. Los roles son conjuntos de permisos por organización (roles predefinidos más roles a medida, Q-15). Una organización siempre conserva al menos un admin. El rol de administrador de la plataforma está fuera de toda organización y es el único que actúa entre organizaciones, con 2FA y audit log.

### D-19 · Entornos y sus bases de datos
2026-12-20. Cuatro entornos, cada uno con su propia base de datos y las mismas migraciones:

| Entorno | Base de datos | Datos |
|---|---|---|
| Local | PostgreSQL en Docker en la máquina del desarrollador | Datos falsos de las factories (D-26); se reinician a voluntad |
| CI | PostgreSQL temporal por ejecución de tests (Testcontainers), descartado al terminar | Los crea cada test |
| Staging | Hospedado, desplegado desde `develop` | Solo datos falsos |
| Producción | Hospedado, desplegado desde `main` | Datos reales; solo aquí |

Local nunca es producción, y los datos reales nunca salen de producción.

### D-20 · Contrato de la API con OpenAPI
2026-12-20. El backend genera una descripción OpenAPI de cada endpoint, versionada como `openapi.yaml`; el CI falla si está desactualizada. Swagger UI se habilita solo en local y staging, detrás de inicio de sesión, y nunca en producción. El mismo archivo genera los tipos del frontend, el cliente de la API y los esquemas de validación, y la colección de Postman con tests de contrato. Detalle en `architecture/api.md`.

### D-21 · Operaciones de escritura idempotentes
2026-12-20. Toda operación que acredita, canjea o ajusta puntos es idempotente: repetirla (reintento de red, doble toque, timeout) tiene el mismo efecto que realizarla una vez. Mecanismos: un header `Idempotency-Key` guardado junto con la respuesta, restricciones de unicidad (un purchase token se usa una sola vez; un movimiento del ledger por operación de origen) y una única transacción de base de datos. Detalle en `architecture/api.md`.

### D-22 · Vencimiento de puntos configurable por programa
2026-12-20. Responde Q-04. Cada programa define si los puntos vencen y después de cuántos meses; los programas nuevos toman el valor por defecto de la organización. Como los puntos pertenecen a un programa, un local que necesita reglas distintas usa su propio programa.

### D-23 · No se acreditan puntos sin cuenta
2026-12-20. Responde Q-09. Los puntos se acreditan solo a un cliente con sesión iniciada que escanea el QR de la compra antes de que venza; las compras no se pueden reclamar después.

**Reemplazada por D-44.**

### D-24 · Temas claro y oscuro
2026-12-20. Toda app admite un tema claro y uno oscuro construidos con los mismos tokens (`design/brand.md`). Cada organización decide si sus clientes ven el selector de tema, y define su logo y sus colores principal y secundario; cada color pasa el control de contraste en ambos temas; de lo contrario, la plataforma lo ajusta. Amplía D-14.

### D-25 · Una billetera por programa
2026-12-20. Un cliente tiene una cuenta global y una membresía (billetera) por programa. Los puntos ganados en un programa solo se pueden usar en los locales de ese programa. Cada organización decide qué locales comparten un programa: un programa para todos (puntos compartidos) o varios (billeteras separadas). Responde en parte Q-06: la liquidación solo es necesaria si alguna vez un programa mezcla dueños.

### D-26 · Data factories para los tests
2026-12-20. Los tests construyen sus datos con factories: funciones que crean objetos válidos con valores falsos y aceptan reemplazos para cada caso. Las mismas factories sirven para los tests unitarios, de integración y end-to-end, y cargan la base de datos local. Herramientas del frontend: Vitest (compatible con Jest, nativo de Vite), Testing Library y Playwright. La colección de Postman generada a partir de OpenAPI ejecuta tests de contrato con datos de las factories (D-20).

### D-27 · Escala objetivo
2026-12-20. El modelo y la arquitectura se dimensionan para unos 50 restaurantes de un grupo: del orden de 100.000 clientes y algunos millones de movimientos del ledger por año (supuesto a validar con el product owner). Los índices y un saldo cacheado por membresía, reconstruido a partir del ledger, se prevén desde el inicio; sin sharding ni microservicios.

### D-28 · Backend con Spring Boot
2026-12-20. Responde Q-02. El backend usa Java (versión LTS vigente) con Spring Boot: Spring Security como resource server de OpenID Connect, migraciones con Flyway, springdoc-openapi, Bean Validation, JUnit y Testcontainers. Motivos en `architecture/backend.md`.

### D-29 · Keycloak como proveedor de identidad, con revisión antes de producción
2026-12-20. Responde Q-14 por ahora. El desarrollo y las primeras etapas usan Keycloak: un contenedor junto a PostgreSQL, con su configuración (realm, aplicaciones, roles, inicio de sesión con Google) versionada en el repositorio. Antes de pasar a producción se revisa la elección: mantener Keycloak (y operarlo) o pasar a un servicio gestionado, comparando precios reales para los usuarios activos mensuales esperados. El diseño mantiene posible esa migración (`engineering/security.md`, "Cambio de proveedor de identidad").

### D-30 · Tokens de marca v0.1
2026-12-20. Responde Q-21. La primera paleta fue descartada. La v0.1 adopta neutros cálidos (fondos blanco roto y arena), un principal verde salvia y un secundario terracota para la plataforma, radios grandes (`--radius-lg`, `--radius-xl`) y dos niveles de sombra. Cada tipo de movimiento de puntos tiene su propio color (puntos ganados, canje, vencimiento, ajuste), siempre junto con un ícono y una etiqueta. Las barras de desplazamiento son finas y usan el color principal. Todos los pares superan 4,5:1 en ambos temas. Sigue siendo provisoria hasta el design system.

### D-31 · Navegación con barra lateral compactable
2026-12-20. Todo panel web (caja, panel de la organización, backoffice de la plataforma) usa una barra lateral que se compacta a íconos; la elección se recuerda. La app del cliente usa navegación inferior con un botón central de escaneo en teléfonos y la misma barra lateral compactable desde el breakpoint `md`.

### D-32 · Billeteras apiladas y tema de la billetera activa
2026-12-20. En la app del cliente las billeteras son tarjetas apiladas; al cambiar, la siguiente pasa al frente. El tema de la organización dueña de la billetera activa se aplica a toda la app: colores principal y secundario, logo y un tinte sutil de fondo derivado del color principal.

### D-33 · Tasa de acumulación por defecto: 1 punto cada 10 unidades de moneda
2026-12-20. Responde Q-05. Los programas nuevos otorgan 1 punto cada 10 unidades de la moneda de la organización (1 punto cada 10 NOK en Noruega). Cada organización puede cambiarla por programa.

### D-34 · Ingreso de clientes por email, sin SMS
2026-12-20. Responde Q-08. Los clientes ingresan con un código de un solo uso enviado por email, o con Google. Sin SMS: agrega un costo por mensaje y el número de teléfono no es necesario. El teléfono no se recolecta.

### D-35 · Roles del personal: administrador, gerente del local y camarero
2026-12-24. El product owner confirma que tres roles alcanzan y que quien trata con el cliente es el **camarero**. `waiter` reemplaza a `cashier` en todas partes. Los permisos exactos de cada rol siguen abiertos (Q-15).

### D-36 · Vencimiento por defecto de los puntos: 24 meses
2026-12-24. Responde Q-22. Los programas nuevos comienzan con un vencimiento de 24 meses; el product owner también considera 18. Cada programa puede cambiarlo (D-22).

### D-37 · Emails promocionales y niveles de cliente en el MVP
2026-12-24. Responde Q-17 y Q-19: el product owner quiere ambos desde el inicio. Los emails promocionales se envían solo a clientes que dieron su consentimiento de marketing, y todo email permite darse de baja (GDPR). Las reglas de los niveles están abiertas (Q-25). Las promociones automáticas, como los puntos dobles, siguen fuera del MVP (REQ-92).

**Los niveles pasan a la segunda versión: ver D-47.**

### D-38 · Pantallas del camarero, mobile first
2026-12-24. En el piloto, el camarero hace todo en un único dispositivo móvil. Las pantallas para sumar puntos y validar canjes se diseñan primero para teléfono. Amplía D-15 y D-31, que las ubicaban en un panel para tablet o escritorio; gerentes y administradores conservan el panel web.

### D-39 · Vipps para sumar puntos al pagar
2026-12-24. Responde Q-27. El propósito de la integración con Vipps es sumar los puntos cuando el cliente paga, no iniciar sesión. Queda fuera del MVP: depende de la integración con el sistema de comandas (Q-26). Hallazgos en `architecture/integrations.md`.

### D-40 · Una cuenta por camarero
2026-12-24. Responde Q-29. Cada camarero tiene su propia cuenta, así cada acción queda atribuida a una persona en el audit log. La cuenta puede guardar el número que el camarero tiene en el sistema de comandas.

### D-41 · Se mantienen los cuatro idiomas de lanzamiento
2026-12-24. Responde Q-31. Confirma D-03: `en`, `nb`, `es` e `it` desde el inicio. Cada organización habilita los que necesita; el piloto habilita noruego e inglés.

### D-42 · Los puntos se redondean hacia arriba
2026-12-28. Cuando el monto no da un número entero de puntos, el resultado se redondea hacia arriba: 645 NOK a 1 punto cada 10 suman 65 puntos. Complementa D-33.

### D-43 · Una compra, un solo cliente
2026-12-28. Los puntos de una compra se acreditan completos a un único cliente, una sola vez. Nunca se dividen, aunque varios clientes compartan la mesa.

### D-44 · Las compras se pueden reclamar después con un código
2026-12-28. Reemplaza D-23 y responde de nuevo Q-09. En los momentos de mucha clientela, el cliente no debería tener que escanear ni registrarse en la mesa: puede llevarse el código de la compra e ingresarlo después en la página. Los puntos se siguen acreditando solo a un cliente con sesión iniciada.

- El código es aleatorio y de un solo uso. El número de ticket no alcanza: suele ser correlativo y se puede adivinar.
- El plazo para reclamar se define por programa; 1 mes por defecto.
- No hay un límite de reclamos por cuenta; un reporte muestra las cuentas con muchos reclamos (D-55).
- Los puntos vencen contando desde la compra, no desde el reclamo.

Las tarjetas preimpresas con un código se evaluaron y se descartaron.

### D-45 · El camarero puede acreditar puntos con el código del cliente
2026-12-28. Responde Q-34. Segunda forma de sumar, junto al código QR de la compra: el cliente muestra un código de identificación (QR y texto), el camarero lo escanea o lo escribe, ingresa monto y ticket, y los puntos se acreditan en el momento. El código solo sirve para sumar, nunca para canjear. El camarero ve a qué cliente corresponde y el cliente recibe un aviso.

### D-46 · Recompensas por local con una billetera compartida
2026-12-28. Responde Q-36. Un local puede tener recompensas propias aunque comparta la billetera con otros; se canjean solo allí. Las pueden crear el administrador de la organización y el gerente del local. El stock se cuenta por local: la misma gorra puede estar disponible en uno y agotada en otro. Los reportes muestran los puntos ganados en un local y gastados en otro.

### D-47 · Objetivos de la primera versión; niveles en la segunda
2026-12-28. Responde Q-37. La primera versión apunta a dos objetivos: que el cliente vuelva, y promocionar productos o categorías de productos. Los niveles pasan a la segunda versión, diseñados a partir del comportamiento real de los clientes; esto cambia la parte de D-37 que los ubicaba en el MVP. El product owner está de acuerdo con el cambio. En la primera versión el cliente vuelve por los puntos y las recompensas en sí; un beneficio adicional por volver dentro de un plazo también espera a la segunda versión (Q-42). Cómo se promociona un producto: D-57.

### D-48 · La encuesta es un módulo opcional
2026-12-28. Responde parte de Q-35. Cada organización puede activar o desactivar la encuesta de satisfacción. Por defecto aparece después de cada compra que suma puntos, porque pregunta por ese servicio puntual; la frecuencia es configurable. Los puntos nunca dependen de responder.

Cada organización escribe sus propias preguntas, tantas como necesite. En cada pregunta elige si lleva una escala del 1 al 5 y si lleva un campo de texto, opcional u obligatorio.

Cada organización elige también si las respuestas son anónimas o muestran al cliente. El cliente ve cuál de las dos se aplica antes de responder.

### D-49 · El alcohol queda excluido
2026-12-28. Responde Q-38. El alcohol no suma puntos ni se ofrece como recompensa. Sin integración con el sistema de comandas, el camarero ingresa el monto sin alcohol. La plataforma no puede detectar el alcohol dentro de un monto, así que cumplirlo es responsabilidad del restaurante, y el contrato de licencia debe indicarlo. Se puede revisar con asesoramiento legal.

### D-50 · El stock de productos y los beneficios por producto son del sistema de comandas
2026-12-28. La plataforma no gestiona el stock de los productos a la venta ni calcula un porcentaje por producto vendido: ese es el rol del sistema de comandas. Gestiona solo el stock de sus recompensas, y ese stock es opcional: una gorra tiene unidades, un plato que se prepara en el momento no.

### D-51 · Otros rubros son una condición del diseño, no un objetivo
2026-12-28. Responde Q-40. La primera versión es solo para restaurantes. Se construye de modo que otros eventos, como la asistencia a un gimnasio, puedan sumar puntos más adelante sin rehacerla. No se agrega ahora ninguna pantalla ni función para otros rubros.

### D-52 · Se mantienen los puntos; una recompensa puede ser un descuento
2026-12-28. Responde Q-33. El programa usa puntos, no cashback. Además de un artículo, una recompensa puede ser un descuento que el cliente obtiene con puntos: un porcentaje sobre todo el pedido o sobre un producto, hasta el 100 % (un producto gratis). El restaurante elige el porcentaje. El camarero valida el canje y aplica el descuento a mano en el sistema de comandas, así que no hace falta integración. Cómo se aplica es gestión del restaurante (D-53).

### D-53 · La aplicación de un descuento es gestión del restaurante
2026-12-28. Responde Q-43. La parte de la plataforma termina cuando se valida el canje. Los puntos se calculan sobre el monto final del ticket, con o sin descuento. Si los descuentos se combinan, si tienen un máximo, cómo se deja fuera el alcohol y si el personal aplica el correcto son asuntos del restaurante y de su sistema de comandas. La plataforma no define reglas ni controles para eso.

### D-54 · El cliente confirma la compra antes de recibir los puntos
2026-12-28. Responde parte de Q-35. Después de escanear el código QR, o de ingresar el código más tarde, el cliente ve el local, el monto, los puntos y la cuenta, y confirma. Recién entonces se acreditan los puntos y el código queda usado. Con "No es mi compra" no se acredita nada y el código sigue vigente hasta que venza. Cuando el camarero escanea el código del cliente (D-45) no hay confirmación: los puntos se acreditan en el momento y el cliente recibe un aviso.

El cliente que confirma no tiene que ser quien pagó: puede pagar otra persona, y los puntos van a la cuenta que confirma.

### D-55 · Sin límite de reclamos por cuenta; en su lugar, un reporte
2026-12-28. Responde Q-32 y cambia el límite definido en D-44. Reclamar después es una forma normal de sumar en los momentos de mucha clientela, así que un límite perjudicaría a los clientes frecuentes. El código aleatorio de un solo uso y el plazo para reclamar ya lo protegen. El riesgo que queda es que alguien del personal use códigos que nadie reclamó: el gerente del local ve un reporte de las cuentas con muchos reclamos. Ninguna cuenta se bloquea de forma automática.

### D-56 · Cada recompensa canjeada es una transacción separada
2026-12-28. Un cliente que quiere varias recompensas las pide de a una. Cada una tiene su propio código de canje, su propia validación del camarero y su propio movimiento en el ledger, así que una puede vencer o rechazarse sin afectar a las demás.

La plataforma no tiene reglas ni configuración sobre la combinación de recompensas. Si se pueden usar varias en una misma visita lo define cada restaurante, fuera de la plataforma; esto extiende D-53 a todas las recompensas.

### D-57 · Los productos se promocionan con una recompensa en oferta
2026-12-28. Responde Q-41. En la primera versión, un producto o una categoría se promociona con una recompensa en oferta: entre dos fechas cuesta menos puntos y aparece primero en la lista, por ejemplo un postre por 60 puntos en lugar de 100. Puede ser un artículo o un descuento (D-52) y no necesita integración. Un beneficio por comprar el producto espera a la integración con el sistema de comandas (Q-26).

### D-58 · El cliente se une a un programa en la app antes de sumar
2026-12-28. Responde Q-44. El cliente se une a un programa con un paso explícito en la app: la app muestra el programa y sus términos, y el cliente los acepta una sola vez. Recién entonces existe la billetera y puede recibir puntos. Una compra nunca suma por sí sola a un cliente a un programa.

A quien escanea o reclama una compra de un programa al que todavía no se unió se le pide unirse primero; el código sigue vigente hasta que venza (D-44), así que la compra no se pierde. Con el código del cliente (D-45), el camarero ve que el cliente no se unió y no se acreditan puntos; se usa en su lugar el código QR de la compra.

### D-59 · Solo el administrador crea locales y programas
2026-12-28. Responde parte de Q-15. El administrador de la organización crea y edita locales y programas desde el panel, sin aprobación del proveedor. El gerente del local y el camarero no pueden hacerlo. Un programa sin locales no se muestra a los clientes. Cuando un local pasa a otro programa, los puntos ya otorgados quedan en el anterior. Sigue abierto si un plan de suscripción limita la cantidad de locales (Q-16).

### D-60 · Roles de los colaboradores en el repositorio
2026-12-28. Cada copia del repositorio tiene un rol. `product` es para quienes definen el producto y no programan: Claude habla sin términos de git, se ocupa de guardar y enviar a revisión, y solo puede modificar documentación y prototipos. `developer` tiene acceso completo. El rol se guarda en cada computadora, nunca en el repositorio. Los permisos evitan accidentes; la barrera es el pull request en GitHub, que mergea el dueño (`engineering/collaborator-roles.md`).
