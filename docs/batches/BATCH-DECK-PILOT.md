# Deck pilot: replace the SVG cut-out figures with REAL cut-out photos (2 templates)

The 12 "Trình chiếu" decks (`docs/STYLE-DECK.md`) put an illustrated cut-out figure in front of giant words. The client wants real people, not drawings (`docs/STYLE-HUMAN.md`). This pilot proves the approach on 2 decks before doing the other 10.

## Tooling
- **Cut-outs:** `scripts/cutout.py` removes the background from a real photo and gives a trimmed transparent PNG. Run it with the prepared environment:
  `/home/hieu/.cache/portfolio-rembg/bin/python scripts/cutout.py IN.jpg templates/<name>/img/photo/fig-<pose>.png --max 1400`
  - The model is already downloaded.
  - Keep each cut-out ≤ ~450 KB (lower `--max` if needed).
  - Inspect every result with the Read tool, composited on the slide colour. Edges must be clean: no leftover background, no chopped hair or hands. If a cut-out is bad, pick another photo.
- **Photos:**
  - Candidates are in `img/photo/_candidates.json`; each entry has a `by` field with the photographer. The contact sheet is `_sheet.jpg`. Download with `src` + `?w=1600&q=78&fm=jpg&fit=max`.
  - Prefer **3–4 poses of the same person**. Look for the same `by` photographer and the same model and outfit. If you can't find that, use 2 poses of one person, and give other slides normal framed photos instead of extra cut-outs. Never mix different people as "the same persona".
  - Plain or studio backgrounds cut out best.
  - Credit every photo in `img/photo/CREDITS.md` and note "cut out". No readable brands.

## Rules
1. Read:
   - `docs/README.md`
   - `docs/COLOR.md` §0, the page-background rule
   - `docs/STYLE-HUMAN.md`
   - `docs/STYLE-DECK.md`
2. Keep:
   - the deck mechanics (slides, pager, keys, hash, counter, transitions)
   - the giant-word cover with the **real cut-out standing in front of part of the letters**
   - the motif, the content limits and the data contract
3. Replace every SVG figure (`fig-*.svg`) with real cut-outs. Replace project or illustration SVGs with real photos where they depict scenes, people or work. Keep purely graphic motifs (blobs, bursts, tape, arrows) if they're part of the deck's identity.
4. Remove the banned tells:
   - emoji
   - status pills
   - 4-up "+" stats
   - "Xin chào, mình là"
   - sparkles as filler
5. **Colour:** apply your row below. Light slides use the hued light colour, never cream or white. Put the scheme in the `:root` comment and update the `template.json` palette.
6. Work only in `templates/<name>/` and `/tmp/claude-1000/-home-hieu-Documents-HiuNT-Portfolio/8f0aac40-9651-4f1b-aefd-2be4511b87f8/scratchpad/qa-<name>-d/`.
   - Don't run `build_catalog.py` or `build_color_registry.py`. You *may* run `scripts/cutout.py`.
   - Use a random port between 20000 and 60000, and never `rm` outside your qa folder and your own template's obsolete SVGs.
7. QA:
   - every slide at 1440×900 and 390×844, plus the cover at 1024×768
   - the first paint looks finished; with `thumb_reduced_motion` set, the reduced-motion paint must also show the cut-out
   - no overflow, no JS errors
   - reduced motion, minimal data and the no-photo fallback (initials, or hide the figure) work
8. Cleanup: delete `_candidates.json`, `_sheet.jpg`, unused downloads and the qa folder. Report in under 80 words, with things the client should check.

## Assignments
| Template | Profession / colour group | Cut-out cover | Slide colours |
|---|---|---|---|
| deck-burst | graphic designer and art director: design → bold | A real young Asian man (designer) cut out in front of the giant name/"PORTFOLIO", with the starburst motif behind the head kept. 2–4 poses across slides: pointing, laughing, holding a tablet or stylus. Project slides use real photos of branding/packaging work (blur real brands). | dark slides #121212; light slides orange-red #FF4A1C (not concrete grey); scheme complementary-ish black + orange with a small white |
| deck-blob | interpreter and translator (EN–FR–VI): business + education → **pastel** | A real young Asian woman cut out in front of the giant word, with headset, books or microphone poses. Keep the organic blob motif in soft pastel. | light slides alternate pale peach #FFE6D6 and pale periwinkle #E4E3FB; indigo #4338CA only for type and small accents (no dark indigo slides); scheme complementary soft |
