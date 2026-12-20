# loyalty-platform

> Working name (D-06); the product name is Q-01. First market: Norway. Languages: English, Norwegian, Spanish, Italian.

A **licensable** loyalty app for restaurants, franchises and restaurant groups. Customers scan a single-use QR code for each dine-in purchase, collect points in a web account and redeem them at the restaurant. Everything that varies between customers is configuration, not code.

| Where | What |
|---|---|
| [`PLAN.md`](PLAN.md) | Current phase and next steps |
| [`docs/discovery/`](docs/discovery/README.md) | Requirements and open questions |
| [`docs/decisions.md`](docs/decisions.md) | Closed decisions |
| [`docs/product/`](docs/product/) | Vision and configuration |
| [`docs/architecture/`](docs/architecture/) | Domain model and i18n |
| [`docs/features/`](docs/features/README.md) | One doc per feature |
| [`docs/engineering/`](docs/engineering/README.md) | Branches, PRs, CI/CD, testing, security |
| [`docs/legal/`](docs/legal/README.md) | Terms and responsibilities |
| [`docs/business/`](docs/business/) | Licensing model and quotes |
| [`docs/notes/`](docs/notes/) | Raw notes by date |
| [`design/`](design/) | Prototypes |
| [`frontend/`](frontend/) · [`backend/`](backend/) | Code (from the build phase) |

**Proposed stack**: React + Vite + TypeScript + Tailwind + react-i18next; backend pending Q-02 (candidate: Java 21 + Spring Boot 3); PostgreSQL.
