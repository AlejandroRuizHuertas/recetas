---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/recetas/[id]/page.tsx"]
---

# Recetario: listado, receta y administración

Scope: whole app (home listing with search, recipe page, login, password change, recipe form).
Mode: Read (listing and recipe); Operate (login, password change, recipe form).
Audience/job: the single owner, reading a recipe on a phone propped in the kitchen; occasionally adding or editing recipes as admin.
Constraints: Spanish UI; brief asks for search on top and per-recipe entries with image and title; title-only search; step marking and wake lock on the recipe page; ingredients/steps edited as line lists.

## Direction contract

THESIS: The recipe book you keep in the kitchen as a reference book: the listing is an alphabetical index with letter tabs on the edge, and opening a recipe reads like a book entry with numbered steps. Recipes themselves carry no catalogue numbers (user decision). Refuses the food-blog default of a photo wall with rounded cards and soft colours.

OWN-WORLD: Book-white page, near-black ink #141414, cover red #d8341e owning every masthead and opener full-bleed, index yellow #f2c230 only for counts, the active step and the current letter tab. One family, Atkinson Hyperlegible Next, at 400/700/800; step numerals set large in red. Hairline rules between index entries, square corners, square photo thumbnails, a vertical A–Z thumb index on the right edge.

STORY: The reader opens the app, sees the red cover with the count and the search field, types or scrolls the alphabetical index, taps an entry, and reads ingredients and numbered steps, tapping the step they are on and keeping the screen awake. The admin signs in from the foot of the page, changes the initial password, and adds, edits or deletes entries from controls that only exist while signed in.

FIRST VIEWPORT: Phone: red cover full width (wordmark 46px/800, yellow count tag, white square search field 50px), then the alphabetical index: 64px square photo, 18px bold title, hairline rules, A–Z thumb rail 28px on the right with the active letter on red. Desktop flows the index in two or three book-index columns of entries with larger photos, keeping the thumb rail.

FORM: Reference cookbook (alphabetical index, thumb index), position 1 of my grounded list as IMPECCABLE'S PICK, seed:03171263436ca9cc.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
