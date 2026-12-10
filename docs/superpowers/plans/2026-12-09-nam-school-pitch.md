# NAM Network School Pitch Implementation Plan

> **For agentic workers:** Implement inline in the current session. The repository boundary forbids creating the normal external worktree or ledger.

**Goal:** Ship a polished static NAM Network pitch demo covering the full presenter flow and the requested product areas.

**Architecture:** A Vite React SPA uses hash routes, typed seed data, and a localStorage-backed reducer. Public storytelling and authenticated product views share one deliberate design system but use different layout rhythms.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS, Lucide React, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-12-09-nam-school-pitch-design.md`

## Global constraints

- Write only inside `S:\Coding\NamlamCode\Namlamschool`.
- No paid APIs, backend, real authentication, payment processing, or fabricated real-world claims.
- GitHub Pages-compatible static output.
- Responsive, keyboard-accessible, no dead navigation, and no console errors.

## Review focus

- Empty and multi-select filters return understandable results.
- Duplicate saves/applications do not duplicate records.
- Reset restores the exact seeded demo state.
- Deep links survive static hosting via hash routing.
- Mobile navigation and dialogs remain keyboard-operable.

### Task 1: Foundation and domain behavior

Create project configuration, typed data contracts, pure filtering functions, and the persistent demo reducer. Write failing tests for filters, duplicate-resistant saves/applications, messages, account switching, and reset before implementation.

### Task 2: Design system and application shell

Create global tokens, accessible primitives, public navigation, platform sidebar/header, account switcher, route map, demo disclaimer, toast feedback, and mobile behavior.

### Task 3: Public pitch experience

Implement the landing page, representative people and opportunity previews, working-studio hero, how-it-works explanation, student initiative, membership model, future vision, and direct demo entry.

### Task 4: Product discovery and directories

Implement Discover, talent directory with real filters, creator directory, Monarch creator profile, Rich Benz professional portfolio, and collaboration inquiry flow.

### Task 5: Marketplace and career pathways

Implement opportunity searching/filtering/saving/posting/applying, student network, two creative challenge types with simulated submissions and rights notice, and fictional sponsorship campaigns.

### Task 6: Messaging, membership, dashboard, and settings

Implement persistent messaging, illustrative membership pricing, saved/application/posted views, editable demo profile settings, and reset-demo confirmation.

### Task 7: Documentation and verification

Add README instructions for local startup, GitHub Pages deployment, and replacing assets/data. Run unit tests, lint, type-check/build, then inspect and exercise the complete presentation flow in a real browser at desktop and mobile sizes.

