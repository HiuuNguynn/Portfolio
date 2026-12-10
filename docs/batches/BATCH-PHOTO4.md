# Real-photo batch 4 (modern/web collection)

The client says the catalog looks too AI. Replace cartoon portraits and illustrated scenes with REAL photography, Vietnam where possible. A previous attempt was interrupted:
- Some folders already hold downloaded photos in `img/photo/`. Reuse them if they're good; otherwise delete them.
- `clay` already has half-redrawn cover SVGs.
- Inspect the current state first.

## Rules for every agent
1. Read `docs/STYLE-HUMAN.md` in full. It covers:
   - banned tells
   - real-photo backgrounds
   - the photo pipeline: ≤250 KB, credits in `img/photo/CREDITS.md`, no visible brand logos (blur or crop them)
   - the UI/UX bar
2. Read your template's index.html, data.js and template.json. Open `img/photo/_sheet.jpg` with the Read tool; the candidates are in `_candidates.json`.
3. Remove the banned tells: cartoon person, floating bubbles, status pill, emoji, 4-up "+" stats, sparkles, and "Xin chào, mình là".
4. Keep:
   - the palette, fonts and data contract
   - a11y, responsiveness and reduced motion
   - no "undefined"
5. Delete unused SVGs and photos. Update template.json description and features, keeping name and collection.
6. Work ONLY in `templates/<name>/` and `/tmp/claude-1000/-home-hieu-Documents-HiuNT-Portfolio/8f0aac40-9651-4f1b-aefd-2be4511b87f8/scratchpad/qa-<name>/`. Others work in parallel.
   - Don't run build_catalog.py or edit root files.
   - Use a random port between 20000 and 60000 for any server.
   - The backup is at `_backup/before-human/<name>/`, for reference only.
7. QA:
   - every section at 1440×900 and 390×844, and the hero at 1024×768
   - the first paint looks finished
   - no overflow, no JS errors
   - reduced motion, minimal data and the no-photo fallback work
   - iterate like a demanding art director
8. Cleanup: delete `_candidates.json`, `_sheet.jpg` and the qa folder, then stop your server or Chrome. Report in under 80 words.

## Assignments (hero compositions are pre-assigned so the catalog stays varied)

- **atelier** (residential architect Trương Hoài An; paper/graphite/terracotta)
  - Hero: PHOTO GRID / CONTACT SHEET. Real built-house photos (tube houses, brick houses) sit in an asymmetric grid with the serif opening line, plus a small real portrait chip.
  - Keep the numbered project index and the cursor-following preview, now with real photos.
  - Floor plans (`plan-*.svg`) stay as information.
- **bloom** (florist Diệp An Nhiên; cream/leaf/peony)
  - Hero: EDITORIAL COVER. A full-bleed real Vietnamese flower market or flower bicycle, the name large over a calm area, and a small real portrait.
  - Move the "build a bouquet" widget to the section right after the hero.
  - The flower-season calendar stays.
  - Works become real arrangement photos.
- **brandbook** (brand manager Doãn Mai Chi; aubergine/peach/ochre)
  - Hero: DOCUMENT. A brand-book cover with a real portrait tipped in like a glued photo.
  - Swatches, type specimen and logo do/don't stay as information.
  - Campaign "applications" become real photos (packaging, stationery, billboard). Blur real brand text, or cover it with a CSS label using the fictional brand names.
- **broadsheet** (reporter Nghiêm Thanh Hà; newspaper front page)
  - Hero: DOCUMENT/FRONT PAGE. Keep the masthead, ticker and ruled columns.
  - Story images become real Vietnamese news-style photos (markets, fishing boats, Mekong, Hanoi streets), treated as newsprint (b/w or halftone/grain via CSS), each with a caption (place, date) and a credit.
  - The byline is a small real b/w headshot.
- **buildteam** (Nhà Mộc 5 Người renovation team; b/w blueprint grid + brick)
  - Hero: PANORAMIC BAND. Keep the giant NHÀ MỘC wordmark and stamp, with a wide real renovated-room or workshop photo beneath.
  - The 5 team cards use real photos; fewer portraits plus a group photo is fine.
  - The before/after slider uses plausible real pairs, with an honest caption.
- **casebook** (UX/UI designer Đoàn Khánh Vy; cream/ink/ultramarine/coral)
  - Hero: SPLIT, PHOTO LEFT (about 60/40). A real photo of the designer at work fills the left, with the name and one line on the right. No half-circle halo.
  - Case covers become real context photos.
  - Wireframes, before/after UI SVGs and the sticky TOC stay (they are UX artefacts).
  - Personas use small real photos, or text-only cards.
- **clay** (3D artist Tô Hải Nam; claymorphism)
  - Hero: TYPE-LED WITH PHOTO INSET. A large name, a real portrait inset (ideally working with clay or at the desk), and one real studio/process photo.
  - The clay character and covers are his ARTWORK and may stay, labelled as works, never as his avatar.
  - Remove the avatar SVG. Reduce the uniform puffy rounding: mix sharp edges and hairlines.
- **cover** (PR & event manager Kha Mỹ Linh; white/pink magazine cover)
  - Hero: MAGAZINE COVER. A real fashion-style portrait with the name as the masthead (masthead behind the head via z-index over a calm sky/wall, or over a calm area).
  - Keep the cover lines and diagonal-cut spreads.
  - Events become real photos (gala, Hội An lanterns, launch stage, night market, press room). Blur brand names on stages.
- **lineart** (children's-book illustrator Bùi Thảo Nguyên; white/black ink/marker blue)
  - Her drawings ARE her work, so keep the covers, spread, art.js and the pencil→print page.
  - Hero: TYPE-LED WITH A REAL PHOTO INSET. A real portrait at her drawing desk as a modest framed print with a caption. The hero drawing stays beside it, labelled as an artwork (title, year).
  - Add 1–2 real context photos (desk or sketchbooks, children reading).
- **logofolio** (logo designer Lò Gia Khang; strict b/w grid + signal red)
  - The fictional logos ARE his work, so keep them and the hover construction grid.
  - Hero: GRID. The logo grid is the hero, with one cell a real b/w portrait with a red caption.
  - Add 2–3 real in-context photos (sketch desk, letterpress, blank stationery with HIS mark overlaid via CSS). Blur real brands.
