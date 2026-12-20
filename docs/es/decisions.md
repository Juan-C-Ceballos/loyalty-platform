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
