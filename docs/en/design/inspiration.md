# Inspiration

**English** · [Español](../../es/design/inspiration.md)

Input for the design system. The references are third-party designs, kept outside the repository: they are not copied, only the ideas below are taken. Goal (REQ-66): a calm, warm and appetizing app that is comfortable to use and makes customers want to come back.

## What each reference contributes

| Reference | Take | Leave |
|---|---|---|
| Mid-fidelity wireframes of a marketplace app | Information architecture: greeting header, search, promo card, product grid with "add" action, detail with gallery, category chips, list rows with thumbnail and excerpt, profile with counters and settings list, 4-item bottom navigation | Shopping cart and checkout (out of scope: dine-in only) |
| Minimal task app (dark accent) | Strong typographic hierarchy, large rounded cards, horizontal card carousel, day selector strip, timeline, raised central action in the bottom navigation, generous whitespace | Dark, monochrome palette |
| Step-by-step registration flow | One question per screen with a step indicator, numeric one-time code input, selectable option cards, a closing "ready" screen, friendly illustrations | Saturated purple palette, fitness-specific steps |
| Running shoes store | Soft gradient background, promo banner with a single call to action, category icons, cards with favorite and add buttons, rounded "add" primary button | Saturated green, size and color selectors |
| Coffee chain concept | Full-color welcome screen, cut-out food photography, curved shapes, quantity stepper | Corporate brand elements |
| Coffee ordering app (warm palette) | **Main reference**: cream and brown palette, appetizing photography, "What would you like today?" greeting, offer banner, popular row, **rewards card with points and a progress bar to the next reward**, reward cards with their point cost, category icons, step tracker | Delivery tracking (out of scope) |

## Direction for the design system

- **Palette**: warm and calm. Cream / off-white backgrounds, one warm accent (terracotta, olive or coffee tones) and soft neutrals; saturated colors only for states. The v0 tokens of `brand.md` (cool teal) are replaced in the design system.
- **Food first**: large photography of each tenant's dishes and rewards; generous image areas on cards.
- **Shapes**: large radii (16–24 px) on cards and sheets, pill buttons, soft shadows instead of borders.
- **Motivation to return**: on the home screen, the balance and a progress bar "N points to your next reward"; a short, subtle celebration when points are credited (respecting reduced motion).
- **Navigation**: bottom navigation with 4 items and a raised central button to **scan the purchase QR**, the main action of the app.
- **Onboarding**: one step per screen with a step indicator; sign-in with a one-time code.
- **Typography**: one friendly sans-serif with clear weights; big numbers for points and prices.
- **States**: skeletons for every list and card (D-15), empty states with a short message and an action.

## Screens covered by the references

```mermaid
flowchart LR
  W["Welcome"] --> S["Sign-in with code"] --> H["Home: balance, progress, offers"]
  H --> Q["Scan purchase QR"] --> P["Points credited"]
  H --> R["Rewards"] --> D["Reward detail"] --> C["Redemption code"]
  H --> Pr["Profile and history"]
```
