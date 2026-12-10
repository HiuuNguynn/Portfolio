# Colour pass: give each finished real-photo template its own colour identity

Client feedback (2026-12-10): after the real-photo switch, "every template has the same tone, so they all look identical". Most heroes are now an off-white page with a dark name and a muted warm photo.

Your job is a **colour and treatment pass only**. Keep the layout, content, photos, data contract and interactions. Don't redesign.

## Rules for every agent
1. Read the "Colour identity" and "Colour schemes: the 6 basic principles" sections at the end of `docs/COLOR.md`, plus the UI/UX bar in `docs/STYLE-HUMAN.md`. Apply the scheme given in your row, and state it in a CSS comment at the top of `:root`.
2. Apply your assignment below:
   - **Dominant field:** at least about 30% of the first screen is that colour, as the hero background, a large block, a band or a panel.
   - **Treatment:** apply the photo treatment you are given everywhere on the page (CSS filters, blend modes or overlays). You may also re-export photos with Pillow if CSS isn't enough, keeping each ≤250 KB.
   - Carry the colour through the rest of the page as section bands, card fills, footer, buttons or links, so it isn't only the hero.
3. Contrast must still be ≥4.5:1 for body text and ≥3:1 for large text and controls, including text over colour fields and photos. Fix any you break.
4. Keep reduced motion, responsiveness and the no-photo fallback, with no "undefined".
5. Work only in `templates/<name>/` and `/tmp/claude-1000/-home-hieu-Documents-HiuNT-Portfolio/8f0aac40-9651-4f1b-aefd-2be4511b87f8/scratchpad/qa-<name>-c/`.
   - Don't run build_catalog.py or edit root files.
   - Use a random port between 20000 and 60000.
6. QA:
   - the hero at 1440×900, 1024×768 and 390×844, plus a quick scroll through every section at 1440 and 390
   - no overflow, no JS errors
   - compare your hero with `templates/<two other names from this list>/thumb-desktop.png` to confirm it reads clearly different
7. Clean up the qa folder and stop your server or Chrome. Report in under 60 words.


## NEW (client clarification, 2026-12-10): the PAGE BACKGROUND itself must change
The client's main complaint is that **the page background is the same off-white/cream on almost every template** (41/87 use about #FAF7F0 to #FFFFFF). A coloured hero alone is not enough.
- Set the template's page background (`--bg` / `body` and the default section background) to the **"Page background" colour in your row**. It must be clearly hued, or dark, and never a near-neutral cream, white or light grey.
- Cards and sheets on top may be lighter or darker tints of the same hue for layering. Don't revert them to cream; at most one "paper" white card per section is fine.
- The hero field from the table still applies on top of it.
- Re-check all text and control contrast on the new background (≥4.5:1 body, ≥3:1 large text and controls), including muted/secondary text colours. Darken them if needed.
- Update `template.json` "palette" so its first colour is the new page background.

## Assignments
| Template | Dominant field | Photo treatment | Scheme (6 principles) | Page background |
|---|---|---|---|---|
| atelier | terracotta #C8553D block behind the photo grid | true colour, warm daylight | analogous (terracotta, sand, clay) | #EFD3C5 terracotta tint |
| bento | lavender #CBB8FF tiles with orange #FF5A36 accents | vivid true colour | complementary (lavender vs orange) | #E6DCFF lavender (done) |
| boho | clay rose #C98B7B hero background | warm rose tint (multiply overlay) | analogous (rose, clay, olive) | #E4E2C6 olive tint |
| buildteam | brick #B5482F field behind the NHÀ MỘC wordmark | black and white with brick accent | split-complementary (black/white plus brick) | #141414 near-black (inverted b/w) |
| cargo | port teal #0F7173 hero with yellow #F2C14E accents | cool true colour | complementary (teal vs yellow-orange) | #CFE7E6 teal tint (sections; hero stays teal) |
| casebook | ultramarine #2B44FF right-hand panel | true colour, clean | complementary (ultramarine vs coral) | #DCE2FF ultramarine tint |
| clay | mint #9EE6CF field with peach #FFB4A2 | high-key, bright | triadic (mint, peach, violet ink) | #FFDDD1 peach |
| concierge | slate blue #2E4057 hero panel with butter #F7E1A1 | warm interior true colour | split-complementary (slate blue, butter, peach) | #2E4057 slate (done) |
| ielts | periwinkle #6C7BFF field with lime #C8F169 | vivid true colour | split-complementary (periwinkle, lime, ink) | #EEF7C8 lime tint |
| marble | sage #8A9A7B band/field | soft daylight true colour | monochromatic (sage) | #1F1E1C warm charcoal (dark, sage accents) |
| mediakit | purple #6D28D9 → pink #FF8FD8 gradient field | vivid, glossy | analogous (purple, magenta, pink) | #F9D8EE pink |
| namecard | apricot #F2B880 full page field with deep-teal card | warm true colour | complementary (apricot vs deep teal), kept soft | #F5DCC0 apricot |
| nurse | navy #23324A hero with care-red #E5484D accents | clean, slightly cool clinical | split-complementary (navy, care red, sage) | #DCE4EF light navy-blue tint |
| pharmacy | violet #7A4FD1 field with mint #BFE8D6 | cool clinical | complementary (violet vs mint) | #D5EFE3 mint |
| polish | lipstick red #D7263D hero field | vivid, glossy | monochromatic red with green as a tiny accent | #FAD4D2 blush red |
| scholar | deep teal #12343B hero with orange #F08A4B | black and white with orange accent | complementary (deep teal vs orange) | #12343B deep teal (dark page) |
| shield | forest green #2F6B4F hero with amber #E8A93B | true colour, calm | complementary (forest green vs amber) | #1F3A2D forest (dark page) |
| sky | sky-blue gradient #9fd1ff → #2a74c8 field | high-key, airy | monochromatic (sky blue) | #D4E9FB sky blue |
| smile | indigo #4B5FD6 field with yellow #FFD45C | bright clean true colour | complementary (indigo vs yellow) | #D3F1F5 clean aqua |
| sunny | sunflower yellow #FFC93C field with navy #1B2559 type | vivid daylight | complementary (yellow vs navy) | #FFE89A yellow |
| verde | leaf green #2F855A field with solar yellow #F6C343 | vivid true colour | analogous (leaf green, yellow-green, solar yellow) | #D6ECD9 leaf-green tint |
