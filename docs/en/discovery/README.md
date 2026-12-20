# Discovery

**English** · [Español](../../es/discovery/README.md)

How ideas are turned into agreed requirements.

```mermaid
flowchart LR
  N["Idea / note"] --> Q["Open question<br/>Q-NN"] --> D["Decision<br/>D-NN"] --> R["Requirement<br/>REQ-NN, agreed"]
```

| File | What goes there |
|---|---|
| [`requirements.md`](requirements.md) | What the system must do. Each item is `draft` or `agreed` |
| [`open-questions.md`](open-questions.md) | Anything not yet decided, with who answers it |
| [`../decisions.md`](../decisions.md) | Closed decisions only, with the reason |
| [`../notes/`](../notes/) | Raw notes from conversations, by date |

Rules:
- A requirement is only `agreed` after the product owner says so in a review.
- Questions are never deleted: when answered, they point to the decision they became.
- Code starts when the MVP requirements are `agreed`.
