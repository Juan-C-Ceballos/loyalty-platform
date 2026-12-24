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

## From one customer to the rest
An adapter is written once and ships with the product in every installation, switched off. Each installation enables the ones it needs through its configuration:

```yaml
# Installation of customer 1
integrations:
  order-system-a: { enabled: true, locations: [centro, puerto] }
# Installation of customer 2: same version of the product, nothing enabled
integrations: {}
```

- The customer who needs it first pays for its development; the contract states that the adapter belongs to the provider and can be offered to others.
- Exception: if the external system requires confidentiality, its adapter is kept in a private repository and installed only where it is authorized.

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
- The Vipps flow links a payment to a member by phone number. The team prefers not to identify accounts by phone; at most it would be an optional field, and it is not collected until it has a defined use (D-34, GDPR).
- Alternative without a phone number: when the table is closed, the order system sends the purchase and the customer scans its QR code, whatever the payment method. It requires a scan, but it also works for cards and cash.
- To confirm with Vipps: availability of the loyalty flow in Norway and conditions for a third-party provider.
