# Hero Floating Assets Motion Design

## Goal

Add quiet, premium ambient motion to the decorative assets surrounding the Hero dashboard while preserving the current layout, spacing, responsive positioning, and visual hierarchy. The dashboard remains static so it continues to feel stable and trustworthy.

## Scope

Animate only these existing Hero elements:

- Reward Sent badge
- Ownership badge
- Cheers (+12) badge
- Black decorative star

No new decorative shapes, wrappers, dependencies, layout rules, or content changes are required.

## Implementation Approach

Use independent CSS Module keyframes in `components/homepage/homepage.module.css`. The project does not include Framer Motion, and CSS animations provide the smallest runtime footprint while keeping animation limited to compositor-friendly transforms.

Each asset receives its own keyframe definition and duration. Three asymmetric keyframe moments prevent the movement from reading as synchronized or mechanically mirrored. Every loop uses smooth `ease-in-out` timing, alternates naturally, and runs infinitely without a restart jump.

## Motion Specifications

| Asset | Duration | Rotation | Translation character |
| --- | ---: | --- | --- |
| Reward Sent | 6.5s | Preserve the existing 10deg tilt; drift approximately 7deg to 12deg | Slow diagonal drift within 4px horizontally and 3px vertically |
| Ownership | 5.2s | Approximately -3deg to 2deg | Slight upward and lateral suspension within the same limits |
| Cheers (+12) | 7.8s | Approximately 2deg to -3deg | Longest, calmest orbit-like drift within the same limits |
| Black star | 4.7s | Approximately -4deg to 3deg | Smallest translation with a slightly quicker rotational cadence |

All transforms use `translate3d(...) rotate(...)`, with `transform-origin: center` and `will-change: transform`. No opacity animation is needed.

## Layout and Responsiveness

Existing `position`, `top`, `right`, `bottom`, `left`, size, spacing, and media-query declarations remain unchanged. The same transform animations run on desktop, tablet, and mobile because their pixel amplitudes are intentionally small. The main dashboard receives no animation declaration.

## Accessibility

Extend the existing `@media (prefers-reduced-motion: reduce)` rule to disable all four ambient animations with `animation: none !important`. Static transforms must retain the Reward Sent badge's current 10deg tilt when motion is disabled.

## Testing and Verification

Add a focused structural test that confirms all four decorative assets expose their intended motion classes and that the dashboard is not part of the animated set. Follow a red-green cycle before adding production CSS.

Run:

- The focused Hero/homepage test
- The full Vitest suite
- ESLint
- The production Next.js build

Finally, inspect the Hero at desktop and mobile sizes to confirm that motion does not alter positioning, compete with the headline or CTA, or introduce clipping.

## Non-goals

- Animating the dashboard
- Adding entrance, scroll-linked, opacity, or interaction animations
- Changing asset positions, dimensions, spacing, or artwork
- Adding an animation library
- Refactoring unrelated Hero or homepage styles
