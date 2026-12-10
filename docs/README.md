# docs: every rule, colour and style for the template catalog

Read these before building or changing any template. They are listed in priority order: if two files conflict, the one higher in the list wins.

| File | What it covers |
|---|---|
| [`COLOR.md`](COLOR.md) | **All colour rules**, in four parts: colour by profession (health and education stay light and pale; dark and saturated looks go to design, creative and media), colour identity, the 6 colour schemes (colorme.vn), and the page-background rule. |
| [`COLOR-REGISTRY.md`](COLOR-REGISTRY.md) | Generated table of every template's background, palette and scheme. Regenerate it with `python3 scripts/build_color_registry.py`. |
| [`STYLE-HUMAN.md`](STYLE-HUMAN.md) | Anti-"AI look" rules: real photos (preferably Vietnam), banned clichés, hero compositions, copy, the UI/UX quality bar (contrast, touch targets, text sizes), and the Unsplash photo pipeline. |
| [`BRIEF.md`](BRIEF.md) | General brief for building a template: deliverables, fictional demo data, fonts with the Vietnamese subset, QA. |
| [`SCHEMA.md`](SCHEMA.md) | The shared `data.js` (`window.PORTFOLIO`) data structure. |
| [`STYLE-SKY.md`](STYLE-SKY.md) | Collection style: **Nhẹ nhàng** (soft). |
| [`STYLE-WEB.md`](STYLE-WEB.md) | Collection style: **Hiện đại** (web) and **Tông tối** (night). |
| [`STYLE-DECK.md`](STYLE-DECK.md) | Collection style: **Trình chiếu** (16:9 slide decks). |
| [`batches/`](batches/) | Briefs for past batches (which template got which concept, font, hero and colour). They're history and reference, not rules. |

Quick checklist for any new or changed template:
1. Colour follows `COLOR.md`:
   - profession group → light vs bold
   - its own page background, not cream
   - one named colour scheme in a `:root` comment
   - not the same as a neighbour in `COLOR-REGISTRY.md`
2. Real photos with credits, none of the banned clichés, and the UI/UX bar from `STYLE-HUMAN.md`.
3. Fonts have the Vietnamese subset, demo data is fictional, and there are no real brands or logos.
4. Run `python3 scripts/build_catalog.py <name>`, then `python3 scripts/build_color_registry.py`.
