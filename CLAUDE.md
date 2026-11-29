# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A single-page personal portfolio: React 19, TypeScript, Vite (rolldown-vite), Tailwind CSS v4. There is no backend. `README.md` is the unmodified Vite template.

## Commands

```bash
npm run dev       # dev server
npm run build     # tsc -b (type check), then vite build into dist/
npm run lint      # ESLint over the whole repo
npm run preview   # serve the built dist/

npx tsc -b                                       # type check only
npx eslint src/components/ProjectsSection.tsx    # lint one file
```

No test framework is configured. Verify changes with `npm run build`, `npm run lint` and a look in the browser.

## Architecture

`App.tsx` mounts the toaster, Vercel Analytics and a router with two routes: `pages/Home.tsx` and a catch-all `NotFound`. `Home` stacks the section components in page order between `Navbar` and `Footer`.

**Content is hardcoded.** Each section keeps its data in an array at the top of its own component file (`projects`, `experiences`, `education`, `skillCategories`, `blogPosts`, `navItems`). A content change is a code edit.

Things that span several files:

- **Navigation** is hash anchors: `navItems` in `Navbar.tsx` must match each section's `id`.
- **Social links** are written out separately in `ContactSection.tsx` and `Footer.tsx`.
- **The CV** is `src/assets/CV.pdf`, imported by both `Navbar.tsx` and `HeroSection.tsx`. Replace the file in place.
- **Scroll reveal:** `useScrollReveal()` returns a ref for a section; descendants with `reveal-init` (plus optional `delay-100` to `delay-500`) are revealed when they scroll into view. `reveal-init` is `opacity: 0`, so without the ref the content stays invisible. Only elements present at mount are observed.
- **Toasts:** `hooks/use-toast.ts` holds module-level state rendered by `components/ui/toaster.tsx`.

### Projects section

`ProjectsSection.tsx` holds the data and cards; `ProjectDetailModal.tsx` defines the `ProjectData` type and the detail view.

- Array order is display order, and cards alternate image left/right by index. `id` only needs to be unique (it keys the modal so the carousel resets per project); it does not follow display order.
- `image` is the card cover. `images` drives the modal carousel and is listed separately, so include the cover there too. `videoUrl`, if set, replaces the carousel.
- `imagePosition` crops the card cover: `"left"` or `"top"` (the default).
- Cards show the first 6 `tags` and a `+N MORE` badge; the modal shows all.
- `demoUrl` and `githubUrl` are each optional. With neither, the modal drops its links sidebar.
- The modal is rendered outside the `reveal-init` wrappers. Keep it there: their CSS transform would break its fixed positioning.
- The whole card list is one reveal target and far taller than a phone screen, so this section calls `useScrollReveal({ threshold: 0 })`. A higher threshold leaves the list invisible on phones.

#### Adding or editing a project

- Screenshots go directly in `public/projects/` (no subfolders), named `<project>-<screen>.png` in kebab-case.
- Use `imagePosition: "left"` for dashboards and admin screens, `"top"` for hero and landing screenshots.
- Ask the owner whether to include a demo link, a source link or both.

#### Writing project content

These rules apply to every new or edited project. Leave the text of other entries unchanged unless asked.

| Field | Length | Content |
|---|---|---|
| `title` | | The project's name, with a colon before any subtitle |
| `description` | 20–35 words | One third-person sentence: what it is, who it is for if relevant, and its main capabilities |
| `longDescription` | 2 paragraphs, 45–75 words each, separated by `\n\n` | First: what it is, who it is for and the problem it solves. Second: the main tech stack and how it fits together, plus the owner's role in group work |
| `features` | 5–6 bullets, 12–25 words each | One concrete capability per bullet, naming the technology where useful, with no closing period. Bullets about the owner's own work start with a verb such as "Led" or "Built" |
| `challenges` | 2–3 sentences, 50–80 words | Required. First the specific difficulty, then how it was solved and what that achieved |
| `tags` | | Public technology and skill names, the most distinctive six first |

- **Voice:** use "I" only in `longDescription` and `challenges`, for the owner's own work.
- **Accuracy:** use only facts the owner has supplied. Ask about missing details, such as their role or the team size, instead of guessing. Include user counts, speed figures, test scores and other results only if supplied.
- **Group work:** say it was a group project, give the team size if known, and credit the owner only with their own part.
- **Tone:** describe what the project does. No unsupported praise such as "seamless", "highly optimized" or "perfect scores".
- **No internal detail:** no file paths, function names, table names, internal constants or backticks in the text. Public technology names are fine.

## Styling

- Tailwind v4 is configured in CSS (`src/index.css`) through the `@tailwindcss/vite` plugin; there is no `tailwind.config`. Colors are HSL variables in `:root` exposed through `@theme`. The hex comments beside them are not all accurate.
- Custom utilities there include `neo-shadow`, `neo-shadow-sm`, `neo-border` and a redefined `container`.
- The look is neo-brutalist: cream background, black 2–3px borders, hard offset shadows, uppercase heavy headings, and hover states that shift the element and remove its shadow.
- `index.html` loads Outfit and Geist, but the CSS asks for Inter and Space Grotesk, which are not loaded.

## Gotchas

- Use relative imports. The `@/` alias exists in `vite.config.ts` but not in the TypeScript config, so `tsc` would reject it.
- `verbatimModuleSyntax` is on: type-only imports need `import type`.
- The React Compiler runs through Babel in `vite.config.ts`.
- The contact form only simulates sending: it waits, shows a success toast and sends nothing.
- Blog links point to `#` as placeholders.
- Files in `public/` are referenced from the root (`/projects/...`). The portrait's filename contains a space: `/dineth .jpg`.

## Other files

- `memory.md` holds session handoff notes (`/remember save` and `/remember restore`).
- `graphify-out/` is a generated knowledge graph dated 2026-06-18; check it against the source before relying on it.
