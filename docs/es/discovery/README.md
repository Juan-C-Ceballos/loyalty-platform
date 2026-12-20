# Discovery

[English](../../en/discovery/README.md) · **Español**

Cómo se convierten las ideas en requerimientos acordados.

```mermaid
flowchart LR
  N["Idea / nota"] --> Q["Pregunta abierta<br/>Q-NN"] --> D["Decisión<br/>D-NN"] --> R["Requerimiento<br/>REQ-NN, acordado"]
```

| Archivo | Qué va ahí |
|---|---|
| [`requirements.md`](requirements.md) | Lo que el sistema debe hacer. Cada ítem es `draft` o `agreed` |
| [`open-questions.md`](open-questions.md) | Todo lo que todavía no está decidido, con quién lo responde |
| [`../decisions.md`](../decisions.md) | Solo decisiones cerradas, con el motivo |
| [`../notes/`](../notes/) | Notas en bruto de conversaciones, por fecha |

Reglas:
- Un requerimiento solo pasa a `agreed` cuando el product owner lo aprueba en una revisión.
- Las preguntas nunca se borran: cuando se responden, apuntan a la decisión en la que se convirtieron.
- El desarrollo comienza cuando los requerimientos del MVP están `agreed`.
