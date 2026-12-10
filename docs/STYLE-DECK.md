# "Deck" style DNA: portfolios that feel like a designed slide presentation

Reference genre: Canva-style personal portfolio decks (16:9 slides). The client wants web templates with this look and the page-by-page "trình chiếu" feel. The samples were reviewed from careers.hbr.edu.vn/mau-portfolio-ca-nhan. Take the **genre**, never copy a specific template's layout, artwork, palette combination or wording.

## The genre in one breath
Each section is a full-screen **slide**, and the sections follow a fixed story: Cover → About → Education → Skills → Experience → Project portfolio → Best project → Contact → Thank you. The typography is huge, all-caps and condensed. The person is cut out of their background and overlaps the giant words. The palette is 2–3 flat colors, with slides alternating light and dark. Text is short and small, with plenty of empty space. One or two playful props or marks repeat across slides as a motif.

## Rules
1. **Slides are the layout unit.** Each slide is 100svh tall, with content composed inside a 16:9 safe area (letterboxed on very wide or tall screens).
   - Use a pager: scroll-snap `y mandatory`, or JS. Wheel and touch move one slide at a time.
   - Show a slide counter ("03 / 09") and a progress indicator.
   - Keys: ←/→/↑/↓, PageUp/PageDown, Space, Home/End.
   - Clickable dots or a mini thumbnail nav.
   - Each slide's URL hash (`#education`) is deep-linkable.
2. **The cover is the signature.** The word "PORTFOLIO" (or the person's name) is set across the slide in a giant display face, with the cut-out figure standing *in front of* part of the letters. Layer it like this: big text behind (z 1), figure (z 2), then a duplicate of the text clipped to the bottom half or a single letter on top (z 3). That way the figure looks tucked *into* the word. Add small meta text in the corners: role, month/year, name.
3. **Section titles are giant words**, e.g. "EDUCATION", "KINH NGHIỆM", "DỰ ÁN 01". They act as graphic elements, sometimes rotated 90° along an edge, sometimes cropped by the slide edge, sometimes with the figure overlapping them. Body copy stays small (14–16px) in tidy blocks of at most 3–4 bullets.
4. **Cut-out figures.** Create SVG illustrations of the persona as cut-outs: half or full body, 3–5 different poses, consistent outfit colors, optional white "sticker" outline or soft shadow. Use some props that fit the profession (shopping bag, camera, laptop, megaphone, coffee…). Figures should look stylish and editorial, like a fashion illustration, not clip-art. Shared look: flat shapes plus subtle shading, maybe a light halftone/grain texture.
5. **Palette: 2–3 flat colors**, with light and dark slides alternating for rhythm. The palette must be different from every other template in the catalog (check `template.json` palettes).
6. **One motif repeated** across slides, e.g. ink splatters, a starburst behind the head, hand-drawn arrows and hearts, organic blobs, window-light shadows, collage tape, brush strokes, a script-font overlay word ("together", "project").
7. **Slide transitions with personality**, different from sibling deck templates: slide/push, wipe, zoom, letter-by-letter drop, curtain, flip… On entering a slide, the giant word animates first (letters rise or slide), then the figure pops or slides in, then the text fades. Under reduced motion there are no transitions and normal scrolling.
8. **Mobile (portrait).** Slides are still screen-height, but recomposed vertically: the giant word scales with `vw` and may stack onto 2 lines, with the figure below or behind. When content is taller than the screen, use proximity snap. Text must never overflow.
9. **Content limits per slide.**
   - About: ≤ 3 sentences.
   - Education: ≤ 3 items.
   - Skills: 2–3 groups of ≤ 4.
   - Experience: ≤ 3 jobs, with ≤ 3 bullets each.
   - Project portfolio: a grid of 3–4 thumbnails.
   - Best project: 1 project with a result number and up to 3 bullets.
   - Contact: 4 fields (website, phone, email, social).
   - Thank you: a big word plus the name.
10. **Fonts.** A condensed or heavy display face with the **Vietnamese subset** (verify it), e.g. Anton, Bebas Neue (check Vietnamese support), Barlow Condensed 800, Oswald 700, Big Shoulders Display, Archivo Black/Expanded, Saira Extra Condensed. Pair it with a clean body face (Be Vietnam Pro, Inter, Manrope; check Vietnamese) and optionally a script accent (Dancing Script, Great Vibes, Pacifico, Charm). Test all-caps diacritics like "KINH NGHIỆM", "HỌC VẤN", "DỰ ÁN", "LIÊN HỆ": the stacked marks must not clip with tight line-height, so give them enough top padding or leading.
