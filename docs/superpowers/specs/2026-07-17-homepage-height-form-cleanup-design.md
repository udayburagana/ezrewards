# Homepage Height and Form Cleanup Design

## Scope

Make three narrow homepage updates without changing existing animation behavior or visual content beyond the requested removals.

## Appreciation Loop

The heading will use one fixed line break after “to a” so it renders as:

1. `From “<animated phrase>” to a`
2. `culture you can actually see.`

`TypewriterPhrase` and its viewport, timing, cursor, sizing, accessibility, and reduced-motion behavior remain unchanged. The section becomes `100svh` at every viewport while retaining its existing responsive card layout and mobile horizontal scrolling.

## Sticky Feature Stack

Recognition, Rewards + Wallet, and Reports + AI will each use a `100svh` section and sticky wrapper at every viewport size. The existing `FeatureStack` component, native sticky positioning, order, layers, IDs, content, media alignment, and reduced-motion non-sticky behavior remain unchanged. Reduced motion disables sticky positioning but retains the requested `100svh` section height.

## Early Access Form

Remove the visible “Step 1 of 2” text and the Company name field. Remove the company value, ref, validation error, and focus mapping from `EarlyAccessForm` so valid submission requires only Full name and Work email. The success state, consent copy, email validation, and Continue action remain unchanged.

## Verification

Tests will verify the two-line heading structure without replacing `TypewriterPhrase`, the form’s two remaining fields and successful submission, and the absence of the removed text. CSS source assertions will lock the requested viewport heights while real-browser measurement remains the preferred geometry check when browser control is available.
