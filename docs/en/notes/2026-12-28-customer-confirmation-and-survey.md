# Idea: customer confirmation and satisfaction survey

**English** · [Español](../../es/notes/2026-12-28-customer-confirmation-and-survey.md)

> Decided afterwards: D-54, D-48 (Q-35).

Idea of the project owner with a proposal, **to review**. After scanning the QR code of a purchase, the customer proves who they are, confirms that they want the points, and can answer a short survey.

## Confirmation

1. The customer scans the QR code. Without an open session, they sign in with an email code or Google (D-34).
2. A screen shows the location, the date, the amount, the points and the account that will receive them.
3. The customer confirms. Only then are the points credited and the code stops working (D-21: repeating the request has no effect).
4. With "It is not my purchase", nothing is credited and the code stays available for its owner until it expires.

- **What it proves**: that the person controls the account. It does not prove that they paid: whoever has the code first can claim it. The random single-use code, the notice to the customer and the report of claims (D-55) reduce that risk.
- **No extra step by default**: with an open session, one tap is enough. A new email code is asked for only on a new device or above a configurable amount.
- **Redeeming needs more protection than earning**, because it spends the balance.
- **If the waiter scans the code of the customer**, the customer has already identified themselves: the points are credited at once, with a notice and the option to report an error. Waiting for a confirmation would delay the waiter.
- An official identity check (BankID) is not suggested: it asks for more personal data than the risk justifies.

## Survey

- It appears after the points are credited, never before: **the points do not depend on answering**.
- Several configurable questions, each with or without a 1 to 5 scale and a text field (D-48). Suggested: at least one of the two per question, three questions at most by default, and a whole survey that can always be skipped: "required" applies only to those who answer.
- One answer per purchase, only for confirmed purchases, so every opinion comes from a real sale.
- A maximum frequency per customer, for example once every 30 days (configurable).
- A low score notifies the manager of the location, to contact the customer in time.
- If answering has a reward, it is the same for any score.
- The answers are personal data: they are included in the export and the deletion of the account.

## To define

- Whether the survey is part of the MVP or comes later. Suggested: the confirmation in the MVP, the survey right after it.
- Whether the manager sees the name of the customer: decided, configurable (D-48). Suggested: in anonymous mode the customer is not stored with the answer, and a change of mode applies only to new answers.
- The amount above which a new code is asked for.
