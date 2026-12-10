# COLOR: colour rules for every template

This is the single source of truth for colour. Each section below was added from client feedback:
- 2026-12-10: "every template has the same tone, so they look identical"
- 2026-12-10: "the page background is the same colour everywhere"
- 2026-12-10: "health and education should be light and pale; save dark/saturated looks for design professions"

## 0. Colour by profession (client rule, 2026-12-10; overrides anything below that conflicts)
| Profession group (`tags`) | Allowed look |
|---|---|
| **Health and education**: `health`, `education`, and student templates whose subject is health or education (doctor, dentist, nurse, pharmacist, psychologist, yoga/nutrition, teacher, tutor, lecturer, student) | **Light and pale only.** The page background is a light pastel tint (lightness about 90–97%, with visible hue). Any hero colour field is a soft pastel, never a saturated or dark block. Saturated colour appears only as small accents (buttons, links, tags, one underline), at most about 10% of the screen. **No dark page, no dark or near-black hero, no full-bleed dark photo.** Photos are bright, airy, true colour or high-key, never moody or heavily graded. The feeling should be calm, clean, safe and trustworthy. |
| **Design, creative, media, tech, marketing, fashion, food/nightlife**: `design`, `creative`, `media`, `dev`, `marketing`, `fashion`, plus bars and restaurants | Dark pages, saturated full fields, bold duotones and dramatic grading are welcome. This is where the strongest colour goes. |
| **Business, finance, legal, sales, logistics, sport** | Either way: a confident mid-saturated field or a clearly tinted light page. Pick what suits the person, but don't fall back to cream. |

When a template has several tags, the health/education rule wins if either tag is present, unless the profession is clearly a design job (e.g. a student of graphic design keeps the design look).

## 1. Colour identity: every template must look different at thumbnail size (client feedback, 2026-12-10)
After the photo switch, the client said the templates "all have the same tone and look identical". Most heroes became an off-white/cream page with a dark serif name and a muted warm photo. The cartoon SVGs used to carry the colour, so with them gone the catalog went beige.

Rules:
- **One dominant colour field in the hero.** At least about 30% of the first screen must be a saturated or clearly hued colour taken from the template's own palette, as a full background, a colour block, a band or a tinted panel. Off-white, cream, beige, light grey and near-black do not count. Text over it must still pass contrast.
- **Photo treatment follows the template, not one default.** Do NOT apply the same warm, desaturated "film" grade everywhere. Pick the one treatment you are assigned (or that best fits), and keep it consistent across the page:
  - vivid true colour (punchy, high-key, daylight)
  - duotone in the palette (CSS `mix-blend-mode`, or a gradient overlay with `filter:grayscale(1)` underneath)
  - black and white with one accent colour
  - a colour-tinted overlay (multiply or screen)
  - a cut-out or framed photo on a solid colour field
  - cool/clinical (slightly blue, clean whites)
- **Typography should differ too.** Not every name needs to be a big editorial serif. Use the template's own fonts boldly: heavy sans, condensed, rounded, mono, script accent.
- **Check against siblings.** Before finishing, compare your 1440×900 hero with three other templates' `thumb-desktop.png`. If yours could be mistaken for one of them at 360px wide, push the colour harder.

## 2. Colour schemes: the 6 basic principles (source: colorme.vn "06 nguyên tắc phối màu cơ bản trong thiết kế", added at the client's request, 2026-12-10)
Every template picks **one** scheme from the six below on purpose, states it in a CSS comment at the top of `:root` (e.g. `/* phối màu: bổ túc xen kẽ (split-complementary) */`) and builds its palette roles from it. Neighbouring templates in the catalog should use different schemes, so the collection doesn't collapse into one look.

1. **Monochromatic (đơn sắc).**
   - One main colour, plus several tints and shades of that same colour.
   - Calm and easy on the eye; good for minimal designs and for making simple type look crisp.
   - Weakness: hard to create emphasis, so use weight, size and space for hierarchy instead.
2. **Analogous (tương đồng).**
   - Usually three colours next to each other on the colour wheel. Gentle and attractive, with more variety than monochrome, yet never chaotic.
   - Roles:
     - colour 1 = the dominant colour, used the most
     - colour 2 = separates the important content
     - colour 3 = minor or decorative details
3. **Complementary (bổ túc trực tiếp).**
   - A pair of opposite colours on the wheel: dynamic, energetic, and makes key details easy to emphasise.
   - Pick a main colour, then its opposite as the secondary.
   - **Do not use desaturated (washed-out) colours** in this scheme; they kill the high contrast that is its point.
   - **Not suitable for relaxed, gentle styles** (spa, yoga, therapy, florist).
4. **Triadic (bổ túc bộ ba).**
   - Three colours evenly spaced on the wheel (an equilateral triangle): balanced, harmonious and "safe".
   - The risk is looking flat or dull, and emphasis is harder, so let one colour clearly dominate.
5. **Split-complementary (bổ túc xen kẽ).**
   - Three colours forming an isosceles triangle on the wheel (a main colour plus the two neighbours of its opposite). An optional 4th colour is the opposite of one of the base colours.
   - Eye-catching from the first second and flexible, so it can surface unusual, distinctive pairs.
   - A common, effective form: black and white as the dominant colours, with a striking third colour (e.g. red or blue) on the details. A bolder form uses primary colours (yellow, red, blue) as the dominant colour.
6. **Rectangular tetradic / compound complementary (bổ túc bộ bốn).**
   - Two complementary pairs. The most complex scheme, but modern and fresh when done carefully.
   - The key is to **balance warm colours (red, orange, yellow) against cool colours (blue, purple)**.

Applying it here:
- Colours carry meaning and emotion, so the scheme must fit the profession's mood.
- Calm professions (therapy, yoga, florist, nursing) lean monochromatic or analogous. Energetic ones (marketing, KOL, game dev, events) lean complementary, split-complementary or tetradic.
- Photos are part of the palette: grade or tint them so they sit inside the chosen scheme instead of adding a random extra colour.

## 3. The page background must differ between templates (client, 2026-12-10)
Never default to an off-white/cream/white page (#F5F1EA to #FFFFFF, or any near-neutral light grey). Each template's page background must be clearly hued, using a tint of its own palette with visible colour, or else dark or a solid colour. It must differ from its neighbours in the catalog. Only templates whose concept *is* white paper (an ultra-minimal text page, a printed CV sheet, a b/w logo grid, an ink drawing) may keep white, and then the surrounding chrome or desk should carry colour.


## 4. Colour registry
`docs/COLOR-REGISTRY.md` is generated by `python3 scripts/build_color_registry.py`. It lists every template's collection, tags, page background, palette and colour scheme. Check it before picking colours for a new template so you don't repeat a neighbour, and re-run it after any colour change.
