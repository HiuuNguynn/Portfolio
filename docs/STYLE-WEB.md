# "Web" style DNA: modern personal websites (collections `web` = light, `night` = dark)

Reference genre: the most popular portfolio templates on the Figma Community (figma.com/community/portfolio-templates), reviewed in Dec 2026. Take the **genre**, never one file's layout, artwork, copy or palette. The client sells these templates to Vietnamese professionals, so each one must look like a crafted website made for **one profession**, not a generic SaaS landing page.

## The genre in one breath
It's a real personal website, not a slide deck and not a scrapbook.
- **Layout:** a sticky top bar (name/logo, 3–5 links, one CTA button), then a strong hero, then a few clear sections, and finally a contact CTA plus footer.
- **Type:** modern sans-serif type at a confident scale.
- **Proof:** one striking visual signature per template, plus "proof" elements: numbers, client logos, testimonials and project cards.

The client still wants the **sky virtues**: clear layout, little text, nothing that feels AI-made.

## Section menu (pick what the concept needs, in a sensible order)
Hero → proof strip (3–4 stats or a logo marquee) → About → Services/Skills → Work → Experience → Testimonials → Contact CTA → Footer.
- Hide sections that have no data. Don't add filler sections.
- **Limits:**
  - Hero: ≤ 25 words of copy.
  - About: ≤ 3 sentences.
  - Work: 3–6 projects.
  - Experience: ≤ 4 roles.
  - Testimonials: ≤ 3.
  - Skill chips: ≤ 8.

## Hero patterns seen on Figma (use the one your concept names; make it yours)
- **Split hero.** The portrait sits on a big geometric shape: a circle, half-circle or blob. Floating badges around it, such as "10 năm kinh nghiệm" or a ★ rating.
- **Centered statement.** One huge sentence with a portrait chip inline in the text.
- **Name as graphic.** A giant name crosses the portrait, magazine-cover style.
- **App/UI framed.** The page itself looks like a product, such as a dashboard, a doc or a media kit.
- **Atmosphere.** Light rays, an aurora or starfield, a landscape, or a night skyline behind a centered headline.

## Look
- **Fonts.**
  - A modern display/sans for headings, e.g. Bricolage Grotesque, Plus Jakarta Sans, Space Grotesk, Unbounded, Manrope, Lexend, Archivo, Inter Tight or Montserrat.
  - Serif concepts can use Fraunces, Newsreader, Playfair Display, Cormorant Garamond or Noto Serif Display.
  - Mono accents can use JetBrains Mono, IBM Plex Mono, Space Mono or Xanh Mono.
  - **Every family must have the `vietnamese` subset.** Check the Google Fonts CSS response for the vietnamese block. Known to lack it: Bodoni Moda, Jost, Marcellus, Archivo Black, Caveat, DM Serif Display, Syne, Outfit, Urbanist. Check the rest.
  - Test "Nguyễn Thị Ánh Dương", "KINH NGHIỆM" and "Dự án tiêu biểu".
- **Palette.** Use exactly the palette given in your brief: base, ink and 1–2 accents. `night` templates use a deep tinted dark (never pure #000 everywhere) with one luminous accent. Contrast must stay ≥ 4.5:1 for body text.
- **Portraits.** No real photos and no stock people. Draw the fictional person as a polished SVG illustration: flat or semi-flat, with consistent style, and with a cut-out look when the hero needs it. Project covers are self-made SVG mockups that really look like that profession's work (UI screens, floor plans, charts, posters, video frames…). Spend real effort here: these images sell the template.
- **Cards.** Radius 12–24px, hairline borders or soft tinted shadows. No grey default shadows. No "glass" everywhere: only where the concept says glass.

## Motion and scroll
Each template has **one signature interaction** (named in the batch list) and otherwise calm, purposeful motion:
- one reveal per block
- hover states on cards and links
- an animated counter or a drawn line where it helps

Prefer IntersectionObserver and CSS. The page must work with mouse, touch and keyboard. Under `prefers-reduced-motion`, show everything statically.

## Avoid (the "AI landing page" tells)
- Purple-to-blue gradient blobs with no reason.
- Three identical feature cards with emoji.
- "Unlock your potential" copy.
- Centered everything.
- Glassmorphism on every surface.
- Stock 3D icons.
- Lorem ipsum.
- Fake logos of real companies. Invent plausible Vietnamese company names instead.
- Long paragraphs, dense tables, tag walls.
