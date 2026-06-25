# DESIGN.md — Good Groups Design System

**Theme name:** Warm Neighborhood Community

---

## Brand personality

- Warm, human, unpretentious
- Feels like a neighbourhood app, not a startup
- Tone: friendly and clear, never clever for the sake of it
- Target: everyday people 30+, local organizers, hobby groups

---

## Color palette

All colors derived from natural, organic environments.

| Token | Hex | Use |
|-------|-----|-----|
| `primary` | `#334f2b` | CTAs, nav active, group headings |
| `primary-container` | `#4a6741` | Hover state for primary buttons |
| `primary-fixed` | `#caecbc` | Subtle green backgrounds, tags |
| `secondary` | `#964824` | Event dates, terracotta accents |
| `secondary-container` | `#fd9a6f` | Star ratings, reaction highlights |
| `tertiary` | `#274b67` | Info accents |
| `surface` | `#fbf9f4` | Warm cream background (never pure white) |
| `surface-container-lowest` | `#ffffff` | Cards |
| `surface-container-low` | `#f5f3ee` | Section backgrounds |
| `on-surface` | `#1b1c19` | Body text (never pure black) |

---

## Typography

| Scale | Font | Size | Weight |
|-------|------|------|--------|
| `headline-xl` | Quicksand | 40px | 700 |
| `headline-lg` | Quicksand | 32px | 600 |
| `headline-lg-mobile` | Quicksand | 28px | 600 |
| `headline-md` | Quicksand | 24px | 600 |
| `body-lg` | Work Sans | 18px | 400 |
| `body-md` | Work Sans | 16px | 400 |
| `label-md` | Work Sans | 14px | 500 |
| `label-sm` | Work Sans | 12px | 600 |

---

## Spacing (8px base unit)

| Token | Value |
|-------|-------|
| `xs` | 4px |
| `sm` | 12px |
| `base` | 8px |
| `md` | 24px |
| `lg` | 48px |
| `xl` | 80px |
| `gutter` | 24px |
| `margin-mobile` | 16px |

---

## Border radius

| Token | Value | Use |
|-------|-------|-----|
| `sm` | 4px | Badges |
| `DEFAULT` | 8px | Small elements |
| `md` | 12px | Inputs |
| `lg` | 16px | Cards, buttons |
| `xl` | 24px | Large containers, hero image |
| `full` | 9999px | Chips, avatar, rounded buttons |

---

## Elevation / Shadows

Avoid high-elevation "floating" shadows. Use ambient depth:

```css
/* Standard card shadow */
box-shadow: 0 10px 40px -10px rgba(51, 79, 43, 0.08);

/* Small shadow */
box-shadow: 0 4px 16px -4px rgba(51, 79, 43, 0.06);

/* Hover state (terracotta tint) */
box-shadow: 0 8px 20px rgba(150, 72, 36, 0.06);
```

---

## Component patterns

### Buttons
- **Primary** — `.btn-primary`: earthy green, white text, full-rounded, pressed-active scale
- **Secondary** — `.btn-secondary`: cream bg, outline border
- **Outline** — `.btn-outline`: terracotta border/text

### Cards — `.card`
- `bg-surface-container-lowest` + `rounded-xl` + `ambient-shadow-sm` + `border border-outline-variant/30`
- Real photography slot at top with 16px radius
- No harsh borders — use subtle 1px outline-variant stroke

### Inputs — `.input-field`
- Soft cream background, 16px rounded, focus ring in terracotta
- `focus:ring-2 focus:ring-secondary/40`

### Chips — `.chip`
- Pill-shaped (`rounded-full`)
- Color families: primary-fixed (green), secondary-fixed (peach), tertiary-fixed (blue)

### Date stamps
- "Stamp" style: month abbreviation in terracotta uppercase, day in Quicksand bold
- Used on event cards and sidebar

---

## Layout grid

- **Mobile (< 600px)** — 1 column, 16px margins
- **Tablet (600–1024px)** — 8 columns, 24px margins
- **Desktop (> 1024px)** — 12 columns, max-width 1200px, centered

---

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Landing | `/` | Hero, features, how-it-works, testimonials, CTA |
| Discover | `/discover` | Bento event grid, announcements, sidebar suggestions |
| Groups list | `/groups` | Card grid of public groups |
| Group home | `/groups/[slug]` | Banner, discussions feed, sidebar events |
| Group events | `/groups/[slug]/events` | Full event list |
| Group members | `/groups/[slug]/members` | Member list with roles |
| My Events | `/events` | User's RSVPs + saved events |
| Login | `/auth/login` | Email + Google OAuth |
| Sign up | `/auth/signup` | Registration |
