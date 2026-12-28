# Roles de los colaboradores

[English](../../en/engineering/collaborator-roles.md) · **Español**

Quién trabaja en el repositorio y qué le permite Claude a cada persona (D-60). No son los roles del personal dentro del producto (D-35).

| Rol | Para | Puede modificar | Cómo habla Claude |
|---|---|---|---|
| `product` | Quienes definen el producto y no programan | `docs/`, `design/` | Lenguaje simple, sin términos de git |
| `developer` | Quienes programan | Todo | Normal |

## Primeros pasos para el rol de producto

1. Crear una cuenta de GitHub y aceptar la invitación al repositorio.
2. Instalar Git y la aplicación de escritorio de Claude. Python es opcional: ejecuta los controles de la documentación.
3. Abrir Claude en la pestaña Code y pedir: "Clonar https://github.com/Juan-C-Ceballos/loyalty-platform y abrirlo".
4. En la carpeta del proyecto, escribir `/set-role` y elegir **ideas, documentos y prototipos**.
5. Abrir una sesión nueva en la misma carpeta. Desde ahí alcanza con decir qué se necesita:
   - "Tengo una idea: una recompensa en el cumpleaños del cliente"
   - "Cambiar a dos meses el plazo para reclamar una compra"
   - "Hacer un prototipo de la pantalla donde el cliente ve sus recompensas"
   - "Guardar lo que hicimos": Claude prepara una propuesta y el dueño del repositorio la revisa

## Cómo funciona

| Archivo | Qué hace | En git |
|---|---|---|
| `.claude/roles/product.md` | Instrucciones para Claude: lenguaje, límites, cómo manejar git | Sí |
| `.claude/roles/product.settings.json` | Plantilla de los permisos que bloquean el código y los comandos de git riesgosos | Sí |
| `CLAUDE.local.md` | Indica qué rol se aplica en esta computadora | No |
| `.claude/settings.local.json` | Los permisos activos en esta computadora | No |
| `.github/CODEOWNERS` | Rutas cuyos cambios piden una revisión al dueño | Sí |

## Límites

- Los permisos guían a Claude y evitan accidentes, pero **no son una barrera de seguridad**: están en la computadora de cada persona, y un programa que ejecute Claude o un editor igual puede cambiar un archivo.
- Se cuentan desde la carpeta donde se abre la sesión, por eso tiene que ser la carpeta principal del proyecto.
- La barrera real está en GitHub: nadie puede cambiar `develop` ni `main` sin un pull request. Por acuerdo, solo el dueño los mergea. La regla de code owners, que exigiría la aprobación del dueño para el código, es opcional y por ahora está desactivada ([`github-setup.md`](github-setup.md)).

Para cambiar el rol de una persona, el dueño edita o borra a mano los dos archivos locales.
