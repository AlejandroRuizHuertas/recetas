---
name: Recetario
description: A home recipe book read on a phone propped in the kitchen, laid out as an alphabetical reference index.
colors:
  cover-red: "#d8341e"
  cover-red-deep: "#b02a17"
  on-red-soft: "#ffe1da"
  index-yellow: "#f2c230"
  index-yellow-soft: "#fbedb8"
  ink: "#141414"
  ink-soft: "#4a4a4a"
  paper: "#ffffff"
  paper-tint: "#f3f3f1"
  rule: "#e2e2e0"
  danger: "#b02a17"
typography:
  brand:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "2.875rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  display:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  entry:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.2
  reading:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.2
  letter:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    letterSpacing: "0.04em"
  step-numeral:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1
rounded:
  none: "0"
spacing:
  gutter: "16px"
  gutter-wide: "32px"
  rail: "28px"
  rail-wide: "36px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "#333333"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  button-ghost-hover:
    backgroundColor: "{colors.paper-tint}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  button-on-cover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "44px"
  button-on-cover-hover:
    backgroundColor: "{colors.index-yellow}"
  count-tag:
    backgroundColor: "{colors.index-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "3px 8px"
    typography: "{typography.label}"
  search-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "50px"
    width: "560px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
    height: "48px"
  index-entry:
    textColor: "{colors.ink}"
    typography: "{typography.entry}"
    padding: "12px 8px 12px 0"
  index-entry-hover:
    backgroundColor: "{colors.paper-tint}"
  thumb-tab-current:
    backgroundColor: "{colors.cover-red}"
    textColor: "{colors.paper}"
    width: "24px"
  step-current:
    backgroundColor: "{colors.index-yellow}"
    textColor: "{colors.ink}"
---

# Design System: Recetario

## Overview

**Creative North Star: "The Kitchen Reference Book"**

Recetario is the cookbook that lives on the counter, not the food blog that lives on a feed. The home screen is a book's alphabetical index: a red cover printed full-bleed across the top, then entries listed under bold letter headings, separated by hairline rules, with a vertical A–Z thumb index on the right edge like the notched tabs of a reference book. Opening an entry reads like turning to its page: the red cover again carries the title, then ingredients and numbered steps set large enough to read from arm's length while cooking.

The world is printed matter. Square corners everywhere, flat solid colour, rules instead of boxes, one hyperlegible typeface at three weights. Colour is spent sparingly and by job: red owns covers and the index's wayfinding, yellow marks where you are (the count on the cover, the step you are on), and everything else is ink on white. Entries carry only a photo and a title; recipes have no catalogue numbers. It refuses the photo wall of rounded cards, soft pastels, and floating shadows.

**Key Characteristics:**
- Full-bleed red cover on every surface, white type on it.
- Alphabetical index with letter headings, hairline-ruled entries, and a sticky A–Z thumb rail.
- One family (Atkinson Hyperlegible Next) at 400, 700, 800; no second face.
- Zero radius, zero shadows; structure comes from 2px ink rules and 1px hairlines.
- Yellow means "you are here"; it is never decoration.

## Colors

Book-white paper, near-black ink, one cover red and one index yellow; a palette taken from a printed reference book.

### Primary
- **Cover Red** (#d8341e): Every masthead (`.cover`) full-bleed, the browser theme colour, index letter headings, step numerals and ingredient-line numerals in the editor, the current thumb-index tab, the empty-photo bowl drawing, and the text caret.
- **Cover Red Deep** (#b02a17): Darker red shared with the danger role; destructive buttons and error text and borders.
- **On-Red Soft** (#ffe1da): Secondary text on the red cover (ingredient and step counts under a recipe title).

### Secondary
- **Index Yellow** (#f2c230): The count tag on the home cover, the current step band, text selection, focus outlines on the search field and form inputs, the search pending bar, the skip link, the on-cover button hover, and the switch thumb when on.
- **Index Yellow Soft** (#fbedb8): The "resume where you left off" strip on the recipe page.

### Neutral
- **Ink** (#141414): All body text, primary buttons, 2px structural rules, input borders, the default focus outline.
- **Ink Soft** (#4a4a4a): Help text, status lines, counts, footer text.
- **Paper** (#ffffff): Page ground, search field, inputs.
- **Paper Tint** (#f3f3f1): Hover ground for entries, ghost buttons and icon buttons; the empty-photo ground.
- **Rule** (#e2e2e0): 1px hairlines between index entries, ingredients, steps and editor lines.

### Named Rules
**The Cover Rule.** Red is a printed cover, not an accent: it fills the full width of the masthead on every surface and otherwise appears only as small wayfinding marks (letter headings, step numerals, the current thumb tab). Never use red for a large panel inside the page body.

**The You-Are-Here Rule.** Yellow marks position or focus only: the count, the current step, selection, keyboard focus on fields, progress. If a yellow element does not answer "where am I" or "what is happening", it is wrong.

## Typography

**Body Font:** Atkinson Hyperlegible Next (fallback system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif), loaded through next/font at 400, 700 and 800. One family does every job; hierarchy comes from weight and size, and from 800 with tight negative tracking at display sizes. Tabular numerals are on globally.

### Hierarchy
- **Brand** (800, 2.875rem rising to 3.5rem at 720px, line-height 0.95, -0.03em): The "Recetario" wordmark on the home cover only; 1.5rem on secondary covers.
- **Display** (800, 2.25rem rising to 3rem at 720px, 1.05, -0.025em): Recipe title on the cover.
- **Headline** (800, 1.75rem, 1.15, -0.02em): Empty-state headings.
- **Title** (800, 1.25rem, -0.01em): Section heads ("Ingredientes", "Pasos"); index entry titles also step up to 1.25rem at 720px.
- **Entry** (700, 1.125rem, 1.2): Index entry titles on phone.
- **Reading** (400, 1.125rem, 1.4 for ingredients, 1.55 for steps, measure 68ch): The text read while cooking.
- **Body** (400, 1.0625rem, 1.5): Default text and inputs.
- **Label** (700, 0.9375rem): Buttons, field labels, tags, the count.
- **Letter** (800, 0.8125rem, +0.04em, red): Index letter headings over a 2px ink rule.
- **Step Numeral** (800, 1.75rem, line-height 1, red; ink on the current step): The step number in a 48px left column.

### Named Rules
**The One Voice Rule.** One family at three weights. Never add a display face or a monospace; size and weight 800 carry every heading.

## Layout

Content sits in a 1120px max-width container centred on the page; the cover's inner content uses the same width, so body and cover share a left edge. The gutter is 16px on phone and 32px from 720px.

The home index is a flex row: entries take the remaining width, and the A–Z thumb rail (28px, 36px from 720px) sits sticky on the right at full viewport height, letters flexing between 15px and 26px tall. On phone each entry is a two-column grid (64px square photo, title). From 720px the letter groups flow in two CSS columns (32px gap) like a printed index, each entry stacking a 4:3 photo over its title; from 1040px, three columns. Entries never break across columns.

The recipe page puts a 4:3 photo (21:9 from 1040px, capped at min(48vh, 520px)) under the cover, inset by the gutter from 720px. From 720px ingredients and steps split 5fr / 7fr with a 48px gap, the ingredients column sticky. Forms align to the cover's left edge with content capped at 720px (440px for the narrow sign-in and password forms). Spacing is a loose 4px-based rhythm (8, 12, 16, 20, 28, 32, 48px) with section heads at a fixed 84px minimum height so both columns' rules line up. Breakpoints: 720px and 1040px, plus 419px to drop secondary button words.

## Elevation & Depth

Flat. There are no shadows anywhere in the system; depth is never simulated. Structure comes from rules: 2px solid ink under letter headings, section heads, above form actions and the footer; 1px hairlines (#e2e2e0) between entries and lines. Hover is a tonal ground change to Paper Tint. The only layered elements are the sticky thumb rail and the sticky ingredients column, which sit on the same paper.

**Shadow Vocabulary:** none.

### Named Rules
**The Printed Page Rule.** Nothing floats. If an element needs separation, give it a rule or a ground colour, never a box-shadow.

## Shapes

Square everywhere (radius 0): buttons, inputs, search field, tags, photos, the switch track and thumb, the current-step band. Photos are cropped with object-fit cover into square (64px, 120px editor preview) or 4:3 frames. Borders are 2px ink on controls (1.5px on editor line inputs). The empty-photo placeholder is a drawn bowl in red line work (2.5 stroke, round caps) on Paper Tint, scaled to 46% of its frame.

## Components

### Buttons
Solid, square, printed. 44px minimum height, 0 16px padding, 2px border matching the fill, label type (700, 0.9375rem), icon gap 8px.
- **Primary:** Ink fill, white text; hover #333. Active nudges down 1px. Disabled at 55% opacity with a progress cursor.
- **Ghost:** Transparent with 2px ink border; hover Paper Tint.
- **Danger:** Cover Red Deep fill; hover #8e2212.
- **On cover:** White fill with ink text, hover Index Yellow; the ghost variant is a white outline (85% opacity) with a 14% white hover ground.
- **Link button:** Bold underlined ink text with 10px vertical padding, used in the footer and resume strip.
- **Icon button:** 44 x 48px, transparent, Ink Soft; hover Paper Tint and Ink; remove action hovers to danger; disabled at 30%.

### Count Tag
Yellow rectangle, ink text, 800 at 0.9375rem, 3px 8px padding. Sits under the wordmark with the total recipe count.

### Search Field
White square bar on the red cover, 50px tall, max 560px, magnifier inset 14px left, clear button 42px at the right. Focus is a 3px yellow outline flush to the edge; while results load a 3px yellow bar sweeps along the bottom (900ms).

### Inputs
Square, 2px ink border, 48px minimum height, 10px 12px padding, white ground. Focus: 3px yellow outline, no offset. Invalid: border turns danger, with a bold danger message below. Form-level errors sit in a 2px danger-bordered box. Labels are 700 at 0.9375rem with Ink Soft help text; fields stack 20px apart.

### Index Entry (signature)
Photo plus title, nothing else. Phone: 64px square photo beside a 700 title, 12px gap, hairline below. Wide: 4:3 photo over a 1.25rem title. Hover tints the row Paper Tint and underlines the title. Grouped under a red Letter heading on a 2px ink rule.

### Thumb Index (signature)
Vertical A–Z rail, sticky on the right edge. Letters 0.75rem/800 in 24px cells; letters with no recipes are greyed (#b5b5b2) and not links; hover turns red; the letter being read sits white on a red block.

### Steps (signature)
Each step is a full-width button: a 48px red numeral column and 1.125rem reading text, hairline below. Tapping marks the current step: a single yellow band bleeding to the gutter, numeral turning ink, change instantaneous. A soft yellow resume strip offers to return to the stored step.

### Switch
Square 40 x 24px track (#c9c9c6), 18px white square thumb; on, the track turns ink and the thumb slides 16px and turns yellow (160ms). Used for keeping the screen awake beside the "Pasos" head.

### Line List (editor)
Ordered editing rows: 32px red numeral, input, and up/down/remove icon buttons, under a 2px ink top rule with hairlines between.

## Do's and Don'ts

### Do:
- **Do** fill the full width of every masthead with Cover Red (#d8341e) and set its text white.
- **Do** keep every corner square (radius 0) and every surface flat.
- **Do** separate list items with 1px #e2e2e0 hairlines and head groups with a 2px #141414 rule.
- **Do** reserve Index Yellow (#f2c230) for position and focus: the count, the current step, selection, field focus, progress.
- **Do** set step numerals large (1.75rem, 800) in red, ink when current.
- **Do** keep index entries to photo plus title; use the drawn bowl when a recipe has no photo.
- **Do** keep every tap target at least 44px.

### Don't:
- **Don't** add catalogue or reference numbers to recipes; entries are identified by title alone.
- **Don't** use rounded cards, pill buttons, soft pastel palettes, or a photo wall grid; that is the food-blog default this book refuses.
- **Don't** use box-shadows of any kind.
- **Don't** introduce a second typeface; Atkinson Hyperlegible Next at 400/700/800 carries everything.
- **Don't** use yellow or red as decorative fills inside the page body.
- **Don't** animate the current-step change; it switches instantly.
