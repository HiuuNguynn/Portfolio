# Brief for building a new template

Context: a freelance developer shows this catalog to clients. A client picks a template, then the developer codes it with the client's real data. Every template must look like a crafted, distinctive design for **one profession**, with its own layout idea, palette and type system. It must never read as a generic AI page or a recolor of another template.

## Read first
0. **`docs/STYLE-SKY.md`: the mandatory house style** (calm vertical flow, little text, a serif + rounded sans + handwriting trio, a soft pastel atmosphere, sections as friendly objects). The client chose this direction. It overrides any conflicting idea below.
1. `docs/SCHEMA.md`: the data contract and the base rules. All content goes in `data.js`.
2. The frontend-design principles: `/home/hieu/.claude/plugins/synced/49a8de8b-5eed-4db8-99cd-1e94b3392af3_bce47460-f581-4db8-85f5-36f60633cf7d/2ca4e30e-2482-4c94-8644-6c26adf27391/skills/frontend-design/SKILL.md`. Avoid the AI-default looks it lists.
3. Look at the existing templates' `template.json` files so you don't repeat their concepts. These are already taken:
   - sky: pastel sky with clouds
   - code: IDE in plum lacquer tones
   - notebook: bullet journal
   - exhibit: horizontal museum gallery in oxblood
   - journey: flight/boarding passes in navy and orange
   - swiss: poster style in cobalt and yellow
   - desktop: retro OS in periwinkle

## Deliverables in `templates/<name>/`
- `index.html`: layout, CSS and render script. Vanilla JS only, no frameworks. It reads `window.PORTFOLIO`.
- `data.js`: rich, realistic Vietnamese demo content for a fictional person in the target profession. Use `@example.com`, `0900 000 000` and `#` links.
- `img/`: self-made SVG mock visuals that really look like that profession's work. Spend real effort on them; they sell the template.
- `template.json`, with these limits so catalog cards stay tidy:
  ```json
  {"name":"<name>","title":"<Vietnamese title, ≤ 4 words>","persona":"<≤ 5 words, e.g. 'Bác sĩ, dược sĩ, điều dưỡng'>",
   "tags":["<one or two of: dev, design, marketing, business, creative, student, health, education, finance, legal, food, media, fashion, sport>"],
   "description":"<1 sentence, ≤ 30 words, Vietnamese>","palette":["#hex","#hex","#hex","#hex"],"fonts":["…"],
   "features":["<4 items, each ≤ 6 words, Vietnamese>"]}
  ```

## Craft bar
- One memorable signature moment, with everything around it disciplined.
- Typography carries the personality. Use 1–2 families, plus an optional accent face.
- Every font must include the **vietnamese** subset; check the Google Fonts CSS for `vietnamese`. Test diacritics like "Nguyễn Thị Ánh Dương".
- Force your font on `code`, `pre`, `input`, `button` and `textarea`, otherwise the browser falls back to a default font and the diacritics break.
- Motion has a purpose. Respect `prefers-reduced-motion`.
- Responsive from 360px to 1920px with no horizontal scroll. Design the mobile layout on purpose; don't just squash the desktop one.
- Accessibility: real buttons and links, `:focus-visible`, `alt` text, sufficient contrast.
- When an optional field or section is missing, hide it. Never print "undefined".
- You may add template-specific optional fields. Document them in a comment at the top of `data.js` and give each one a fallback.

## QA (mandatory): lessons from the first batch
- Use headless Chrome (Playwright isn't installed):
  `google-chrome --headless=new --disable-gpu --hide-scrollbars --window-size=1440,900 --virtual-time-budget=6000 --screenshot=OUT.png file:///…/index.html`
- Headless Chrome **won't lay out windows narrower than about 500px**. For 360/390px views, screenshot a small wrapper HTML file that puts the page in an `<iframe>` of exactly that width, then crop the image with Python PIL.
- Headless screenshots of a **scrolled page come out blank**, and CSS transitions don't advance. To capture lower sections, render inside an iframe and scroll the iframe, or use a temporary hook (for example, make the body the scroll container). Remove every hook when you're done.
- Measure overflow and JS errors inside those iframes: compare `scrollWidth` with the viewport width, and catch errors.
- **The scratchpad is shared with other agents working in parallel.** Write only inside your own folder `/tmp/claude-1000/-home-hieu-Documents-HiuNT-Portfolio/8f0aac40-9651-4f1b-aefd-2be4511b87f8/scratchpad/qa-<name>/` and give every script a unique name there. Never touch other agents' folders or other templates' files.
- Open your PNGs with the Read tool and judge them critically, like a picky art director. Fix the problems and re-shoot. At minimum, check 1440×900 and 390×844 for every major section.
- Text inside SVG `<img>` files uses system fonts. Keep that text minimal or choose generic families.

## Report back (concise)
- the files created
- the concept in 3–4 lines (layout idea, palette, fonts, signature interaction)
- what you verified
- known limitations

Don't paste code.

## Quality bar
Also follow `docs/STYLE-HUMAN.md` (anti-AI rules + the UI/UX checks from the installed `ui-ux-pro-max` skill). It applies to every new or revised template.
