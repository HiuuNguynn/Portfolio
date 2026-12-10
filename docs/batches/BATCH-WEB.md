# Batch "web" + "night": 25 templates inspired by Figma Community portfolio genres

Each entry gives:
- the folder name and collection
- the fictional persona (invent everything else; all contact details fictional)
- the hero pattern
- the exact palette
- the signature interaction
- the tags

Follow `STYLE-WEB.md`. Font suggestions are a starting point: verify the Vietnamese subset, and don't reuse a display family that a sibling in this batch already took for the same role (check `templates/*/template.json`).

## Collection `web` (light)

1. **sunny**: Phạm Minh Thư, B2B Sales / Account Executive (phần mềm doanh nghiệp). Tags: business.
   - Hero: split. The portrait stands on a giant sunflower circle that *rises like a sunrise* on load, with floating badges ("Vượt chỉ tiêu 132%", "★ 4.9 khách hàng").
   - Palette: #FFFDF6 base, #1B2559 navy ink, #FFC93C sunflower, #FFF1C9 tint.
   - Signature: a "pipeline" of won deals as cards on a horizontal drag/scroll rail, a logo marquee of invented clients, and count-up stats.
2. **bento**: Nguyễn Gia Hưng, sinh viên năm cuối Kinh tế đối ngoại, tìm việc thực tập. Tags: student, business.
   - Layout: the whole page is ONE bento grid. Tiles cover portrait, about, GPA, clubs, internship, skills, a project, languages, a weekly timetable and contact.
   - Palette: #F7F5F0 base, #1D1B22 ink, #FF5A36 tomato, #CBB8FF lilac.
   - Signature: click a tile and it expands in place (FLIP animation) to show detail. Esc or close collapses it. On mobile the tiles stack in a deliberate order.
3. **atelier**: KTS Trương Hoài An, kiến trúc sư nhà ở. Tags: design.
   - Hero: a centered serif statement with a small inline portrait chip.
   - Palette: #F4F1EA paper, #1E1E1C graphite, #C8553D terracotta, #D9D3C7 stone.
   - Fonts: Newsreader + Inter Tight.
   - Signature: work is a numbered index list. Hovering a row shows a floating render/floor-plan preview that follows the cursor, and clicking opens a project panel with a plan SVG. Touch shows inline thumbnails. Lines reveal with a mask.
4. **casebook**: Đoàn Khánh Vy, UX/UI designer (fintech). Tags: design.
   - Hero: split, with the portrait on an ultramarine half-circle.
   - Palette: #FFFBF2 cream, #14142B ink, #2B44FF ultramarine, #FF7B6B coral.
   - Extra deliverable: **`case.html?p=<slug>`**, a case-study page reading the same `data.js`. It has a sticky table of contents with reading progress, and runs through problem, research, persona, user journey, wireframes, final UI, results and learnings, with a before/after slider. The home page cards link to it. Add the optional fields to `data.js` and document them.
5. **workspace**: Lương Thu Trang, HR / Talent Acquisition. Tags: business.
   - Concept: the page looks like a polished **Notion-style doc**. It has a cover banner, an emoji page icon, a sidebar page tree (a drawer on mobile), toggle blocks, callouts and inline tags.
   - Palette: #FFFFFF, #37352F text, #F1F1EF grey, plus tag tints #D3E5EF / #DBEDDB / #FBF3DB / #F5E0E9.
   - Signature: a "Chương trình đã triển khai" database with a working **Table / Board / Gallery** view switch.
6. **mediakit**: "Mây" Tạ Ngọc Mai, TikTok creator làm đẹp & lifestyle. Tags: media, marketing.
   - Hero: a phone frame playing a looping fake short video (CSS/SVG), next to a huge follower number.
   - Palette: #FFF6FB base, #1A1033 ink, #6D28D9 grape, #FF8FD8 bubblegum.
   - Signature: numbers roll like an odometer, and the audience demographics draw themselves (a donut plus age bars).
   - Also include platform cards, invented brand collabs, a rate card with 3 packages, and contact.
7. **metrics**: Hoàng Đức Anh, Data Analyst (bán lẻ). Tags: business, finance.
   - Concept: an analytics app UI with a left sidebar that works as section nav with scrollspy.
   - Palette: #F1F5F9 base, white cards, #0F172A ink, #0EA5A4 teal, #F59E0B amber. A **dark theme toggle** (#0B1220) persists via localStorage.
   - Fonts: Manrope + JetBrains Mono for numbers.
   - Signature: SVG charts animate in, and project cards filter by tool (SQL / Python / Power BI).
8. **lineart**: Bùi Thảo Nguyên, hoạ sĩ minh hoạ sách thiếu nhi. Tags: creative, design.
   - Concept: everything is black line art on white.
   - Palette: #FFFFFF, #111111 ink, #00B8F0 marker cyan, #F3F3F0 paper.
   - Signature: illustrations draw themselves on scroll (stroke-dashoffset), and a cyan highlighter sweeps under key words.
   - The gallery shows book-cover SVGs, and a handwriting accent font is allowed.
9. **marble**: Châu Bảo Ngọc, thiết kế nội thất. Tags: design.
   - Background: subtle SVG marble veins.
   - Palette: #F6F4F1 base, #161514 ink, #8A9A7B sage, #D8CFC4 greige.
   - Fonts: Cormorant Garamond + Manrope.
   - Signature: arched window frames holding room illustrations, a before/after room slider, and a horizontal strip of material swatches (wood, stone, linen, brass). Parallax is slow.
10. **cover**: Kha Mỹ Linh, PR & Event Manager. Tags: marketing, media.
    - Hero: a magazine cover. A giant masthead name sits behind the illustrated portrait, with cover lines ("Sự kiện 5.000 khách", …), an issue number and a barcode.
    - Palette: #FFFFFF, #0A0A0A, #FF2E93 hot magenta, #FFE3F0 pale pink.
    - Signature: the cover lines link to sections, and each section is a magazine spread revealed with diagonal mask cuts.
11. **clay**: Tô Hải Nam, 3D artist / motion designer. Tags: creative.
    - Concept: claymorphism, with soft puffy SVG shapes (inner and outer shadows) and a clay-style character.
    - Palette: #FFF7F0 base, #2D2440 ink, #FFB4A2 peach, #9EE6CF mint, #B9A7FF violet.
    - Signature: floating clay shapes in the hero can be dragged and spring back, and cards squish on press.
12. **wander**: Dương Phong, travel creator & tour leader. Tags: media.
    - Hero: a layered parallax landscape (mountains, rice terraces, sea).
    - Palette: #EFE6D2 sand, #1E2A22 ink, #3F5B3A moss, #E9785B sunset coral, #A8D0E6 sky.
    - Signature: a pinned route map whose path draws as you scroll through trips, with trips shown as postcards.
13. **broadsheet**: Nghiêm Thanh Hà, phóng viên / biên tập viên. Tags: media.
    - Concept: a newspaper front page, with a masthead and date line, multi-column layout, a "tin nóng" ticker, and projects as published stories.
    - Palette: #F2EEE3 newsprint, #141414 ink, #1F3FBF editor's blue.
    - Fonts: Literata or Old Standard TT + IBM Plex Mono.
    - Signature: clicking a story opens a reader overlay with a drop cap. On mobile the columns become a single editorial column.

## Collection `night` (dark)

14. **aurora**: Vương Tuệ Lâm, Product Designer. Tags: design.
    - Palette: #0B0B12 base, #EDEBFF text, aurora #8B5CF6 / #22D3EE / #F472B6.
    - Signature: an aurora light that follows the cursor, and a hero that is a small **design-system playground** (toggles, buttons and sliders the visitor can play with, which restyle the hero). Glass appears only on the project cards.
15. **neon**: Cao Nhật Quang, Frontend Developer. Tags: dev.
    - Palette: #06080C base, #D7F7FF text, #22E1FF electric cyan, faint #12202A grid lines.
    - Fonts: JetBrains Mono + Inter Tight.
    - Signature: a working **command palette** (⌘K / Ctrl+K plus a visible button) to jump to sections, copy the email and toggle effects. The hero shows code on the left turning into the rendered UI on the right. It must not look like an IDE: the `code` template already is one.
16. **rays**: Đàm Quốc Bảo, AI/ML Engineer. Tags: dev.
    - Palette: #070B1F deep navy, #E6EBFF text, white light rays, #6C8CFF iris.
    - Signature: slow god-rays from the top behind a centered headline, and a neural-network node graph that lights up layer by layer as you scroll. Project cards show model metrics.
17. **orbit**: Lạc Thiên Phúc, Game Developer (Unity). Tags: dev, creative.
    - Palette: #120A2E indigo, #FF4FD8 nebula magenta, #6EF3C5 mint, star white.
    - Signature: a rocket follows a curved path as the scroll-progress indicator, and sections are planets over a parallax starfield. Optionally, the hero has a tiny arrow-key ship toy.
18. **pantheon**: Ông Gia Khiêm, Creative Director / Brand Strategist. Tags: marketing, design.
    - Palette: #0C0B09 black, #F3EBDD ivory, #C9A45C antique gold, #3A352E stone.
    - Signature: an SVG classical bust, gold shimmer on headings, pillar dividers, and campaigns shown as museum "exhibits" revealed by a rising curtain mask.
19. **reel**: Quách Hữu Tài, Video Editor & Colorist. Tags: media.
    - Hero: a showreel with animated frames, a timecode and a play state.
    - Palette: #121212 charcoal, #F4F1EA warm white, #FF3B30 REC red, #2A2A2A.
    - Signature: scroll progress is an editing **timeline** with a playhead and one clip per section (clickable), and hovering a project scrubs through its frames.
20. **vinyl**: Hứa Linh Đan, music producer & singer-songwriter. Tags: media, creative.
    - Palette: #1A0F14 wine-black, #F5EBDD cream, #FF7A9C rose, #5B3A47 mauve.
    - Signature: a turntable whose tonearm drops on click and the record spins (no audio needed). A waveform acts as the scroll progress bar. Releases are a tracklist and live shows are tour dates.
21. **scope**: Mạc Văn Toàn, Embedded / IoT Engineer. Tags: dev.
    - Palette: #0A0C0A base, #FFE3A3 text, #FFB000 amber phosphor, #7A5200 dim amber.
    - Fonts: IBM Plex Mono + Space Grotesk.
    - Signature: an oscilloscope waveform in the hero reacts to the cursor, PCB traces draw between sections on scroll, and projects are devices with spec sheets.
22. **founder**: Ninh Hà My, startup founder (edtech). Tags: business.
    - Concept: a dark bento of live tiles: local time, product status "đang xây", a milestones timeline, a team counter, press quotes.
    - Palette: #141414 graphite, #FFFFFF text, #7CF5C8 mint, #222222 tiles.
    - Signature: tile borders glow toward the cursor.
23. **adsglass**: Doãn Trọng Nghĩa, Performance Marketer. Tags: marketing.
    - Palette: #101014 base, #F5F5F7 text, #B6FF3B electric lime, #1E1F26 slate.
    - Signature: a pinned funnel (Nhận biết → Quan tâm → Chuyển đổi) fills as you scroll, campaign cards look like ad-dashboard cards with sparklines, and the hero has a big ticking "ROAS ×4.2".
24. **skyline**: Âu Quang Vinh, chuyên viên tư vấn bất động sản cao cấp. Tags: business.
    - Palette: #0D1B2A navy-ink, #F4EFE6 ivory, #FFC977 warm window light, #415A77 slate.
    - Signature: an SVG night skyline whose windows light up progressively as you scroll. Listings are cards with price, area and a map pin, and the CTA is "Đặt lịch xem nhà".
25. **deco**: Kim Phượng Trinh, Hotel / Hospitality Manager. Tags: business.
    - Concept: Art Deco, with fan motifs and fine line geometry.
    - Palette: #0B2B26 dark emerald, #EFE8DF pearl, #F4C2C2 blush.
    - Signature: an art-deco **elevator floor dial** is the section nav (the needle moves with scroll), and brass-line doors open to reveal each section.
