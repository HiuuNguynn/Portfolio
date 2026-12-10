# "Sky" style DNA: the house style for every template

The client liked `templates/sky/` best. It doesn't feel AI-made, the layout is clear and pretty, and it never shows too much information at once. Every template keeps its own profession concept, but must feel like it comes from this family. Open `templates/sky/index.html` in a browser (and its screenshot `templates/sky/thumb-desktop.png`) before you start.

## 1. Calm, predictable vertical flow
- Order: **Hero → 4 stats → About → Experience → (Activities) → Projects → Contact**. Leave sections out if there's no data; don't invent new ones.
- **One idea per section.** Each section fits in about one screen at 1440×900.
- Lots of whitespace: about 96px between sections and a max content width of about 1120px. Two-column splits are asymmetric (e.g. 1.1fr / .9fr) and collapse to one column under about 860px.

## 2. Little text, big proof
- Hero: name + one role sentence (≤ 25 words) + 3–5 emoji chips + 2 buttons. Nothing else.
- About: ≤ 3 sentences + 2 small goal/fact cards.
- Show at most **3 experiences, 3 projects, 4 stats, 6 skill chips**. Data can hold more; the template shows the best ones.
- Numbers are the proof: big serif numerals with a short label (≤ 4 words).
- Friendly first person ("mình"), warm and short. No corporate filler.

## 3. Typography trio
- An **elegant display serif** for the name and headings (e.g. Playfair Display, Lora, Fraunces, Cormorant).
- A **rounded friendly sans** for body text at weight 500 (e.g. Quicksand, Nunito, Be Vietnam Pro).
- A **handwriting face only for tiny human touches**: the eyebrow above each heading, captions, hints, the logo (e.g. Dancing Script, Pacifico, Patrick Hand). Never for paragraphs.
- Heading pattern: a handwritten eyebrow line, then an h2 with **one** italic accent phrase in the accent color.
- All fonts need the Vietnamese subset.

## 4. Soft atmosphere, one accent
- A light pastel base: a 5-step tint scale, one accent color, deep ink for headings, white/glass cards.
- Large radius (24–32px for sections, smaller for inner pieces). Shadows tinted with the theme hue (`rgba(r,g,b,.35)` with a large blur and negative spread), never grey.
- One ambient background layer related to the profession, drifting slowly behind the content. Examples: clouds, petals, bubbles, leaves, stars, sprinkles, confetti. Keep it to 5–10 elements at low density, and fade them out behind content.

## 5. Sections are friendly objects, not a grid of cards
- Each section is one recognizable, tangible object from the profession's world. Sky uses polaroids, a staff pass on a lanyard, a taped scrapbook, a ticket stub and a browser frame. A clinic could use a prescription pad and appointment card, a kitchen a recipe card and menu, a lawyer a dossier folder.
- Projects: **2–3 case cards**. Each has a tag pill, a title with an emoji, a one-sentence summary, a result (score ring or big number), one visual block, and a "Mình đã làm" row of 3–4 short steps.
- Hero signature: a portrait (cut-out SVG illustration is fine) on a soft halo, with 2–3 floating speech-bubble badges and a gentle bob.
- Contact: a warm "thank you" card with tidy contact rows (icon tile, label, value, arrow), a copy-email button and a second portrait.

## 6. Motion: gentle and purposeful
- Ambient: slow drift and bob (4–9s, ≤ 10px).
- **One reveal per block** as it scrolls in. No animation on every element.
- Interactive motion only on objects: hover to straighten a photo, fan out posters, flip a card, fill a ring.
- `prefers-reduced-motion` turns it all off.

## 7. Variety: same family, different personality
Each template must be easy to tell apart from its siblings at a glance. Keep the calm and clarity of sky, but change these three things.

**a. Its own palette.** Each template gets its own **hue family and accent**; don't recolor sky's blue. Check the `palette` in other templates' `template.json`. The base can be pastel or mid-tone, and a soft dusk version is fine.

**b. Its own scroll experience.** Pick ONE main mode per template:
| Mode | How it works |
|---|---|
| `classic` | Normal scroll plus one reveal per block (sky uses this). |
| `slides` | Each section is a full-viewport "slide" (`scroll-snap-type: y mandatory`, or a JS pager). Add dot navigation, ↑/↓/PageUp/PageDown/Space keys, a slide counter "03 / 07", a progress bar, and slide-in transitions (fade/scale/slide). Each slide must fit in 100svh: cut content rather than overflow. On mobile or short screens, use `proximity` snap or turn snapping off when content is taller than the screen. |
| `stack` | Sticky stacking cards. Each section slides up over the previous one, which scales down and dims a little. |
| `pinned-story` | One sticky visual on one side while short text steps scroll past on the other. The visual changes per step (chart draws, image swaps). |
| `parallax` | Layered depth. Background, middle and foreground decorations move at different speeds, and sections ease in. |
| `horizontal-chapter` | ONE chapter (e.g. projects or a lookbook) is pinned and scrolls sideways. The rest scrolls normally. |
| `mask-reveal` | Sections enter with clip-path wipes, circles or folder-opening masks. Headings reveal line by line. |

Prefer `IntersectionObserver` or CSS scroll-driven animations. Keep everything keyboard-accessible. Under `prefers-reduced-motion`, fall back to plain `classic` scrolling with no snapping and no pinning.

**c. Its own motion vocabulary.** Different easing and entrance styles from its siblings, e.g. springy pop, slow float, typewriter, ink-draw, flip, shutter or zoom.

## 8. Avoid
- Dense dashboards, tables full of numbers, long paragraphs, walls of tags.
- Dark, heavy palettes as the default. A soft dusk/night variant is fine if the profession calls for it.
- Gimmicks that hide the content: a fake OS, a terminal-only UI, navigation that only works one way. Scroll modes from §7 are fine when they stay clear and accessible.
- Two templates in the catalog with the same hue family + scroll mode combination. Repeating a scroll mode is fine when the palette, transitions and objects clearly differ.
