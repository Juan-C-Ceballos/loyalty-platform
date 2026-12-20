# Configuración de GitHub

[English](../../en/engineering/github-setup.md) · **Español**

Repositorio: https://github.com/Juan-C-Ceballos/loyalty-platform (público, D-08). Marcar cada ítem cuando esté hecho.

## Ahora
- [ ] **General**: branch por defecto → `develop`.
- [ ] **General → Pull Requests**: permitir squash merging y merge commits, deshabilitar rebase merging; "Always suggest updating pull request branches"; "Automatically delete head branches".
- [ ] **Rules → Rulesets**, uno para `main` y otro para `develop` (target: branch name), enforcement **Active**:
  - Restringir borrados, bloquear force pushes.
  - Exigir un pull request antes de mergear (0 aprobaciones mientras haya un solo developer; descartar aprobaciones viejas; exigir que se resuelvan las conversaciones).
  - Solo `main`: método de merge permitido = merge commit. Solo `develop`: squash.
- [ ] **Code security**: alertas y security updates de Dependabot, secret scanning con push protection.
- [ ] **Actions → General**: permisos de workflow = leer el contenido del repositorio.

## Cuando existan los primeros workflows (fase de build)
- [ ] Agregar los status checks obligatorios (`frontend`, `backend`, `e2e-smoke`) a los dos rulesets, y "require branches to be up to date".
- [ ] Code scanning: configuración por defecto de CodeQL.
- [ ] **Environments**: `staging` (branch `develop`) y `production` (branch `main`, reviewer obligatorio: el propietario del repositorio). Secrets por entorno.
