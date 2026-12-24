# Integrations

**English** · [Español](../../es/architecture/integrations.md)

**Proposal** for connecting the systems of each customer without changing the product (depends on Q-23).

## Idea
The core does not know which system each restaurant uses. It only understands its own messages, such as "a purchase was registered". A small **adapter** per external system translates to and from that message.

```mermaid
flowchart LR
  M["Manual entry by the waiter"] --> P["Common message:<br/>purchase registered"]
  A["Order system A"] --> AA["Adapter A"] --> P
  B["Order system B"] --> AB["Adapter B"] --> P
  G["Any other system"] --> API["Public integration API"] --> P
  P --> C["Core: rules, points, rewards"]
```

The common message is always the same: location, receipt number, amount, currency, waiter, time and the identifier of the purchase in the external system.

## How a new customer is connected

| Case | What is done | Work |
|---|---|---|
| Has no system, or it cannot be connected | Manual entry; always available | None |
| Uses a system that already has an adapter | The adapter is enabled and configured | Low |
| Its system can call an API | It sends the message to the integration API | Low for the provider; done by the other system |
| Uses a new system with an API | A new adapter is written; it is then reused with other customers | Quoted separately |

## Rules
- Adapters live in the same code base, are off by default and are enabled per location, with their credentials in environment variables.
- An adapter only translates. Points, tiers and expiry are always calculated by the core.
- A purchase is unique by system and external identifier: receiving it twice adds points once (D-21).
- If the external system fails, the waiter can always enter the purchase manually.
- All adapters pass the same contract tests, with simulated responses from the external system.
- If a request does not fit in an adapter or in configuration, it is either useful to every customer and enters the product, or it is rejected. The core never contains rules for a specific customer (D-05).

## Vipps (REQ-97, D-39)
Goal: add the points when the customer pays with Vipps. From the public documentation, reviewed on 2026-12-24:

- [In-person payments](https://developer.vippsmobilepay.com/docs/APIs/epayment-api/how-it-works/in-store/) are created from the point-of-sale system, which identifies the customer by phone number.
- In the [recommended loyalty flow](https://developer.vippsmobilepay.com/docs/recommended-flows/loyalty-in-pos/), the point-of-sale system is also what registers the purchase on the member account.
- No Vipps notification that adds points directly in an external loyalty system was found.

Consequences:
- Vipps depends on the integration with the order system of the pilot (Q-26); it is not a shortcut around it.
- Linking a payment to a member probably needs the phone number, which is not collected today (D-34). It would be optional and require consent.
- To confirm with Vipps: availability of the loyalty flow in Norway and conditions for a third-party provider.
