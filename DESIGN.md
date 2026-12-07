---
name: SariTally
description: Utang, benta, at stock ng sari-sari store, sa phone na meron ka na.
colors:
  ink: "#15181a"
  body: "#545b60"
  faint: "#646b70"
  line: "#e6e8e6"
  wash: "#f4f5f2"
  paper: "#ffffff"
  leaf: "#0d6b47"
  leaf-dark: "#0a5538"
  leaf-wash: "#e7f2ec"
  utang: "#b8460b"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  display-close:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  quote:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: 1.375
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  figure:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    fontFeature: "tnum"
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  caption:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
rounded:
  pill: "9999px"
  item: "16px"
  sheet: "24px"
  slab: "28px"
spacing:
  gutter: "24px"
  row-y: "20px"
  list-y: "24px"
  section-y: "80px"
  section-y-wide: "112px"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.leaf-dark}"
  button-on-dark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-on-dark-hover:
    backgroundColor: "{colors.leaf-wash}"
  button-quiet:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 16px"
  nav-link:
    textColor: "{colors.body}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  nav-link-hover:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
  input-phone:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 6px 6px 20px"
  signup-success:
    backgroundColor: "{colors.leaf-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.item}"
    padding: "16px 20px"
  closing-slab:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.paper}"
    rounded: "{rounded.slab}"
    padding: "80px 56px"
  menu-sheet:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.sheet}"
    padding: "12px"
---

# Design System: SariTally

## Overview

**Creative North Star: "The Store Notebook, Added Up"**

SariTally plays the category standard straight: a white page, near-black ink, one bottle-green voice, and type doing almost all of the work. The hero is a single column: an extra-bold headline at poster scale, a short lead, and the mobile-number form, with nothing beside it competing for the eye. Below it, structure comes from hairline rules, real tables and definition lists, and generous whitespace, never from boxes.

Density is low throughout. Sections breathe on an 80 to 112px vertical rhythm inside a 72rem container, and most split into an asymmetric heading-plus-content grid on wide screens. Color is semantic before it is decorative: green means act (and marks the one word the headline wants remembered), and the only other hue, burnt orange, appears only when a signup entry is wrong. Rhythm down the page comes from three tonal grounds, wash, ink, and a rounded green slab, rather than from cards.

Motion is brief and quiet: the hero settles in, the FAQ answers slide open, the mobile menu drops into place, and the signup confirmation slides in. Every motion has a reduced-motion fallback.

**Key Characteristics:**
- White ground, near-black ink, one green accent; orange only for form errors.
- Figtree throughout, extra-bold and tightly tracked at display size; tabular figures on every peso, phone number, and count.
- Hairline dividers and fully rounded pills; no content cards.
- Three tonal grounds carry the rhythm: a wash band for the comparison table, an ink band for pricing, a rounded green slab to close.
- Copy is Tagalog, so line lengths and headline wraps must hold up for longer words.

## Colors

A restrained, nearly monochrome palette with one hue for action and one for error.

### Primary
- **Bottle Green** (leaf): primary actions (the "Magsimula" pills), the one highlighted word in the hero headline, the "SariTally" column head in the comparison table and its check marks, the focus ring, caret, text-selection tint, the green stroke in the logo, and the closing slab ground.
- **Deep Bottle Green** (leaf-dark): hover state of every green button. Never used at rest.
- **Mint Wash** (leaf-wash): the signup success panel, and the hover of the white button on the green slab.

### Secondary
- **Burnt Orange** (utang): signup error states only, the phone field's error border and the error message under it. Nothing else on the page uses it.

### Neutral
- **Counter Ink** (ink): headlines, primary text, the pricing band ground, the menu scrim (at 25%), and the comparison table's hairlines (at 10 to 15%).
- **Slate Body** (body): paragraph copy, nav links, footer links, field labels.
- **Pencil Grey** (faint): captions, meta text, placeholders, the "+63" prefix, table column heads, the FAQ plus icon. Passes 4.5:1 on white and on wash.
- **Hairline** (line): every divider on white, the nav's bottom border, the menu sheet border.
- **Shelf Wash** (wash): the comparison band, quiet pill buttons, nav hover, menu button.
- **Paper** (paper): the page ground, nav (at 92%), and menu sheet.

### Named Rules
**The One Voice Rule.** Bottle green is the only accent. There is no secondary brand color, no gradient, and no tinted ground other than wash, ink, and the closing green slab.

**The Orange Means Wrong Rule.** Burnt orange is reserved for error states. It never decorates, highlights, or marks a section.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Figtree
**Label/Mono Font:** Figtree with tabular numerals (`font-variant-numeric: tabular-nums`)

**Character:** One friendly geometric sans across every role. Weight and tracking do the hierarchy work: 800 with tight negative tracking for the two display moments, 700 for section heads, 400 for reading copy.

### Hierarchy
- **Display** (800, 6rem desktop / 4.5rem from 640px / 2.9rem mobile, 1.02, -0.04em desktop / -0.035em below): the hero headline only, balanced wrap, max 64rem wide. At most one word in green.
- **Display Close** (800, 3.75rem / 2.25rem mobile, 1.05, -0.03em): the closing call on the green slab.
- **Headline** (700, 2.6rem / 1.875rem mobile, 1.1, tight tracking): every section head, balanced wrap, held to roughly 36 to 42rem.
- **Quote** (500, 2rem / 1.5rem mobile, snug, tight tracking): the lead testimonial.
- **Lead** (400, 1.25rem / 1.125rem mobile, relaxed): the hero subcopy, max 36rem.
- **Title** (600, 17px FAQ questions; 1rem semibold for definition terms and table row heads).
- **Body** (400, 1rem, 1.625): all reading copy in Slate Body, 28 to 42rem measure.
- **Figure** (600, 1.125rem, tabular): the pricing facts on the ink band.
- **Label** (600, 0.875rem): buttons, footer headings, figcaption names; nav links at 500.
- **Caption** (0.75rem): the footer legal line.

### Named Rules
**The Tabular Figures Rule.** Every peso amount, phone number, and count uses tabular figures.

**The Weight Ladder Rule.** Hierarchy comes from weight and size steps (800, 700, 600, 500, 400) in one family. No second typeface, no all-caps labels.

## Layout

A single centered column of max 72rem with 24px side gutters. Sections stack with 80px vertical padding on mobile and 112px from 640px up (the pricing band uses 80 to 96px). The hero is one column, vertically centered, and fills the first viewport on desktop (viewport minus the 68px sticky nav). Other sections split into asymmetric two-column grids from 1024px (1fr/1.2fr, 1.2fr/1fr, 1fr/2fr, 1.3fr/1fr) and collapse to one column with the heading first.

The comparison is a real table on desktop and restacks each row into a single-column block with cross and check marks below 768px. The pricing facts run 1, 2, then 4 columns. The footer is a 2-column grid that becomes 1.6fr plus three link columns from 768px.

Lists separate items with hairlines and 20 to 24px vertical padding, not gaps between boxes. A section boundary is either a top hairline or a full-bleed tonal band, never both. The closing slab is inset 12px (24px from 640px) from the viewport edges.

## Elevation & Depth

The page is flat. The one shadow belongs to the mobile menu sheet, which floats over a 25% ink scrim. The sticky nav is the only translucent surface (white at 92% with a light backdrop blur). Everything else separates by hairline or tonal ground.

### Shadow Vocabulary
- **Sheet drop** (`box-shadow: 0 24px 48px -20px rgba(21,24,26,0.35)`): the mobile menu sheet only.

### Named Rules
**The Flat Page Rule.** Content never casts a shadow. Depth is reserved for transient overlays.

## Shapes

Two shape languages. Everything interactive is a full pill (9999px): buttons, nav links, the phone field, the round menu button. Containers use large soft corners: 28px for the closing green slab, 24px for the mobile menu sheet, 16px for the signup success panel and menu items. Section structure has no corners: it is ruled with 1px hairlines in line on white, ink at 10 to 15% on wash, and white at 15% on ink.

## Components

### Buttons
Rounded, solid, and quietly confident; one green at a time.
- **Shape:** full pill (9999px).
- **Primary:** Bottle Green with white label text (600, 14px), 10px by 20px, with a 15px trailing arrow inside the signup field.
- **Hover / Focus:** background deepens to Deep Bottle Green with a color transition; focus is the global 2px green outline at 2px offset.
- **On dark (the green slab):** white pill with ink text; hover turns Mint Wash.
- **Quiet:** Shelf Wash pill with ink text (mobile "Mag-log in", the 40px round menu button).

### Inputs / Fields
- **Phone field:** a pill with a 2px ink-at-15% border holding the "+63" prefix, the input, and the submit button inside it (6px padding, 20px left). Focus-within turns the border Bottle Green; the input suppresses its own outline. On the green slab the border is white at 25% over white at 5%, focusing to solid white.
- **Error:** the border turns Burnt Orange and the hint line below swaps to the error message in Burnt Orange.
- **Hint line:** always present below the field with its height reserved, so errors do not shift layout.
- **Success:** the form is replaced by a 16px-rounded Mint Wash panel (white at 10% on the slab) with a round green check and the confirmed number in tabular figures; it slides in.

### Navigation
Sticky top bar with a hairline bottom border and frosted white ground. Logo left; from 768px, pill links in Slate Body (14px, 500) that gain a wash background and ink text on hover, then "Mag-log in" in ink and a green "Magsimula nang libre" pill. Below 768px a round wash menu button opens a floating 24px-rounded sheet inset 12px from the edges, with large 18px semibold links, a hairline, and a two-up "Mag-log in" / "Magsimula nang libre" row, over a 25% ink scrim. Escape and scrim tap close it.

### Comparison Table
A real three-column table on the wash band, bounded top and bottom by ink-at-15% rules with ink-at-10% row rules, no outer box. Column heads in Pencil Grey, the SariTally column head in green. Below 768px each row stacks with a grey cross before the notebook answer and a green check before the SariTally answer.

### Closing Slab
A 28px-rounded Bottle Green block, inset from the viewport, carrying the Display Close headline, a white-at-80% lead, and the on-dark signup form.

## Do's and Don'ts

### Do:
- **Do** keep Bottle Green for actions, the one highlighted headline word, and SariTally's side of a comparison.
- **Do** reserve Burnt Orange for error states.
- **Do** set every peso, phone number, and count in tabular figures.
- **Do** structure content with hairline rules and section padding of 80px / 112px.
- **Do** make every interactive control a full pill, and use 16 to 28px corners only for real containers.
- **Do** use one extra-bold Figtree headline per page at display size, tracked -0.035em to -0.04em, with balanced wrapping so long Tagalog words break cleanly.
- **Do** label sample prices, store names, and reviews as placeholders in visible text.
- **Do** give every animation a reduced-motion fallback (a 250ms fade from 0.25 opacity, or no transform).

### Don't:
- **Don't** wrap sections or features in bordered or shadowed cards; the comparison is a hairline table, the features a ruled definition list.
- **Don't** introduce a second accent hue, gradients, or tinted grounds beyond wash, ink, and the closing green slab.
- **Don't** use orange decoratively, for emphasis, or for anything that is not an error.
- **Don't** add a second typeface or uppercase tracked labels.
- **Don't** put a shadow on anything that is not a transient overlay.
