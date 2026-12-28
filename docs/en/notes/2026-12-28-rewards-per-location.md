# Idea: rewards per location with a shared wallet

**English** · [Español](../../es/notes/2026-12-28-rewards-per-location.md)

> Decided afterwards: D-46.

Idea of the project owner, **to review**: each location can have its own rewards, even when several locations share the same wallet.

- The balance is shared between the locations of the program (D-25); the catalog is not necessarily shared.
- A reward of one location is redeemed only at that location. A reward of the program is redeemed at any of its locations.
- It fits what is already written: rewards can be set per location or per program (`product/configuration.md`) and customers browse them by location (REQ-04).
- To adjust if approved: the entity map in `architecture/domain-model.md` links a reward only to its program; it also needs an optional location.

## To answer

1. Who creates the rewards of a location: its manager or only the organization admin (Q-15)?
2. Is stock counted per location for the rewards of the program?
3. Do the reports show points earned at one location and spent at another? The cost of the reward falls on the location that delivers it.
