# Batch "jobs 3": 13 Figma-community styles × thin professions, plus 2 extra soft ones

Style file by collection:
- `soft` → `STYLE-SKY.md`
- `web` and `night` → `STYLE-WEB.md`
- `bold` → `BRIEF.md`. A playful whole-page metaphor is fine, but content must stay short and never hidden (STYLE-SKY §2 and §8).

Everything is fictional: no real companies, schools, brands, car makers or logos. Check `templates/*/template.json` so your fonts (**every** family, not just display), palette and scroll mode don't repeat a sibling. 66 templates exist already, and two agents in the last batch picked the same fonts, so pick unusual families. Each is listed on the line for your own entry below; don't take one from a sibling's line.

## Rules for every agent (read carefully)
- Work ONLY inside `templates/<name>/` and the scratch folder `/tmp/claude-1000/-home-hieu-Documents-HiuNT-Portfolio/8f0aac40-9651-4f1b-aefd-2be4511b87f8/scratchpad/qa-<name>/`. Others work in parallel.
- Never run `scripts/build_catalog.py` and never edit the root `index.html` or `catalog.js`.
- Deliverables: `index.html`, `data.js` (all content as `window.PORTFOLIO`; optional template-only fields are documented at the top with fallbacks), `img/` (polished self-made SVG, no real photos), and `template.json` (format and limits in BRIEF.md, with `"collection"` set, and `"scroll"` for soft/deck).
- Fonts must have the Vietnamese subset. Check with `curl -s -A "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36" "https://fonts.googleapis.com/css2?family=Name+Here" | grep -c "/\* vietnamese \*/"`, without `:wght@` axes in this check. Test "Nguyễn Thị Ánh Dương" and "KINH NGHIỆM".
- The catalog thumbnail is a headless-Chrome screenshot at load, where CSS transitions don't advance. The first paint at 1440×900 must look finished, and reveal-on-scroll content must never stay hidden (add a safety timeout).
- QA:
  - Every section at 1440×900 and 390×844, and the hero at 1024×768.
  - No horizontal overflow, no JS errors.
  - Reduced motion works.
  - Minimal data shows no "undefined".
  - Fix what a picky art director would flag.
- Disk space is limited: at the end delete your qa folder and stop any server/Chrome you started. Avoid `rm -rf` on anything outside your own qa folder.
- Report in under 150 words: files, concept in 3 lines, verified, limitations. No code.

## web (light)
1. **logofolio**: Lò Gia Khang, logo & brand-identity designer. Tags: design.
   - Figma style: *Logofolio*. A strict black-and-white grid where every cell is one logo mark with its year and client. Hovering a cell reveals the construction grid and the client story.
   - Palette: #FAFAF7, #0E0E0E, #FF3B1F signal red.
   - Draw 9–12 original fictional logos.
2. **brandbook**: Doãn Mai Chi, brand manager. Tags: marketing.
   - Figma style: *Brand book*. The page reads like a brand-guideline document, with numbered chapters: mission, colours (swatches with HEX/CMYK), typography specimen, logo do/don't, tone of voice, and campaigns as applications.
   - Palette: #F4F1EC, #3B1F3F aubergine, #F7B7A3 peach, #D99A2B ochre.
3. **namecard**: ThS. Quan Bảo Ngọc, chuyên viên tâm lý / tham vấn. Tags: health.
   - Figma style: *Digital business card / link-in-bio*. The first screen is ONE beautiful card: photo, title, a big "Đặt lịch" button, social and contact buttons, a QR code (draw an SVG QR-like pattern) and "Lưu danh bạ" (download a .vcf generated in JS). Below the card sits a short scroll of about, services and FAQ.
   - Palette: #ECEAF4 mist, #1F4E5A deep teal, #F2B880 apricot.
   - Tone: calm, confidential, non-clinical. No diagnoses or promises.
4. **resume**: Lã Đức Minh, chuyên viên pháp chế doanh nghiệp. Tags: legal, business.
   - Figma style: *Digital résumé (A4)*. On screen the page is a beautiful A4-proportion CV sheet, with "Tải PDF" calling `window.print()`. A proper `@media print` stylesheet makes the printout exactly one or two clean A4 pages.
   - Palette: #FFFFFF paper on #E9ECEF desk, #1E2A3A ink, #1C6E8C accent.
   - It must look different from `counsel` (lawyer, rose).
5. **plain**: TS. Mạc Thu Hương, giảng viên & nhà nghiên cứu (kinh tế phát triển). Tags: education.
   - Figma style: *Ultra-minimal text-only*. One narrow column of text, publications list with DOI-style links, teaching, talks, CV link. It is almost no graphics but exquisite typography. A light/dark toggle is allowed.
   - Palette: #FFFEFB, #111111, #2453FF link blue.
6. **verde**: Hầu Quốc Thái, kỹ sư năng lượng tái tạo (điện mặt trời, gió). Tags: business.
   - Figma style: *Green energy landing*. A wide landscape hero with solar panels and wind turbines (SVG), and a live "kWh generated / tấn CO₂ giảm" counter. Projects are plant cards with capacity (MWp), plus a sun-path chart.
   - Palette: #F1F6EE, #12261C ink, #2F855A green, #F6C343 solar yellow.
7. **buildteam**: Đội "Nhà Mộc 5 Người", thiết kế & thi công sửa nhà (a small team, not one person). Tags: business, design.
   - Figma style: *Agency / studio*. A bold black/white grid, a huge wordmark, team-member cards (5 people), services, a before/after reno slider, a process, and a quote request form (mailto).
   - Palette: #F5F5F0, #111111, #B5482F brick, #D9D9D4 concrete.
   - The template supports a `team` array (document it).

## night (dark)
8. **forge**: Lục Hải Đăng, kỹ sư cơ khí / thiết kế sản phẩm công nghiệp. Tags: business, design.
   - Figma style: *Neon industrial*. Products float on graphite under neon edge-light, with exploded-view SVG drawings that separate on scroll, spec tables and tolerance callouts.
   - Palette: #0F1113, #E8ECEF, #FF4D2E hot neon, #9AA4AE steel.
9. **couture**: Phí Ngân Hà, nhà thiết kế thời trang. Tags: fashion, creative.
   - Figma style: *Futuristic fashion*. Black editorial with hairline type, a tall model illustration, a collection lookbook in a vertical film strip, fabric swatches and a runway show timeline.
   - Palette: #0A0A0A, #EDE6DA bone, #C7B6FF acid lilac, chrome grey #8E8E93.
   - It must look different from `runway` (soft blush lookbook) and `deck-noir`.
10. **motor**: Âu Dương Nhật, tư vấn bán ô tô. Tags: business.
    - Figma style: *Car selling website*. A sleek showroom hero with a fictional car SVG, a spec strip (0–100, km range, giá lăn bánh ước tính), car cards with filters, a loan/instalment calculator, testimonials, and a "Đăng ký lái thử" CTA.
    - Palette: #0B1220 midnight, #E10600 racing red, #C9CED6 silver, #F5F7FA.
    - Invent car model names; no real brands.

## bold (experimental)
11. **y2k**: Quách Bảo Anh, sinh viên năm 3 thiết kế đồ hoạ (Gen Z). Tags: student, design.
    - Figma style: *Y2K / acid sticker*. Chrome 3D-look SVG stickers, star sparkles, a desktop-sticker collage hero, wavy text and pixel cursors.
    - Palette: #E6E8EE chrome, #111111, #FF4FB8 hot pink, #8FD3FF baby blue.
    - Stickers can be dragged. Keep the content clear.
12. **kinetic**: Châu Minh Quân, MC & diễn giả. Tags: media, education.
    - Figma style: *Kinetic typography*. Giant words move, rotate and swap with scroll and cursor, and the hero cycles "MC · DIỄN GIẢ · NGƯỜI KỂ CHUYỆN". Events appear as a big-type list, plus a showreel stub and a booking CTA.
    - Palette: #0A0A0A, #FFFFFF, #3D5AFE electric blue.
    - Keep it readable; reduced motion stops all movement.

## soft (sky family)
13. **boho**: Ninh Diệu Linh, huấn luyện viên yoga & chuyên gia dinh dưỡng. Tags: sport, health.
    - Figma style: *Boho*. Earthy arches, dried-flower line art, a sun motif, and class schedule cards, with a weekly meal-plan bowl illustration.
    - Palette: #F6EFE4 cream, #C98B7B clay rose, #7A7A4A olive, #3A2F28 ink.
14. **nurse**: ĐD. Vũ Thị Mai Hương, điều dưỡng hồi sức. Tags: health.
    - Objects: a nurse's shift badge, a vital-signs chart that draws gently, a care-plan clipboard, and thank-you notes from patients' families.
    - Palette: #FFF8E6 butter cream, #E5484D care red, #9BC1A3 sage, #23324A navy ink.
    - Keep it warm and dignified.
15. **kinder**: Cô Hồ Ngọc Diệp, giáo viên mầm non. Tags: education.
    - Objects: a crayon-drawn world, building blocks for stats, a daily schedule as a picture timetable, children's art as projects (draw them childlike) and a parent-note card.
    - Palette: #FFF7E8, #F25C54 crayon red, #4D9DE0 blue, #F7C548 yellow, #6CBF84 green.
    - It must look different from `classroom` (secondary-school teacher).

## Pre-assigned font families (to avoid collisions between parallel agents)
Use these unless the vietnamese check fails. If one fails, replace it with a family that appears **nowhere** in this list and in no `templates/*/template.json`.
- logofolio: Asap + Noto Sans Mono
- brandbook: Ysabeau + Andada Pro
- namecard: Gentium Book Plus + Niramit
- resume: Roboto Serif + Arimo
- plain: Noto Serif (single family)
- verde: Prompt + Krub
- buildteam: Darker Grotesque + Asap Condensed
- forge: Chakra Petch + Saira
- couture: Arima + Athiti
- motor: Exo 2 + Roboto Condensed
- y2k: Coiny + Baloo Bhai 2
- kinetic: Kanit + Mitr
- boho: Pridi + KoHo + Pattaya (script accent)
- nurse: Merriweather + Merriweather Sans
- kinder: Grandstander + K2D
