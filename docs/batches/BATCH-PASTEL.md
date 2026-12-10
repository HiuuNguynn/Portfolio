# Pastel pass: health and education templates must be light and pale (client rule, 2026-12-10)

The client said: health and education professions should use light, pale colours, not heavy dark ones. Dark and saturated looks belong to design jobs. These 8 templates went too dark or too saturated in the last colour pass.

The job is **colour only**. Keep the layout, content, photos, data and interactions.

## Rules for every agent
1. Read `docs/COLOR.md` section 0, "Colour by profession". It overrides the earlier colour pass. Also read the UI/UX bar in `docs/STYLE-HUMAN.md`.
2. Apply your row below:
   - **Page:** the page background becomes the pastel given (light, with visible hue: not cream, not white).
   - **Hero:** the hero colour field becomes the pastel given. Remove any dark or saturated full block, dark band or dark footer. A footer may be a slightly deeper pastel.
   - **Strong colour:** the strong brand colour stays only as small accents (buttons, links, tags, one underline), at most about 10% of the screen.
   - **Text:** body text is dark ink on the pastels.
   - **Photos:** bright, airy, true colour. Remove heavy tints, duotones or b/w if they make the page feel heavy. A soft lift is fine.
   - **Distinct:** the page must still look clearly different from the other 7 in this list. The pastel hues are pre-assigned to be distinct.
3. Contrast: ≥4.5:1 for body text, ≥3:1 for large text and controls. Pastels make light text fail, so switch text on pastel fields to dark ink.
4. Update the `:root` scheme comment (`/* phối màu: ... */`) and the `template.json` "palette", page background first.
5. Work only in `templates/<name>/` and `/tmp/claude-1000/-home-hieu-Documents-HiuNT-Portfolio/8f0aac40-9651-4f1b-aefd-2be4511b87f8/scratchpad/qa-<name>-p/`.
   - Don't run build_catalog.py.
   - Use a random port between 20000 and 60000.
6. QA:
   - the hero at 1440×900, 1024×768 and 390×844
   - a quick full scroll at 1440 and 390
   - no overflow, no JS errors, and no-photo fallback works
7. Clean up your QA folder and stop your server or Chrome. Report in under 50 words.

## Assignments
| Template | Page background | Hero pastel field | Accents (small only) | Scheme |
|---|---|---|---|---|
| clinic (doctor) | mint #E2F4EE | soft teal-mint #CDEDE2 (replaces the dark green panel) | teal #137267, coral #FF7A63 | analogous (mint, teal, sea-green) |
| pharmacy | lavender #EFE9FB | lilac #E1D7F6 | violet #7A4FD1, mint #BFE8D6 | complementary (soft lilac vs mint) |
| smile (dentist) | aqua #EAF8FA | aqua #C9EEF2 | indigo #4B5FD6, yellow #FFD45C | complementary (indigo vs yellow, used softly) |
| nurse | blush #FBEAE7 | rose #F5D7D2 | care red #E5484D, navy text #23324A, sage | split-complementary, soft |
| scholar (student) | peach #FDECDF | apricot #F9D8C0 | deep teal text #12343B, orange #F08A4B | complementary, soft |
| ielts (teacher) | lime #F1F8D8 | periwinkle #DDE1FF (replaces saturated #6C7BFF) | periwinkle #6C7BFF, lime #C8F169 | split-complementary, soft |
| boho (yoga & nutrition) | sand #F3EEDF | rose #F2DCD3 (replaces the clay-rose block) | clay rose #C98B7B, olive #7A7A4A | analogous (sand, rose, olive) |
| namecard (psychologist) | sage #E7EFE4 | apricot card #FBE3CC (replaces the deep-teal card) | deep teal #1F4E5A text and buttons | complementary, soft |
