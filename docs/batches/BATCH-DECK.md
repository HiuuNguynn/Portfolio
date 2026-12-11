# Deck batch: the remaining 10 "Trình chiếu" decks get real cut-out photos

The client approved the pilot (`deck-burst`, `deck-blob`). Follow **all of `docs/batches/BATCH-DECK-PILOT.md`**: its tooling (`scripts/cutout.py` with the prepared environment), the photo rules, the 8 rules, and QA and cleanup. Use `qa-<name>-d` as the qa folder. Only the assignments below are new.

Extra rules for this batch:
- **One real person per deck, and a different person from every other deck.** Prefer 2–5 poses of the same model (same `by` photographer, same outfit). Before you pick, `grep` the `by` handle and the photo ID in `templates/*/img/photo/CREDITS.md`. If another template already credits that photographer for a *portrait*, choose someone else.
- The models were downloaded to `~/.u2net` and `~/.rembg`, so **don't download another model**.
- Look at `templates/deck-burst` and `templates/deck-blob` for how the cut-out sits in front of the giant word, including the `thumb_reduced_motion` first paint.

## Assignments
| Template | Persona / colour group | Cut-out and photos | Slide colours |
|---|---|---|---|
| deck-doodle | Hà Minh Châu, PM and business development (woman): business → either | Real businesswoman cut-out (presenting, laptop, arms crossed). Project tiles become real meeting, office and store photos. Keep the doodle-line motif. | light slides pale mustard #F2E2A8; dark slides wine #5A1424; scheme complementary-ish warm |
| deck-gala | Tăng Mỹ Duyên, wedding and event planner (woman): business/creative | Real woman cut-out (smiling, holding a clipboard or flowers). Events use real wedding/reception decor photos (no identifiable couples' faces in close-up). | light slides sage #DCE5D3; terracotta #C97C5D accents; occasional deep sage #5E6F56 slide; scheme analogous soft |
| deck-ink | Lý Bảo Ngân, copywriter (woman): marketing → bold | Real woman cut-out (writing, thinking, pen). Keep the ink-splatter motif. Writing samples get real desk or typewriter photos. | slides alternate red #D0102E and ink #141012; white type; scheme monochromatic red/black |
| deck-noir | Lâm Tuấn Kiệt, stylist and videographer (man): fashion → bold, **black and white is this deck's identity** | Real man cut-out in b/w (fashion pose, holding a camera). Film-set/fashion-shoot photos in b/w. Keep the curtain intro and `thumb_reduced_motion`. | black #060504 and white; grey #8E8B87; scheme monochromatic (the allowed exception) |
| deck-pop | Đinh Ngọc Hân, creative marketer (woman): marketing → bold | Real woman cut-out (megaphone, excited, phone). Campaigns get real social/phone photos. | green #2DB34A dominant slides; yellow #FFE14D slides; black type; scheme complementary-ish green vs yellow |
| deck-retro | Phó Diễm Quỳnh, makeup artist (woman): fashion → bold | Real woman cut-out with a retro or 70s look. Makeup work gets real close-up beauty and palette photos. | mustard #E3A72F light slides; olive #6B7A3A dark slides; cream type; scheme analogous retro |
| deck-sale | Hoa Ngọc Bích, online fashion shop owner (woman): business/marketing → bold | Real woman cut-out (shopping bags, holding clothes). Products get real flat-lay, rack and livestream photos (blur all brand tags). | blush #FFD6E6 light slides; hot pink #FF2E7E slides; small yellow #FFE14D tags; scheme analogous pink |
| deck-taupe | Kiều Thanh Trúc, portrait and beauty photographer (woman): media → bold | Real woman cut-out holding a camera. The work is real beauty and portrait photos (her portfolio). | mauve #7E5E69 dark slides; rose-taupe #E2CFCB light slides (not neutral beige); scheme monochromatic mauve |
| deck-tour | Vương Hải Yến, international tour guide EN–KR (woman): business/media | Real woman traveller/guide cut-out (backpack, pointing, flag). Routes use real Vietnamese places (Hội An, Hạ Long, Sài Gòn). Map slides stay as drawings. | sea blue #0F6E8C slides; flag yellow #FFC93C slides; scheme complementary |
| deck-zine | La Văn Khải, head barista and coffee trainer (man): food → bold | Real man barista cut-out (apron, pouring, holding a cup), with a photocopy/zine treatment (b/w with halftone). Coffee work gets real latte-art, roasting and café photos (Vietnam). | latte tan #D8C3A0 light slides; black #1A1714 slides; scheme monochromatic coffee |
