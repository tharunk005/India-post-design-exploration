# Component guidelines

This document defines the shared component contract. Every component in
`src/components/shared/` must work inside all three design systems without a
variant-specific fork.

- **Read once:** [`design-overview.md`](./design-overview.md) explains the token
  architecture.
- **Rule of thumb:** a component may read a `--ds-*` token or a `ds-*` class.
  It may never import a variant config, a token file or a hex value.

---

## 1. Shared rules for every component

### Styling

1. Use semantic utilities (`bg-canvas`, `text-ink`, `border-line`, ...) or
   `ds-*` classes. These resolve against the nearest design-system scope.
2. Use arbitrary values only for layout mechanics, never for brand colour,
   font family, radius or motion timing.
3. Do not add `dark:` variants. Each design system declares its own
   `color-scheme` and colours.
4. Do not hard-code `#hex`, `rgb()` or named brand colours in TSX.
5. Do not add decorative gradients, glows, glass effects or blur.
6. Do not animate layout properties. Motion is limited to opacity and small
   translations, and must respect reduced motion.

### API

1. Accept `className` so a page can adjust layout, not identity.
2. Spread remaining native props (`...props`) onto the underlying element.
3. Keep element semantics correct: a navigation control is an `<a>`, an action
   is a `<button>`. Never make a `<div>` clickable.
4. Export prop types from the component file and re-export them from
   `src/components/shared/index.ts`.
5. Keep the default export set small and predictable. Named exports only.
6. Comments explain intent and constraints, not obvious syntax.

### Accessibility

1. Every interactive component has a visible focus state. The global
   `[data-design] :focus-visible` rule provides it; do not override it away.
2. Icon-only controls require `aria-label`.
3. Decorative icons use `aria-hidden="true"`.
4. Text inside a control must describe the action, not the appearance.
5. Do not remove text and replace it with an icon unless the meaning is
   universally understood and labelled.
6. Minimum touch target: 44×44px for primary actions.

---

## 2. `DesignSystemScope`

**File:** `src/components/shared/DesignSystemScope.tsx`

Activates one design system for its subtree by rendering `data-design`.

```tsx
<DesignSystemScope design="heritage">
  <Container>...</Container>
</DesignSystemScope>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `design` | `"noir" \| "heritage" \| "evolution"` | required | Must match a registered token file |
| `children` | `ReactNode` | required | — |
| `className` | `string` | — | Layout only, e.g. padding |

Rules:

- Every tree that uses `ds-*` classes or semantic colour utilities must be
  inside a scope.
- Scopes can be nested; the nearest scope wins. Do not nest two different
  directions inside one visual container without an obvious boundary.
- Never render two sibling scopes inside a shared card without a divider; the
  contrast between systems must look intentional.

---

## 3. `Container`

**File:** `src/components/shared/Container.tsx`

Centres content and applies the variant's gutter and maximum width.

```tsx
<Container as="section" size="wide">
  <SectionHeading title="Aerodynamics" />
</Container>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `as` | `div \| section \| header \| footer \| main \| nav` | `div` | Use the semantic element, not a wrapper `div` |
| `size` | `"narrow" \| "default" \| "wide"` | `default` | Reads `--ds-container-*` |
| `className` | `string` | — | Vertical spacing only |

Rules:

- One `Container` per horizontal band. Do not nest containers to fake padding.
- Vertical rhythm belongs on the section, using `--ds-space-section-y`.
- Containers never set background colour; the section or scope does.

---

## 4. `Eyebrow`

**File:** `src/components/shared/Eyebrow.tsx`

A short uppercase label that establishes context above a heading.

```tsx
<Eyebrow>Model history</Eyebrow>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | `ReactNode` | required | Two to five words |
| `className` | `string` | — | Spacing only |

Rules:

- Colour, tracking, weight and case come from the variant's tokens.
- Never use an eyebrow as a heading. It is supporting context.
- Do not use an eyebrow for a sentence or a call to action.

---

## 5. `SectionHeading`

**File:** `src/components/shared/SectionHeading.tsx`

Standard section header: optional eyebrow, an `h2`, and an optional intro.

```tsx
<SectionHeading
  eyebrow="Performance"
  title="Built for the limit"
  description="Every surface is shaped by the same question: what does the lap require?"
/>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Rendered through `Eyebrow` |
| `title` | `string` | required | Rendered as `h2` |
| `description` | `string` | — | Rendered as `ds-body` with a measure limit |
| `align` | `"left" \| "center"` | `left` | Centring is a layout decision, not a default |
| `className` | `string` | — | Layout only |

Rules:

- A page has exactly one `h1`. Use this component for `h2` sections.
- Titles should be statements, not labels. "Built for the limit", not "Section 3".
- Description copy stays under roughly two sentences.
- Do not place two `SectionHeading`s back to back without content between them.

---

## 6. `Button` and `ButtonLink`

**Files:** `src/components/shared/Button.tsx`,
`src/components/shared/button-styles.ts`

Two elements, one appearance contract.

```tsx
<Button variant="primary" icon={ArrowRight} onClick={handleStart}>
  Start the lap
</Button>

<ButtonLink href="/story" variant="secondary" icon={ArrowUpRight} external>
  Read the story
</ButtonLink>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost"` | `primary` | One primary action per view |
| `size` | `"sm" \| "md"` | `md` | `md` uses the variant's control spacing |
| `icon` | `LucideIcon` | — | Rendered after the label |
| `className` | `string` | — | Layout only |

`Button` also accepts native `<button>` props and defaults `type="button"`.
`ButtonLink` requires `href` and accepts native `<a>` props.

Rules:

- Use `Button` for actions and `ButtonLink` for navigation. Do not attach
  `onClick` to a link that does not navigate.
- Primary is a block of accent colour. Secondary is a hairline. Ghost is for
  tertiary controls only. Never render three primaries in one viewport.
- Do not add a second styling system for buttons. Change tokens if a variant
  needs a different look.
- Disabled buttons keep their label readable at 40% opacity.
- The icon is decorative; the text carries the action.

States:

| State | Behaviour |
| --- | --- |
| Hover | Accent becomes `--ds-color-accent-strong` or the border becomes accent |
| Focus visible | 2px `--ds-color-focus` outline with 3px offset |
| Active | Same colour family, no position change |
| Disabled | 40% opacity, pointer events off |

---

## 7. `TextLink`

**File:** `src/components/shared/TextLink.tsx`

An inline editorial link with a small directional arrow.

```tsx
<TextLink href="/archive" external>
  View the archive
</TextLink>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `external` | `boolean` | `false` | Adds `target="_blank"` and `rel="noopener noreferrer"` |
| `className` | `string` | — | Layout only |

Rules:

- Use for navigation inside running text or as a tertiary action.
- Do not use it as the only action in a hero; use a button.
- The arrow travels 2px diagonally on hover and stops under reduced motion.
- Link text must describe the destination. Never "Click here".

---

## 8. `TokenSwatch`

**File:** `src/components/shared/TokenSwatch.tsx`

Displays a palette token by reference. Used by documentation surfaces.

```tsx
<TokenSwatch label="Champagne" token="--ds-color-accent" value="#C9B08A" />
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `label` | `string` | required | Human name |
| `token` | `string` | required | CSS custom property name |
| `value` | `string` | — | Optional technical value |
| `className` | `string` | — | Layout only |

Rules:

- The swatch paints with `var(--token)`, so it cannot drift from the token file.
- Only pass `value` in documentation contexts. A landing page should not display
  hex values.
- The colour block is decorative; the label and token carry the information.

---

## 9. `Reveal`

**File:** `src/components/shared/Reveal.tsx`

A single enter animation for content blocks, driven by a variant motion preset.

```tsx
<Reveal preset={system.motion} delayMs={index * system.motion.staggerMs}>
  <article>...</article>
</Reveal>
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `preset` | `MotionPreset` | required | From the active variant's `config.ts` |
| `delayMs` | `number` | `0` | Usually the index times the stagger |
| `className` | `string` | — | Layout only |

Rules:

- The component is a client component by design; keep it around content, not
  around interactive state.
- Animation runs once when the block enters the viewport.
- `useReducedMotion` removes the wrapper animation entirely.
- Never wrap a page in a single `Reveal`; animate meaningful blocks.
- Do not add parallax, rotation, scale or looping motion.
- Framer Motion numbers are mirrored in the variant config and its token file.
  Update both together.

---

## 10. Variant expression cheatsheet

The same component produces a different result because tokens change:

| Component | NOIR | HERITAGE | E-VOLUTION |
| --- | --- | --- | --- |
| `Eyebrow` | Champagne, wide tracking | Racing red, editorial | Electric blue, mono |
| `Button` primary | Champagne, square, dark label | Racing red, square, ivory label | Electric blue, 2px radius, white label |
| `Button` secondary | Silver hairline | Ink hairline | Cool hairline |
| `TextLink` | Champagne | Racing red | Electric blue |
| `SectionHeading` | Light Cormorant, uppercase | Heavy Archivo, uppercase | Space Grotesk, sentence case |
| `Reveal` | 900ms, 24px | 520ms, 14px | 420ms, 10px |

If a row in this table cannot be produced by tokens alone, the component API is
wrong. Fix the token vocabulary, not the component.

---

## 11. Adding a new shared component

1. Confirm at least two directions need it. One-direction needs belong in that
   direction's page code, not in `shared/`.
2. Create the file in `src/components/shared/`, named in PascalCase.
3. Use semantic tokens and `ds-*` classes only.
4. Accept `className`, spread native props, and choose the correct element.
5. Add a comment explaining when to use it and any hard constraint.
6. Re-export it and its prop types from `index.ts`.
7. Document it here with props, rules and accessibility notes.
8. Verify it inside all three scopes at mobile and desktop widths.
9. Run `npm run lint`, `npm run typecheck` and `npm run build`.

---

## 12. Review checklist

Before merging a component or a page that uses one:

- [ ] No hex values, font names or motion durations in TSX.
- [ ] No `dark:` classes and no variant conditionals in shared code.
- [ ] Focus state is visible in every scope.
- [ ] Text contrast meets 4.5:1 at body size.
- [ ] Icon-only controls have an accessible name.
- [ ] Motion is opacity plus a small translation, and respects reduced motion.
- [ ] The component renders correctly in NOIR, HERITAGE and E-VOLUTION.
- [ ] Loading, empty and error states are considered (for future data views).
- [ ] Lint, typecheck and production build pass.
