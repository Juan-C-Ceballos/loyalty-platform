# Legal

**English** · [Español](../../es/legal/README.md)

Drafts to identify who is responsible for what. **Not legal advice**: a Norwegian lawyer must review them before the first sale.

## Provider
The provider is whoever owns the platform and sells the license: today, the project owner. Whether it signs as an individual or through a company, and in which country, is pending (Q-13).

## Required documents

| Document | Between | Who writes it |
|---|---|---|
| License agreement (SaaS terms) | Provider ↔ restaurant | Provider |
| Data processing agreement (DPA, GDPR art. 28) | Provider ↔ restaurant | Provider |
| Loyalty program terms | Restaurant ↔ end customer | Restaurant, from the provider's template (Q-11) |
| Privacy policy | Restaurant ↔ end customer | Restaurant, from the provider's template |

## Responsibilities

| Topic | Provider | Restaurant (licensee) | End customer |
|---|---|---|---|
| Personal data | **Processor**: security, hosting in EU/EEA, breach notice | **Controller**: legal basis, answers data requests | Accepts terms and privacy policy |
| Availability of the app | Uptime and support as agreed in the license | — | — |
| Points rules and value | Applying the configured rules correctly | Defining rules, honoring points | Using them under the terms |
| Rewards (stock, quality, food safety) | — | Fully | — |
| Fraud at the till | Single-use QR, audit log | Staff conduct | No misuse |
| Ending the program | Data export, deletion after the contract ends | Notice to customers | — |
| Points as a liability (accounting, tax) | — | Restaurant's accountant (Q-12) | — |
| Alcohol excluded from the program (D-49) | States the rule; cannot detect alcohol in an amount | Entering the amount without alcohol, and not offering it as a reward | — |
| Discounts obtained as a reward (D-53) | Validating the redemption | Applying the discount in its order system: amount, limits, combinations, alcohol and staff control | — |

The license contract must state that:

- The integration adapters belong to the provider.
- The restaurant is responsible for leaving alcohol out of the amounts and the rewards. A lawyer must confirm how far this clause covers the provider.

Open legal points are in [`../discovery/open-questions.md`](../discovery/open-questions.md) with owner `legal`.
