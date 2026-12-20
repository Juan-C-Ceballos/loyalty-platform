# GitHub setup

**English** · [Español](../../es/engineering/github-setup.md)

Repository: https://github.com/Juan-C-Ceballos/loyalty-platform (public, D-08). Mark each item once completed.

## Now (completed 2026-12-20)
- [x] **General**: default branch → `develop`.
- [x] **Pull requests**: allow squash merging (default message: pull request title) and merge commits, disable rebase merging; "Always suggest updating pull request branches"; "Automatically delete head branches".
- [x] **Rulesets**, one for `main` and one for `develop` (target: branch name), enforcement **Active**:
  - Restrict deletions, block force pushes.
  - Require a pull request before merging (0 approvals while there is a single developer; require conversation resolution).
  - `main` only: allowed merge method = merge commit. `develop` only: squash.
  - Bypass list empty: nobody pushes directly, not even the owner.
- [x] **Advanced Security**: private vulnerability reporting; Dependabot alerts, malware alerts, security updates (grouped); secret protection with push protection. AI Scan off (paid credits).
- [x] **Actions → General**: workflow permissions = read repository contents.

## After the first run of the `docs` workflow
- [x] Add `docs` as a required status check to both rulesets, and "require branches to be up to date".

## After the first run of the `pr-title` workflow
- [ ] Add `pr-title` as a required status check to both rulesets.

## When the first workflows exist (build phase)
- [ ] Add the required status checks (`frontend`, `backend`, `e2e-smoke`) to both rulesets, and "require branches to be up to date".
- [ ] Code scanning: CodeQL default setup.
- [ ] `dependabot.yml` for version updates (npm, Gradle/Maven) and automatic dependency submission for the backend.
- [ ] **Environments**: `staging` (branch `develop`) and `production` (branch `main`, required reviewer: the repository owner). Secrets per environment.
