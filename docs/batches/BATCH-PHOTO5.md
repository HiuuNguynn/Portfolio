# Real-photo batch 5 (4 modern + 6 dark templates)

The client says the catalog looks too AI. Replace cartoon portraits and illustrated scenes with REAL photography, Vietnam where possible.

## Rules for every agent
Follow the "Rules for every agent" section of `docs/batches/BATCH-PHOTO4.md` exactly: STYLE-HUMAN, the photo pipeline, folders, port, QA, cleanup, and a report under 80 words. Swap in your own template name.

Your photo candidates are in `img/photo/_candidates.json` and the contact sheet in `_sheet.jpg`. Downloads use `src` + `?w=1600&q=78&fm=jpg&fit=max`.

Dark templates must keep their dark mood. Grade photos to fit with CSS filters, duotone or overlays. Text over photos must still meet contrast.

## Assignments (hero compositions are pre-assigned so the catalog stays varied)

- **metrics** (retail data analyst Hoàng Đức Anh; analytics-app layout)
  - Hero: DASHBOARD WITH A PHOTO TILE. Keep the sidebar app shell, the SVG charts, the KPI cards with sparklines and the SQL/Python filter (charts are information).
  - Replace the avatar with a real portrait inside the profile card.
  - Project thumbnails mix a real context photo (supermarket shelves, a convenience store, a warehouse) with the chart.
  - Remove any 4-up "+" stat row that isn't real dashboard data.
- **plain** (development economist TS. Mạc Thu Hương; ultra-minimal text-only)
  - Hero: STAYS TEXT-LED. This template's identity is "almost no graphics".
  - Add exactly ONE small real portrait, b/w, beside the name like an academic page.
  - Add one or two real fieldwork photos (Mekong rice fields, a village interview) as captioned figures in a publication or about entry.
  - The `fig-*.svg` charts stay as research figures.
  - Remove the avatar SVG. Keep the light/dark toggle.
- **tally** (accountant/auditor Bế Thanh Xuân; ledger page with a red margin)
  - Hero: DOCUMENT. Keep the ledger-ruled page and the thermal receipt roll that prints on scroll and stamps ĐÃ ĐỐI SOÁT.
  - The portrait becomes a real photo clipped to the ledger with a paper clip.
  - Project covers become real context photos (warehouse, receipts, office documents).
- **workspace** (HR / talent acquisition Lương Thu Trang; Notion-like doc)
  - Hero: DOC COVER + ICON. The cover banner becomes a real photo (a job fair or office team), and the page icon becomes a real round portrait overlapping the cover edge, like a real doc page.
  - Keep the page tree, toggles, colored tags and the 3-view table.
  - Project covers become real photos.
- **couture** (fashion designer Phí Ngân Hà; black editorial, bone, acid lilac)
  - Hero: EDITORIAL COVER. A real tall fashion photo (áo dài or editorial look) with the hairline name threaded behind the model via z-index, or over a calm area.
  - The vertical film-strip lookbook uses real fashion photos.
  - Fabric swatches become real fabric close-ups.
  - Keep the runway timeline. Remove `model.svg` and `avatar.svg`.
- **forge** (mechanical / industrial product engineer Lục Hải Đăng; graphite + hot neon)
  - Hero: SPLIT, PHOTO LEFT (about 60/40). A real workshop/CNC/prototype photo graded dark with a neon edge-light accent, plus the name.
  - Exploded-view drawings (`x-*.svg`) and spec/tolerance tables stay as technical information.
  - Project covers become real product/part photos graded to the palette.
  - A small real portrait goes in the about section.
- **orbit** (Unity game developer Lạc Thiên Phúc; starfield, planets, rocket progress)
  - Hero: TYPE-LED OVER A REAL NIGHT SKY. A real photo of the Vietnamese night sky / Milky Way replaces the drawn starfield as the background, with the name large.
  - Keep the rocket progress bar and the little steerable ship; they are interaction, not the person.
  - Game covers stay as his game art only if they read as game screenshots; otherwise use real dev-setup photos.
  - A real portrait goes in the about section.
- **pantheon** (creative director Ông Gia Khiêm; marble bust under a dome, gilded frames, velvet curtain)
  - Hero: MUSEUM. Replace the drawn bust with a REAL photo of the person lit like a museum portrait (dark background, warm side light; grade it), framed in the gilded frame.
  - Exhibits (campaigns) become real photos in gilded frames (advertising shoot, product, gallery).
  - Keep the velvet-curtain reveal.
- **reel** (video editor & colorist Quách Hữu Tài; charcoal, red REC dot)
  - Hero: SHOWREEL MONITOR. The monitor shows a REAL film still (a Vietnamese street or landscape, cinematic grade) with running timecode.
  - Hover-scrub frames per project (`p*-*.svg`) become real stills. Several crops of the same photo with different grades (CSS filters) are acceptable to simulate a shot sequence.
  - Keep the timeline scrollbar. A real portrait goes in the about section.
- **scope** (embedded / IoT engineer Mạc Văn Toàn; amber oscilloscope, PCB traces)
  - Hero: PANORAMIC BAND. A real circuit-board or field-device photo (Mekong irrigation/salinity sensor in a rice field) as a wide band, with the oscilloscope trace kept as the signature interaction.
  - Device cards become real photos of electronics in the field.
  - Keep the PCB-trace drawings between sections.
  - A real portrait goes in the about section.
