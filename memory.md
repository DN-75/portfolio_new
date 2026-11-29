# Memory — Portfolio Projects Section

Last updated: 2026-11-29

---

## What was built

**Files modified this session:**
- `src/components/ProjectDetailModal.tsx` — Added `imagePosition?: "left" | "top"` to `ProjectData` interface; restructured modal content grid: OVERVIEW (`md:col-span-2`) + LINKS sidebar (`md:order-2`) side-by-side, then KEY FEATURES and CHALLENGES & LEARNINGS full-width (`md:col-span-3`) below; mobile order via `md:order-*`: Overview → Key Features → Challenges → Links.
- `src/components/ProjectsSection.tsx` — Added 5 new `ProjectData` entries (ids 6, 5, 7, 8, 9); card tag truncation: `.slice(0, 6)` + `+N MORE` badge (modal shows all tags).
- `src/assets/CV.pdf` — Replaced with updated CV (59,557 bytes, sourced from `public/CV-Updated.pdf`).

**Screenshots moved/renamed to `public/projects/` (kebab-case, no subfolders):**
- SLIoT: `sliot-hero.png`, `sliot-island-map.png`, `sliot-register.png`, `sliot-timeline.png`, `sliot-footer.png`
- SpiritX: `spiritx-hero.png`, `spiritx-timeline.png`, `spiritx-register-cta.png`, `spiritx-register-wizard.png`
- CTF: `ctf-briefing-home.png`, `ctf-shift-login.png`, `ctf-success-flag.png`
- Kandypack: `kandypack-login.png`, `kandypack-orders.png`, `kandypack-train-schedule.png`, `kandypack-users.png`

**Projects added (in order at top of `projects[]`):**
| id | Title | Cover | imagePosition | Links |
|----|-------|-------|---------------|-------|
| 6 | SLIoT Challenge 2027 Platform | `sliot-hero.png` | `"top"` | demoUrl: `https://sliot.cse.mrt.ac.lk` |
| 5 | MoraSpirit Certificate & Verification System | `moraspirit-home.png` | `"left"` | githubUrl only |
| 7 | SpiritX 2.0 Platform | `spiritx-hero.png` | `"top"` | demoUrl: `https://spiritx.moraspirit.com` |
| 8 | M-Society: Operation Shift Breach | `ctf-briefing-home.png` | `"left"` | githubUrl: `https://github.com/DN-75/25-batch-ctf.git` |
| 9 | Kandypack Rail & Road Logistics | `kandypack-login.png` | `"top"` | githubUrl: `https://github.com/DB-Group-17/Kandypack-Web.git` |

**Current full project order in `projects[]`:**
SLIoT (6) → MoraSpirit (5) → SpiritX (7) → M-Society CTF (8) → Kandypack (9) → Trinity Showdown (2) → ExpertConnect (4) → Landing Page Template (1?) → InternConnect (3?)

**Next available project id: 10**

---

## Decisions made

**Content writing rules (non-negotiable):**
1. No internal code/DB jargon — no file paths, function names, SQL procedure names, table names, internal constants, backtick identifiers.
2. Keep recognisable tech stack — frameworks, libraries, databases, cloud services by public name are fine.
3. No markdown backticks in copy fields (`description`, `longDescription`, `features[]`, `challenges`).
4. Length: `description` 20–35 words; `longDescription` 2 short paragraphs (~20s read); `features` 4–6 bullets (1–2 lines each); `challenges` 1 paragraph (2–4 sentences).
5. Group projects: explicitly state it's a group project and clearly call out your specific contributions.
6. `imagePosition`: `"left"` for dashboard/admin UIs where left-anchored content matters; `"top"` for centre-composed hero/landing screenshots.
7. Card tags: first 6 slots show on card — arrange most distinctive/relevant first (e.g. `Cybersecurity`, `OSINT`, `THC-Hydra` first for CTF project).
8. Links: always ask user whether to include `demoUrl`, `githubUrl`, or both — never assume.

**Modal layout decision:**
- Grid: OVERVIEW (col-span-2) + LINKS sidebar (order-2) side-by-side | KEY FEATURES + CHALLENGES full-width below.
- Mobile: Overview → Key Features → Challenges → Links (links last via `md:order-*`).

**Screenshot filenames:** Always kebab-case, all flat in `public/projects/` — no subfolders.

---

## Problems solved

- MoraSpirit `moraspirit-home.png` top nav/logo is cropped at default `object-position: 0% 50%`. If logo visibility is needed, change to `object-left-top`. **Not yet actioned — user did not request it.**
- Browser automation carousel "Next screenshot" button sometimes needs two clicks (focus then click). This is a browser subagent friction, not a code bug. Use tab-click or carousel dot navigation as workaround.
- CTF project: M-Society title had `//` removed → now uses `:` as separator ("M-Society: Operation Shift Breach"). Skills/tags reordered: cybersecurity-related tags (`Cybersecurity`, `OSINT`, `THC-Hydra`, `Web Security`) placed first so they appear on the card.
- Display image for CTF project set to `ctf-shift-login.png` (image 2) — not the default first image.

---

## Current state

- **All 5 new projects fully built, build passes, lint passes, browser-verified.**
- `public/projects/` is clean — no leftover subfolders (`SL-IOT/`, `SpiritX/`, `CTF/`, `kandypack/`).
- All screenshots load 200 OK in the modal carousel.
- Tag truncation (+N MORE) works correctly on cards.
- Modal 1/N counter correct for all projects.
- No broken links: github/demo URLs verified.
- `src/assets/CV.pdf` is the updated version.

---

## Next session starts with

The next project to add (if any) should follow this workflow:
1. User pastes dossier + confirms screenshots are in `public/projects/<FolderName>/`
2. View all screenshots → determine best cover image and `imagePosition`
3. Read `src/components/ProjectsSection.tsx` to find insertion point and next available id (currently **10**)
4. Architect phase: clarify cover image, kebab-case filenames, link decisions, card position, role/group framing — wait for "ok"/"build"
5. Move/rename PNGs (flat to `public/projects/<slug>-name.png`), delete empty folder
6. Insert `ProjectData` object at correct array position
7. `npm run build && npm run lint` — must pass 0 errors
8. Start `npx vite preview --port 4173 --host 127.0.0.1` daemon, invoke browser subagent to verify: card order, cover image, tag truncation, links, modal counter, all slides 200 OK, no Source Code when `githubUrl` absent
9. Kill preview server daemon after verification

---

## Open questions

1. **MoraSpirit logo crop**: `moraspirit-home.png` top nav/logo is vertically cropped. If the user wants the logo visible, change `imagePosition` from `"left"` to `"left-top"` (requires adding `"left-top"` handling in `ProjectDetailModal.tsx` with `object-left-top`). No action taken yet.
2. **Existing older projects** (Trinity Showdown, ExpertConnect, Landing Page Template, InternConnect): These were already in the array before this session. Their ids, screenshots, and copy have not been reviewed or updated this session.
3. **No task tracker (`Docs/09_task-tracker.md`) found** in this portfolio project — skill instruction to sync it was skipped (no tracker exists).
