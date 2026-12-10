# Portfolio data schema (shared by every template)

Each template folder is self-contained:

```
templates/<name>/
  index.html   ← layout + CSS + render script (reads window.PORTFOLIO)
  data.js      ← ALL content lives here: window.PORTFOLIO = { … }
  img/         ← this template's images (mock SVGs for the demo)
```

To build a client's site: copy the folder, rewrite `data.js`, and swap the images in `img/`. Never put content strings inside `index.html` except fixed UI labels (section titles, button text).

`index.html` loads `<script src="data.js"></script>` before its own render script. That way it works when opened directly from disk (file://) and on any static host. Don't use fetch().

## Shape

Fields marked `?` are optional. Templates must render cleanly when an optional field or a whole optional section is missing or empty: hide the section, don't print "undefined".

```js
window.PORTFOLIO = {
  meta: { lang: "vi", title: "Tên · Portfolio", description: "…" },

  profile: {
    name: "Trần Minh Khoa",           // full name
    shortName: "Khoa",                // for logo / greetings
    role: "Backend Developer",        // one line
    tagline: "…",                     // hero sentence, ≤ 25 words
    bio: ["paragraph 1", "paragraph 2"],
    location?: "TP. Hồ Chí Minh",
    availability?: "Đang tìm việc full-time từ 01/2027",
    avatar?: "img/avatar.svg",        // portrait (transparent cut-out preferred)
    photos?: [{ src, caption? }],     // casual photos
    cv?: "cv.pdf"
  },

  stats?: [{ value: "3+", label: "năm kinh nghiệm" }],          // 2–4 items

  skills?: [{ group: "Backend", items: ["Node.js", "Go", "PostgreSQL"] }],

  experience?: [{
    company: "…", role: "…", period: "03/2024 – nay", location?: "…",
    summary: "…", highlights?: ["…"], tags?: ["…"], logo?: "img/…", images?: ["img/…"]
  }],

  education?: [{ school: "…", degree: "…", period: "…", note?: "GPA 3.6/4.0" }],

  projects?: [{
    title: "…", slug: "…", category: "…", year: "2026", role?: "…",
    summary: "…",                      // 1 sentence
    problem?: "…", idea?: "…",         // optional case-study depth
    result?: { value: "+38%", label: "tỉ lệ chuyển đổi" },
    tags?: ["…"], steps?: ["…"],
    cover?: "img/…", images?: ["img/…"],
    link?: "https://…", repo?: "https://…"
  }],

  activities?: [{ org: "…", role: "…", period: "…", highlights?: ["…"], images?: ["img/…"] }],

  awards?: [{ title: "…", issuer: "…", year: "…", link?: "…" }],

  testimonials?: [{ quote: "…", name: "…", role: "…" }],

  contact: {
    email: "…", phone?: "…", message?: "…",          // message = closing CTA sentence
    links?: [{ label: "GitHub", url: "https://…", handle?: "@…" }]
  }
};
```

## Rules for every template
- Vanilla HTML/CSS/JS in one `index.html`. No build step, no frameworks. Google Fonts is fine (pick families with the Vietnamese subset).
- Escape data before inserting it into HTML (`esc()` helper). Content is plain text.
- Responsive from 360px to 1920px with no horizontal scroll. Visible `:focus-visible`. Respect `prefers-reduced-motion`. Real `<button>`/`<a>` elements. `alt` on images.
- All demo content is fictional (made-up Vietnamese person, `@example.com` emails, `0900 000 000` phones, `#` links). Mock images are self-made SVG or CSS. No stock photos, no hotlinks.
