# Appreciation Loop Animation Design

## Scope

Add only two motion behaviors to the existing Appreciation Loop section: a viewport-aware typewriter phrase inside the heading quotation marks and inverse-rotation hover tilts for the five existing cards. Preserve all current layout, typography, colors, spacing, section dimensions, responsive breakpoints, card content, snap behavior, and stacking.

## Architecture

`AppreciationLoopSection.tsx` remains a Server Component. It renders the existing section and card markup, imports a small `TypewriterPhrase` Client Component, and places that component between static opening and closing quotation marks.

`TypewriterPhrase.tsx` owns only browser-dependent phrase animation behavior. It uses React state and effects, `IntersectionObserver`, `matchMedia`, and one scheduled timeout at a time. No animation dependency is added.

The CSS module owns phrase sizing, cursor blinking, card transforms, pointer-capability scoping, and reduced-motion overrides. No global animation styles are introduced.

## Typewriter State Machine

The phrase sequence is exactly `nice work`, `great job`, `well done`, then `nice work` again.

The initial render contains the complete `nice work` phrase. No animation advances until the observed phrase slot intersects the viewport. While visible, the state machine follows these phases:

1. Hold the completed phrase for 1400ms.
2. Delete one character every 45ms.
3. After the phrase becomes empty, pause for 250ms.
4. Type the next phrase one character every 85ms.
5. Repeat from the hold phase.

Only one timeout is active at a time. When the phrase leaves the viewport, the active timeout is cleared and its remaining delay is retained. When the phrase becomes visible again, the same phase resumes after that remaining delay rather than restarting. Unmounting clears the timeout and disconnects the observer.

The component checks `prefers-reduced-motion: reduce` before starting an observer or timer. In reduced-motion mode it renders stable `nice work` text and no cursor.

## Layout and Accessibility

The visual phrase slot is an inline grid. Hidden sizing copies of `nice work`, `great job`, and `well done` occupy the same grid cell and establish the longest phrase width. The active phrase is overlaid in that cell, preventing width, wrapping, or section-height changes.

Opening and closing quotation marks remain static in the server-rendered heading. A thin vertical cursor sits directly after the active phrase and before the closing quotation mark, blinking every 650ms in the inherited heading color.

The animated visual phrase and cursor are `aria-hidden="true"`. A visually hidden static `nice work` supplies the heading's accessible phrase. There is no `aria-live` region.

## Card Hover Tilts

The existing data-driven card rotations remain `-3`, `3`, `-3`, `3`, and `-3` degrees. Each card receives inline CSS custom properties:

- `--base-rotation`: the stored rotation with a `deg` unit.
- `--hover-rotation`: the stored rotation multiplied by `-1`, with a `deg` unit.

The base rule uses `rotate(var(--base-rotation))`, `transform-origin: center`, and `transform 220ms cubic-bezier(0.22, 1, 0.36, 1)`. Hover inversion is enabled only inside `@media (hover: hover) and (pointer: fine)`. Touch devices therefore retain the base rotation. Under reduced motion, transitions are removed and hover remains at the base rotation.

No position, scale, shadow, dimensions, content, or stacking changes are permitted.

## Testing

Focused tests under `tests/homepage/` use fake timers plus mocked `IntersectionObserver` and `matchMedia` to verify:

- The accessible heading initially exposes static `nice work`.
- Animation does not begin before intersection.
- `nice work` deletes character by character.
- `great job`, then `well done`, then `nice work` are typed in sequence.
- Leaving the viewport pauses the current delay and re-entering resumes it.
- Unmount clears timers and disconnects the observer.
- Reduced motion keeps `nice work` static, hides the cursor, and creates no observer or timers.
- Five existing card labels still render.
- Every card receives the correct base and inverse rotation variables.
- CSS contains desktop-only hover inversion and reduced-motion base-rotation behavior.

Automated verification runs the focused tests, full test suite, lint, and build. Browser acceptance checks 1440x900, 768x1024, 390x844, and 360x800 for stable heading geometry, correct cursor placement, viewport pause/resume, desktop tilt inversion and restoration, touch snap behavior, reduced motion, horizontal overflow, and console warnings or errors.

## Constraints

- Do not install or use an animation library.
- Do not convert the full section to a Client Component.
- Do not change phrase copy, card copy, rotations, fonts, colors, layout, dimensions, or breakpoints.
- Do not modify unrelated homepage sections or tests.
