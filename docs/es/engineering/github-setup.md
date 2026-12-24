# Configuración de GitHub

[English](../../en/engineering/github-setup.md) · **Español**

Repositorio: https://github.com/Juan-C-Ceballos/loyalty-platform (público, D-08). Marcar cada ítem cuando esté hecho.

## Ahora (completado el 2026-12-20)
- [x] **General**: branch por defecto → `develop`.
- [x] **Pull requests**: permitir squash merging (mensaje por defecto: título del pull request) y merge commits, deshabilitar rebase merging; "Always suggest updating pull request branches"; "Automatically delete head branches".
- [x] **Rulesets**, uno para `main` y otro para `develop` (target: branch name), enforcement **Active**:
  - Restringir borrados, bloquear force pushes.
  - Exigir un pull request antes de mergear (0 aprobaciones mientras haya un solo developer; exigir que se resuelvan las conversaciones).
  - Solo `main`: método de merge permitido = merge commit. Solo `develop`: squash.
  - Bypass list vacía: nadie pushea directo, tampoco el propietario.
- [x] **Advanced Security**: reporte privado de vulnerabilidades; alertas de Dependabot, alertas de malware, security updates (agrupadas); secret protection con push protection. AI Scan desactivado (créditos pagos).
- [x] **Actions → General**: permisos de workflow = leer el contenido del repositorio.

## Después de la primera ejecución del workflow `docs`
- [x] Agregar `docs` como status check obligatorio a los dos rulesets, y "require branches to be up to date".

## Después de la primera ejecución del workflow `pr-title`
- [x] Agregar `pr-title` como status check obligatorio a los dos rulesets.

## Cuando existan los primeros workflows (fase de build)
- [ ] Agregar los status checks obligatorios (`frontend`, `backend`, `e2e-smoke`) a los dos rulesets, y "require branches to be up to date".
- [ ] Code scanning: configuración por defecto de CodeQL.
- [ ] `dependabot.yml` para version updates (npm, Gradle/Maven) y automatic dependency submission para el backend.
- [ ] **Environments**: `staging` (branch `develop`) y `production` (branch `main`, reviewer obligatorio: el propietario del repositorio). Secrets por entorno.
