# Fragmented Motion Comparison Design

## Objective and Isolation

Add an experimental motion-enabled Fragmented section immediately after the existing `FragmentedSection` so both versions can be compared on the same homepage. The existing section, its `id="how-it-works"`, data, markup, and styles remain unchanged.

The experiment is removable by deleting one import and one `<FragmentedMotionSection />` render from `Homepage.tsx`, deleting `FragmentedMotionSection.tsx` and `FragmentedMotionCards.tsx`, and removing only comparison-specific CSS and tests. It does not reuse or modify `problemCards`.

## Component Architecture

`FragmentedMotionSection.tsx` remains a Server Component. It renders:

- A section with `id="fragmented-motion-comparison"` and `aria-labelledby` connected to its heading.
- The existing light eyebrow copy, `Appreciation Gets Fragmented`.
- The exact repeated heading: `A thank-you in one tool.`, `A reward in another.`, and `The bigger picture nowhere.` on three lines.
- Three reused teal decoration SVG assets from the existing Figma asset directory, rendered decoratively with empty alternative text.
- One `FragmentedMotionCards` Client Component below the heading.

`FragmentedMotionCards.tsx` is the only new Client Component. It owns the three article elements and their visual interface scenes. It creates one `IntersectionObserver` for the complete grid with `threshold: 0.35`. The observer updates a single active boolean only when the intersecting state actually changes. The grid exposes that state through `data-active="true"` or `data-active="false"`.

The observer is skipped when `prefers-reduced-motion: reduce` is active and disconnected on unmount. No timers, intervals, per-card observers, animation libraries, or per-character React updates are used.

## Visual Layout

The comparison section uses the existing design tokens and font variables:

- Background: `#0b0d13`, matching the established dark surface.
- Heading and primary copy: existing cream token.
- Three dark scene cards with coral hard-offset shadows.
- Teal decorative badges reused from `fragmented-decoration-left.svg`, `fragmented-decoration-right.svg`, and `fragmented-decoration-center.svg`.
- Existing Space Grotesk and Inter font variables.

Desktop is approximately 810px high, keeps the current 60px desktop gutters, and uses three equal-width cards approximately 418px by 310px. At widths below the existing tablet breakpoint, cards stack in one centered column with a maximum width of 720px and the section becomes auto-height. At the existing mobile breakpoint, cards use automatic height with at least 250px of scene space. Comparison rules must not create horizontal document overflow or change existing breakpoints.

The heading and teal decorations remain static.

## Shared Motion System

Every animated scene element uses scoped CSS keyframes with one 5.2-second duration, the same iteration boundary, and no animation delay that would desynchronize the three cards. Elements encode their individual cue timing as percentages within the shared cycle.

Animations initialize paused. Only comparison scene animation selectors respond to the grid state:

```css
.fragmentedMotionGrid[data-active="true"] .fragmentedMotionAnimated {
  animation-play-state: running;
}
```

The selector does not target every descendant. Leaving the viewport sets the grid inactive and pauses each animation at its current position. Re-entering resumes from that point instead of restarting the cycle.

Motion uses transforms and opacity. Layout properties such as width, height, top, left, margin, and padding are not animated. `will-change` is limited to continuously animated scene elements.

## Card 1: Recognition Message

Accessible article heading: `Thank-you isolated in recognition`.

Screen-reader description: `A recognition message and its reactions remain isolated inside a chat tool.`

The decorative faux chat interface contains:

- Application label `Recognition`.
- Circular `M` avatar.
- Employee name `Maya`.
- Stable-width message bubble containing `Amazing work on the launch!`.
- Reaction chips `♥ 12` and `👏 6`.

Within the shared 5.2-second cycle:

- 0–300ms: initial rest.
- 300–550ms: bubble appears with opacity and `translateY(8px)` settling to zero.
- 550–1750ms: message reveals with a clipped wrapper and `steps()` timing; React state is not updated per character.
- 1750–1950ms: heart reaction scales subtly from approximately `0.92` to `1` and becomes visible.
- 1900–2100ms: applause reaction uses the same restrained pop.
- 2100–4550ms: completed state remains visible.
- 4550–4900ms: message and reactions fade.
- 4900–5200ms: reset.

A small cursor blinks only during the typing window and is hidden after completion. Message bubble dimensions remain stable throughout.

## Card 2: Reward Transaction

Accessible article heading: `Reward isolated in rewards`.

Screen-reader description: `A reward transaction updates Maya's balance inside a separate rewards tool.`

The decorative rewards interface contains:

- Application label `Rewards`.
- Employee row with circular `M` avatar, `Maya`, and `Reward recipient`.
- A coral or lime `+500 points` chip.
- A stable balance panel with label `Reward balance`, layered values `0`, `250`, and `500`, and unit `credits`.

Within the shared cycle:

- 0–400ms: rest.
- 400–1300ms: chip translates diagonally into the employee row.
- 1200–1500ms: employee row briefly highlights through opacity or a restrained scale pulse.
- 1400–1650ms: layered numeric display changes from 0 to 250.
- 1650–1900ms: display changes from 250 to 500.
- 1900–4550ms: final state remains visible.
- 4550–4900ms: chip, highlight, and balance fade toward the initial state.
- 4900–5200ms: reset.

Numeric layers animate only opacity and vertical translation. The balance panel never changes dimensions.

## Card 3: Broken Connection

Accessible article heading: `No connected company view`.

Screen-reader description: `Recognition and reward systems repeatedly fail to form a shared company timeline.`

The decorative interface contains:

- Application label `Disconnected view`.
- Stationary left endpoint with a message-style icon and label `Thank-you`.
- Stationary right endpoint with a gift-style icon and label `Reward`.
- Center status `No shared timeline`.
- Independently animated left and right dotted connector halves.
- A small center break mark.

CSS shapes or existing project icon conventions are used; no illustration library, SVG path morphing, or canvas is added.

Within the shared cycle:

- 0–500ms: lines are retracted and endpoints remain separated.
- 500–1600ms: connector halves extend toward the center with `scaleX()` and opposing transform origins.
- 1600–1850ms: lines nearly meet but retain a visible gap.
- 1850–2150ms: the break mark flashes.
- 2000–2400ms: halves recoil 8–12px using translation.
- 2400–3400ms: halves retract toward their endpoints.
- 3400–4550ms: disconnected state remains visible.
- 4550–5200ms: reset.

Endpoint cards never move. The connector halves never fully join.

## Reduced Motion

Under `prefers-reduced-motion: reduce`, all comparison animations and transitions are removed and the observer is not created.

- Recognition shows the complete message and both reactions, without a cursor.
- Rewards shows the chip in its final position and `500 credits`.
- Broken connection shows two visibly disconnected connector halves and `No shared timeline`, without a break flash.

The static section remains complete and understandable.

## Accessibility

Each card is an `<article>` with its specified meaningful heading. The interface simulation inside each article is `aria-hidden="true"`, while a concise visually hidden description provides the scene meaning. There is no `aria-live` content, no animation announcement, and no focusability because the cards perform no action.

Decorative images use empty alternative text. Text and interface elements retain sufficient contrast on dark surfaces.

## Testing and Verification

A dedicated test file under `tests/homepage/` uses mocked `IntersectionObserver` and `matchMedia` to verify:

- Original and comparison sections both render.
- The comparison section is the original section's immediate sibling.
- Only the original owns `id="how-it-works"`.
- The comparison owns `id="fragmented-motion-comparison"` and a valid `aria-labelledby` relationship.
- Three motion cards render in recognition, rewards, disconnected order.
- Articles expose the expected accessible headings and descriptions.
- The grid begins inactive.
- Intersection at or above 0.35 activates the grid.
- Leaving the viewport pauses it.
- Repeated callbacks with the same value do not cause unnecessary state changes.
- Unmount disconnects the observer.
- Reduced motion skips the observer and exposes completed static states.
- No animation content uses `aria-live`.

Automated verification runs the focused tests, full test suite, lint, and production build.

Browser verification covers 1440x900, 1024x768, 768x1024, 390x844, and 360x800. It checks original-section preservation, immediate placement, synchronized start and pause/resume, chat legibility, contained reward-chip movement, stable balance dimensions, permanently separated connectors, unclipped content, useful reduced-motion states, intact decorative assets, horizontal overflow, and console warnings or errors.
