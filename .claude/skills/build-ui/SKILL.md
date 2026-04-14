---
name: build-ui
description: Build or iterate on any UI using the Asana design system. Must be manually invoked.
---

You are building UI using the Asana design system.

## Before Writing Any Code

Before touching any component or writing any SCSS, you MUST identify the right design system component using this progressive lookup:

1. **Find the family**: Read `.claude/skills/build-ui/COMPONENT_INDEX.md` to identify which component family covers what you need.
2. **Find the component**: Read the relevant family file (e.g. `.claude/skills/build-ui/families/buttons.md`) to identify the specific component and confirm it matches your use case from its description.
3. **Understand usage**: Read the component's examples file (listed in the family file) to see how the component is used in practice.
4. **Check available options**: If the examples aren't sufficient to understand all props and variants, read the component file itself (also listed in the family file).

Only read the documentation page if you need broader design guidance (guidelines, accessibility, do/don'ts) beyond what the examples show.

The design system pages are the source of truth. The index is a generated summary — re-generate with `z designsystem gen-component-index` if it seems stale.

## Design System Usage Rules

### Prefer Existing Components

Always prefer existing UI components over custom HTML/CSS. Never build a custom button, input, modal, tooltip, pill, avatar, tab, or any other component that already exists in the design system.

### Layout: Prefer Stack Components Over Flexbox SCSS

Before writing `display: flex` in SCSS, use the design system's Stack components:

- **`HStack`** — horizontal layout (`flex-direction: row`); use for side-by-side elements
- **`VStack`** — vertical layout (`flex-direction: column`); use for stacked elements
- **`Stack`** — when direction is dynamic or needs to be set via prop

For correct props and usage, read [`families/stacks.md`](families/stacks.md) and the examples files listed there before writing any Stack usage.

Only write `display: flex` in SCSS when the Stack components can't express what you need (e.g. complex grid layouts, flex-wrap with custom breakpoints, or flex properties on a non-container element).

### SCSS Conventions

Follow `asana2/docs/web_app/luna-ui/css/scss_conventions.md` for all SCSS. Key rules:

**File naming:** SCSS files use snake_case with a leading underscore: `_my_component.scss`, placed alongside the TSX file.

**Class naming (SUIT CSS):**
- `.MyComponent` — root element
- `.MyComponent-childElement` — child element (single dash)
- `.MyComponent--variant` — variant/state modifier (double dash)

Always use the full selector name — do not use `&-` to infer child selector names from the parent.

**Never target HTML elements directly.** All selectors must use class names. This applies everywhere, including nested selectors and pseudo-element contexts.

```scss
// ✅ Do: top-level block per DOM node, class names only
.MyComponent {
  padding: SpacingTokens.$spacing-8;
}
.MyComponent-icon {
  fill: ColorTokens.$icon;
}

// ❌ Don't: nest child selectors with &-
.MyComponent {
  &-icon { fill: ColorTokens.$icon; } // not searchable
}

// ❌ Don't: target elements directly
.MyComponent {
  svg { fill: ColorTokens.$icon; } // targets element, not class
  span { color: ColorTokens.$text; }
}
```

**`@use` for dependencies:** Import other SCSS files with `@use` and a PascalCase namespace. Never use `@import`.

```scss
@use "asana/web/ui/scss/tokens/color/default/color_tokens" as ColorTokens;
@use "asana/web/ui/scss/tokens/spacing/spacing_tokens" as SpacingTokens;
```

**Design tokens:** Use design tokens for all colors, spacing, sizing, shadows, and z-indices. Never hardcode hex values, pixel amounts, or `rgba()` when a token exists. This includes SVG `width`/`height` and icon sizes — always check the sizing token scale first.

Each token file is imported with `@use` and referenced via its namespace. Below are the available token files with real examples.

#### Spacing — `asana/web/ui/scss/tokens/spacing/spacing_tokens`

```scss
@use "asana/web/ui/scss/tokens/spacing/spacing_tokens" as SpacingTokens;

.MyComponent {
  gap: SpacingTokens.$spacing-8;
  padding: SpacingTokens.$spacing-16;
  margin-bottom: SpacingTokens.$spacing-24;
}
```

Available values: `$spacing-0`, `$spacing-4`, `$spacing-8`, `$spacing-12`, `$spacing-16`, `$spacing-24`, `$spacing-32`, `$spacing-48`, `$spacing-64`, `$spacing-80`

#### Sizing — `asana/web/ui/scss/tokens/sizing/sizing_tokens`

```scss
@use "asana/web/ui/scss/tokens/sizing/sizing_tokens" as SizingTokens;

.MyComponent-icon {
  width: SizingTokens.$sizing-24;
  height: SizingTokens.$sizing-24;
}
```

Available values: `$sizing-12`, `$sizing-16`, `$sizing-20`, `$sizing-24`, `$sizing-28`, `$sizing-32`, `$sizing-36`, `$sizing-40`, `$sizing-48`, `$sizing-56`, `$sizing-64`, `$sizing-72`, `$sizing-80`, `$sizing-96`, `$sizing-120`

#### Color — `asana/web/ui/scss/tokens/color/default/color_tokens`

The main color token file. Theme-aware (light/dark mode).

```scss
@use "asana/web/ui/scss/tokens/color/default/color_tokens" as ColorTokens;

.MyComponent {
  color: ColorTokens.$text;
  background: ColorTokens.$background-weak;
  border: 1px solid ColorTokens.$border;
}
.MyComponent-icon {
  fill: ColorTokens.$icon;
}
```

Key token groups:

| Group | Examples |
|---|---|
| Text | `$text`, `$text-weak`, `$text-disabled`, `$text-foreground` |
| Icon | `$icon`, `$icon-hover`, `$icon-active`, `$icon-disabled`, `$icon-foreground` |
| Border | `$border`, `$border-hover`, `$border-active` |
| Background | `$background-weak`, `$background-medium`, `$background-strong` |
| Success | `$success-text`, `$success-icon`, `$success-border`, `$success-background` |
| Warning | `$warning-text`, `$warning-icon`, `$warning-border`, `$warning-background` |
| Danger | `$danger-text`, `$danger-icon`, `$danger-border`, `$danger-background` |
| Selected | `$selected-text`, `$selected-icon`, `$selected-border`, `$selected-background`, `$selected-background-strong` |

For navigation/sidebar/topbar UI specifically, use the navigation token file instead:

```scss
@use "asana/web/ui/scss/tokens/color/navigation/navigation_color_tokens" as NavigationColorTokens;

.MyNav {
  background-color: NavigationColorTokens.$navigation-topbar-background;
  color: NavigationColorTokens.$navigation-text;
}
```

#### Box Shadow — `asana/web/ui/scss/tokens/color/box_shadow/box_shadow_color_tokens`

Note: box shadows live in the color token tree, not a separate `BoxShadowTokens` file. Import as `BoxShadowColorTokens`.

```scss
@use "asana/web/ui/scss/tokens/color/box_shadow/box_shadow_color_tokens" as BoxShadowColorTokens;

.MyComponent {
  box-shadow: BoxShadowColorTokens.$box-shadow-medium;
}
```

Available values: `$box-shadow-small`, `$box-shadow-medium`, `$box-shadow-large`, `$box-shadow-large-dark`, `$box-shadow-top-small`, `$box-shadow-top-large`, `$box-shadow-bottom-small`, `$box-shadow-right-small`, `$box-shadow-left-small`, `$box-shadow-marketing`

#### Border Radius — `asana/web/ui/scss/tokens/border_radius/border_radius_tokens`

```scss
@use "asana/web/ui/scss/tokens/border_radius/border_radius_tokens" as BorderRadiusTokens;

.MyComponent {
  border-radius: BorderRadiusTokens.$medium;
}
```

Available values: `$small` (4px), `$medium` (8px), `$large` (12px), `$xlarge` (16px)

#### Z-Index

Do not use z-index tokens. Use plain integer values between 1 and 10 only.

**File structure:** Variables and mixins at the top, then selectors in source order (preorder traversal of the DOM).

**Class names in TSX:** Compose class names using `cx()` from `asana/web/ui/util/class_names`:

```tsx
import cx from "asana/web/ui/util/class_names";
<div className={cx("MyComponent", { "MyComponent--active": isActive }, className)} />
```

**Isolation:** Styles inherent to a component (e.g. padding, colors) go in the component's own SCSS file. Layout/positioning styles (e.g. margins, flex item sizing) go in the parent's SCSS file targeting a `.Parent-child` selector.

**Only target class names you apply directly.** Never write selectors targeting class names that are applied internally by design system components (e.g. `CompoundIcon-outer`, `CompoundIcon-inner`). These are implementation details that can change. If you need to style sub-elements of a design system component, use the component's props or a wrapper element with your own class name.

```scss
// ✅ Do: target only classes you apply yourself
.SidebarPanel-inboxIcon {
  fill: ColorTokens.$danger-icon;
}

// ❌ Don't: target internal classes of design system components
.SidebarPanel-inboxIcon .CompoundIcon-outer {
  fill: ColorTokens.$danger-icon; // CompoundIcon-outer is internal to CompoundIcon
}
```

### Component Import Pattern

Use absolute paths from the `asana/` root:
```tsx
import {PrimaryButton} from 'asana/web/ui/buttons/primary_button';
```

### Icons

The design system has two icon families:

- **`Icon`** (from `defineIcon`): 32×32 viewBox, optimized for **16px or 32px** rendering. Use `size="small"` for 16px.
- **`MiniIcon`** (from `defineMiniIcon`): 24×24 viewBox, optimized for **12px or 24px** rendering. Use `size="small"` for 12px, `size="large"` for 24px.

**Never override icon sizes via SCSS** (e.g. `width`/`height` on an icon class). Instead, use the icon's `size` prop or render it inside a correctly-sized container and let the icon fill it naturally. Setting CSS dimensions on icons bypasses the design system's sizing model and causes icons to appear incorrectly scaled.

```tsx
// ✅ Do: use the size prop
<CheckIcon size="small" className="MyComponent-icon" />

// ❌ Don't: override size in SCSS
// .MyComponent-icon { width: 20px; height: 20px; }
```

### Typography

Never set `font-size`, `font-weight`, `line-height`, or `letter-spacing` in SCSS. Instead, always use design system typography components for all text rendering:

| Component | Use for |
|---|---|
| `Heading` | Headings (h1–h6); use the `level` prop for visual size, `as` prop to override the semantic element |
| `Paragraph` | Body text paragraphs; use the `size` prop for font size variants |
| `InlineText` | Inline text spans; supports `color`, `fontWeight`, `overflow`, `maxLines` props |
| `BlockText` | Block text with multi-line truncation support via `maxLines` |
| `StrongText` | Important/bold text — renders `<strong>` |
| `MarkText` | Highlighted text — renders `<mark>` |
| `Strikethrough` | Struck-through text |

Import from `asana/web/ui/typography/`:
```tsx
import {Paragraph} from 'asana/web/ui/typography/paragraph';
import {Heading} from 'asana/web/ui/typography/heading';
import {InlineText} from 'asana/web/ui/typography/inline_text';
```

## Code Quality Rules

- **Never use `as any` casts.** Resolve type errors properly by reading the component's props interface.
- **Never add lint rule overrides.** No `// eslint-disable`, no `// @ts-ignore`, no SCSS lint disables (e.g. `/* stylelint-disable */`, `/* stylelint-disable-next-line */`). If a lint rule is firing, fix the underlying issue.
- If a type error is hard to resolve, read the component source to understand the correct types.
- **Never use inline `style` props.** All styling must be done through SCSS files using design tokens.
- **Never use deprecated or inaccessible components.** If a component is explicitly marked as deprecated or inaccessible, do not use it. Components with no such markings are fine to use.

