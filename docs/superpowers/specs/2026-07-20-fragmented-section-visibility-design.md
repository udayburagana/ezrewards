# Fragmented Section Visibility and Decoration Design

## Goal

Hide the original static `FragmentedSection` from the homepage without deleting its component or integration point. Keep the animated `FragmentedMotionSection` visible and reposition its existing decorative SVG assets so they do not overlap the heading or cards.

## Homepage visibility

`Homepage.tsx` will retain the `FragmentedSection` import and its position between the hero and animated fragmented section. A clearly named local boolean flag, `SHOW_STATIC_FRAGMENTED_SECTION`, will control whether the component renders. The default value will be `false`. Restoring the section later will require changing only that value to `true`.

Conditional rendering is preferred over `display: none` because it avoids shipping duplicate hidden content and unnecessary images while keeping the implementation available in the codebase.

## Decorative asset placement

The animated fragmented section will continue using the three existing decorative SVG assets. On wide screens, the left and right decorations will sit in unused space near the section edges, outside the card content area. The center decoration will move below the card grid so it does not sit behind the heading or cards.

At narrower breakpoints, the decorations will remain hidden because the stacked card layout does not provide reliable safe space around the content.

All decorations remain presentation-only with empty alternative text and must not intercept pointer input.

## Verification

- The original static fragmented section is absent from the rendered homepage by default.
- Its source component, import, and toggle-controlled integration point remain intact.
- The animated fragmented section remains visible.
- Decorative icons do not overlap the heading or cards at desktop viewport sizes.
- Existing responsive behavior continues to hide decorations on narrower screens.
- Homepage and fragmented-motion tests pass after expectations are updated for the visibility toggle.
