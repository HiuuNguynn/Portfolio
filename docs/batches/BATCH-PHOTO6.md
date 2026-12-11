# Real-photo batch 6 (10 templates from the first set)

The client says the catalog looks too AI. Replace cartoon portraits and illustrated scenes with REAL photography (Vietnam where possible). At the same time, apply the colour rules from the start, so this batch never needs a second colour pass.

## Rules for every agent
1. Read these, in order:
   - `docs/README.md`
   - `docs/COLOR.md`, all of it, especially §0 "Colour by profession" and the page-background rule
   - `docs/STYLE-HUMAN.md`: banned tells, photo pipeline, UI/UX bar
2. Read your template's index.html, data.js and template.json. Open `img/photo/_sheet.jpg` with the Read tool; the candidates are in `_candidates.json`. Download with `src` + `?w=1600&q=78&fm=jpg&fit=max`.
   - Compress each photo to ≤250 KB and credit it in `img/photo/CREDITS.md`.
   - No readable real brands or logos: blur or crop them with Pillow.
3. Remove the banned tells:
   - cartoon person
   - floating bubbles
   - status pill
   - emoji
   - 4-up "+" stats
   - sparkles
   - "Xin chào, mình là"
4. Colour, from your row:
   - set the page background (`--bg`/body) and hero treatment
   - put the scheme in a `/* phối màu: ... */` comment at the top of `:root`
   - update the `template.json` palette, with the page background first
5. Keep:
   - the template's concept and signature interaction
   - the data contract and fonts
   - a11y, responsiveness and reduced motion
   - no "undefined"

   Delete unused SVGs and photos. Update the template.json description and features, keeping name and collection.
6. Work only in `templates/<name>/` and `/tmp/claude-1000/-home-hieu-Documents-HiuNT-Portfolio/8f0aac40-9651-4f1b-aefd-2be4511b87f8/scratchpad/qa-<name>-6/`.
   - Don't run any script in `scripts/` and don't edit root files.
   - Use a random port between 20000 and 60000.
   - Never run `rm` on anything outside your own qa folder.
   - The backup is at `_backup/before-human/<name>/`.
7. QA:
   - every section at 1440×900 and 390×844, plus the hero at 1024×768
   - the first paint looks finished
   - no overflow, no JS errors
   - reduced motion, minimal data and the no-photo fallback work
   - iterate like a demanding art director
8. Cleanup: delete `_candidates.json`, `_sheet.jpg` and your qa folder, and stop your server or Chrome. Report in under 80 words, and flag anything the client should check.

## Assignments
| Template | Profession / colour group | Hero composition | Page background and colour | Photo treatment |
|---|---|---|---|---|
| classroom | English teacher: **education → pastel only** | TYPE-LED ON THE BOARD. The chalkboard becomes a **light green board** (#DCEBDF) with dark-green "chalk" writing, never a dark board. A real portrait of the teacher is pinned on the board like a photo, and there's one real classroom/students photo. | pale lemon #FBF4D2; accents #2F5B49 green and #D9473A red pen (small only); scheme analogous, soft | bright, airy, true colour |
| code | backend developer: dev → bold ok | Keep the editor window. A real portrait sits in a "preview" pane, and project covers become real photos (desk, servers, screens) shown inside editor tabs. | dark lacquer #2B1A20; gold #E2AE55 and jade #9BD2BF accents; scheme split-complementary | warm lacquer duotone (deep red to gold) |
| counsel | M&A lawyer: legal → either | DOCUMENT. A legal folder whose stamped cover sits over a real b/w portrait. Matters appear as file tabs with real context photos (contract signing, meeting room, law books). | dusty rose #EBD3D3; burgundy #7A1F2B folder and accents; scheme monochromatic rose/burgundy | black and white with burgundy accent |
| desktop | creative developer: creative → bold | RETRO OS. The desktop wallpaper becomes a real vivid Vietnamese photo (night street or landscape). Windows show real project photos, and the "about" window holds a real portrait. | periwinkle #7C8CF8 desktop chrome around the wallpaper; yellow #FFD54A; scheme complementary | vivid true colour |
| exhibit | graphic designer's solo exhibition: design → bold | GALLERY WALL. The works are his packaging, posters and labels, shown as real product photos (honey jars, tea packs, posters) hung like framed works. The artist photo is on a wall label. | deep gallery green #2F4A3F walls (not oxblood; pantheon uses that); brass #C2A061; scheme complementary green vs brass/rose | true colour under gallery spotlight (vignette) |
| journey | travel and hotel business development: business → either | Keep the flip departure board, plus a **full-bleed real Vietnamese travel photo** (beach resort, airport or Hội An) behind it. A real portrait is clipped onto a boarding pass. | warm sand #E9D8B6 page; navy #13294B board; orange #FF5B1F accents; scheme complementary navy vs orange | warm daylight true colour |
| kitchen | Vietnamese contemporary chef: food → bold | PLATE. The hero plate becomes a real overhead photo of a Vietnamese dish (bánh xèo, phở), with the chef's real portrait beside it. The tasting-menu courses use real dish photos. | deep olive #4A5526 page; peach #FDE1CC menu cards; chili #B3311F accents; scheme split-complementary | rich, moody food photography (dark, warm) |
| ledger | finance (annual report): finance → either | REPORT COVER. A real portrait on the annual-report cover, with the KPI counters kept. Chapters get real context photos (Vietnamese office skyline, meetings). | champagne gold #F1E3BF page; deep green #143D2E type and bands; scheme complementary gold vs green | clean true colour, slightly cool |
| lens | photographer and filmmaker: media → bold | SLIDESHOW. Full-screen real golden-hour Vietnamese photos (Mũi Né dunes, Bát Tràng pottery, Mekong boats) are his work. A real self-portrait with a camera goes in the about section. | dark warm brown #1F1814 page so the photos glow; orange #E8731C accent; scheme analogous warm | golden-hour true colour |
| notebook | copywriter and content creator: marketing → bold ok | BULLET JOURNAL ON A DESK. The desk around the notebook is cobalt #2742A6. Real photos are taped into the pages (café, phone shoot, writing), plus a taped polaroid portrait. | cobalt #2742A6 desk/page; lime #E2F26B highlighter; red #E23E57 pen; pages stay paper; scheme triadic | true colour, slightly warm, like printed photos |
