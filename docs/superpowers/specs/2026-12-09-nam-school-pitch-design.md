# NAM Network School Pitch Website Design

## Intent

Build a credible, projector-ready product demonstration for a university entrepreneurship pitch. The site presents NAM Network as a creator-economy network where creators, creative professionals, students, universities, and sponsors can find one another without NAM taking a commission from creative work.

## Goals

- Support the complete presentation flow without a backend or external API.
- Make search, filters, saving, applying, posting, messaging, account switching, profile editing, and reset behavior genuinely interactive.
- Present demo, hypothetical, illustrative, and future-facing content honestly.
- Keep data and UI boundaries ready for a future API.
- Deploy as a static GitHub Pages site.

## Non-goals

- Real authentication, payments, university endorsements, or sponsor relationships.
- Final subscription pricing or production-ready marketplace policies.
- Moving any public or internal NAM website ownership into this project.

## Visual system

- **Palette:** Ink `#080b11`, slate `#111722`, raised slate `#192131`, paper `#f4f7fb`, cobalt `#5f8cff`, coral `#ff8066`, mint `#63d7b0`.
- **Type:** Manrope for interface and body copy; Space Grotesk for display moments. Both have local-system fallbacks and load from Google Fonts only as a progressive enhancement.
- **Layout:** a compact persistent navigation shell for product views; asymmetric editorial bands on the public page; left-aligned content throughout; no repetitive marketing-card grid.
- **Memorable element:** the landing hero behaves like a working studio wall, connecting an active creator brief to talent and portfolio proof.
- **Motion:** one restrained hero entrance plus user-triggered feedback. Reduced-motion preferences disable nonessential animation.

```text
PUBLIC                               PLATFORM
┌─────────────── nav ─────────────┐  ┌── rail ─┬──── contextual header ─┐
│ thesis          live studio wall│  │ account │ page tools / actions   │
│                 creator→brief   │  │ routes  ├─────────────────────────┤
│ proof / opportunity / talent    │  │         │ dense working canvas    │
│ process + student + membership  │  │         │ filters + real content  │
└─────────────────────────────────┘  └─────────┴─────────────────────────┘
```

## Architecture

- React, TypeScript, Vite, Tailwind CSS, Lucide icons.
- Hash-based routing so direct links and refreshes work on GitHub Pages without server rewrites.
- Static typed seed data in `src/data`; persistent mutable demo state in a context/reducer backed by localStorage.
- Focused feature pages under `src/pages`; reusable cards, navigation, notices, and dialogs under `src/components`.
- Pure filter and state-transition functions are unit tested; the rendered presentation flow is browser-tested.

## Approaches considered

1. **One long marketing page:** simplest, but cannot credibly demonstrate the requested product workflows.
2. **Separate mock pages with no shared state:** visually broad, but saves, messages, applications, and account switching would feel fake.
3. **Persistent single-page product demo (selected):** a cohesive app shell and shared local state make the live pitch reliable while remaining deployable as static files.

## Constraints and calls

- All work stays inside `Namlamschool`.
- Monarch and Rich Benz are clearly labeled illustrative profiles; Rich's three slots are replaceable placeholders and claim no real work.
- San Francisco State University is displayed only as a hypothetical future partner example.
- Example membership pricing is configurable and labeled illustrative.
- Placeholder media uses designed local compositions rather than fabricated creator imagery or statistics.

