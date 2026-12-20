# Prototype

**English** · [Español](../../es/design/prototype.md)

## Version 2 (current)

`design/prototype/v2/index.html`: a self-contained, clickable HTML prototype that reflects decisions D-14 to D-29. Open it in a browser; it needs no server.

- **Views**: customer app (sign-in with code or Google, home with wallet and progress, scan, points credited, rewards, redemption code, activity, profile), till (purchase QR with expiry, redemption validation, today's activity), organization dashboard (theme with contrast check, programs and locations, roles and permissions matrix, reports) and platform backoffice (organizations and plan adjustments).
- **Shows**: brand tokens only, the theme of a sample organization over the platform brand, light and dark themes, Spanish and English through an i18n dictionary, skeleton loading, motion that respects reduced motion, status messages with icon and text.
- **Limits**: fictitious data; the QR codes are illustrative and cannot be scanned. Gaps found in the tokens are recorded in Q-21.

## Version 1 (Claude Design mock, historical)

`loyalty-club-mock.html` is the original export, a single bundled HTML file (~1.5 MB). Open it in a browser to see the screens. It uses a fictitious example group, "Grupo Fuoco".

> The mock's interface text is in **Spanish** (it was generated before D-02). Use it for layout, flows and components only; the real text lives in the i18n files (`docs/en/architecture/i18n.md`). Regenerate it in English when the design is revised.

## Screens

| Screen | Area | What it shows |
|---|---|---|
| Customer · Home | Customer PWA | Balance, tier, scan button, rewards already within reach, latest transactions |
| Customer · Points credited | Customer PWA | Confirmation after scanning the receipt QR |
| Customer · Rewards | Customer PWA | By location, Food/Merch filter; unreachable rewards show how many points are missing |
| Customer · Redemption code | Customer PWA | QR and code to show the cashier, with expiry |
| Dashboard · Till | Location dashboard | Enter amount and receipt, generate a single-use QR, validate redemptions, today's transactions |
| Dashboard · Branding | Organization dashboard | Club name, logo, primary color with live preview, points rules, expiry, tiers, promotions |

## Unpacking

To read the code of each screen (for example, to extract text or design tokens):

```powershell
node design/prototype/tools/unpack.cjs <folder-with-the-html> <output>
```

Each screen is itself a bundle: run the script again on the extracted `.html`.
