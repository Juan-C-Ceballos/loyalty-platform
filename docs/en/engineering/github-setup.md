# GitHub setup

**English** · [Español](../../es/engineering/github-setup.md)

Repository: https://github.com/Juan-C-Ceballos/loyalty-platform (public, D-08). Mark each item once completed.

## Now
- [ ] **General**: default branch → `develop`.
- [ ] **General → Pull Requests**: allow squash merging and merge commits, disable rebase merging; "Always suggest updating pull request branches"; "Automatically delete head branches".
- [ ] **Rules → Rulesets**, one for `main` and one for `develop` (target: branch name), enforcement **Active**:
  - Restrict deletions, block force pushes.
  - Require a pull request before merging (0 approvals while working alone; dismiss stale approvals; require conversation resolution).
  - `main` only: allowed merge method = merge commit. `develop` only: squash.
- [ ] **Code security**: Dependabot alerts and security updates, secret scanning with push protection.
- [ ] **Actions → General**: workflow permissions = read repository contents.

## When the first workflows exist (build phase)
- [ ] Add the required status checks (`frontend`, `backend`, `e2e-smoke`) to both rulesets, and "require branches to be up to date".
- [ ] Code scanning: CodeQL default setup.
- [ ] **Environments**: `staging` (branch `develop`) and `production` (branch `main`, required reviewer: the repository owner). Secrets per environment.
