# Oussama Serhane — Research + Innovation Portfolio

A production-oriented React/Vite/TypeScript portfolio for **Oussama Serhane, Ph.D.** The visual direction is a light, content-first academic portfolio inspired by the clarity and restraint of Ali C. Begen's personal site, while keeping the implementation data-driven, responsive, accessible, and deployable on Cloudflare Pages.

## Current content basis

The current content pass uses the newer two-page academic resume as the primary source, while retaining useful project/software history from the older CV. It also includes the supplied Google Scholar profile and verified public academic/project links where available.

Current verified profile links include:

- Google Scholar: `https://scholar.google.com/citations?user=KzDahPUAAAAJ&hl=en`
- ORCID: `https://orcid.org/0000-0002-9438-672X`
- LinkedIn: `https://linkedin.com/in/soussama`
- GitHub: `https://github.com/oussamaserhane`
- ESI-SBA faculty profile: `https://www.esi-sba.dz/fr/index.php/personnel/serhane-oussama/`
- ESI-SBA Virtual Tour: `https://tour.esi-sba.dz`

The downloadable CV at `public/cv/Oussama_Serhane_CV.pdf` is the newer supplied academic resume.

## What is included

- React 18 + Vite + TypeScript
- React Router
- Tailwind CSS + Radix-backed shadcn-style primitives
- Subtle Framer Motion page transitions
- Restrained academic presentation with no floating assistant or decorative UI clutter
- Fuse.js publication search and filtering
- Research themes organized as **Problem → Approach → Results → Publication → Code/Demo**
- Project gallery + detail modal
- Fablab, CDE/entrepreneurship, teaching, activities, CV, and contact pages
- **Blog** with file-based Markdown posts, GFM tables, code blocks, references, KaTeX equations, and post-local images
- Draft/published blog workflow
- Lazy-loaded routes
- Accessible focus states, semantic structure, keyboard-friendly interactions, and reduced-motion handling
- Cloudflare Pages SPA redirect, `robots.txt`, and sitemap
- A standalone preview for quick visual inspection without installing dependencies


## Current visual direction

- Simple, single-screen academic home page with the same structural idea as the supplied reference screenshot
- Compact top navigation with avatar/identity at left and academic sections at right
- Centered name, short welcome statement, and three clear action buttons
- Six visual entry points in a 3 × 2 layout, in this order: Teaching, Publications, Honors & Awards, Student Projects, Projects, and Blog
- Warm off-white background, restrained burnt-orange accent, navy illustration lines, and generous white space
- Custom original SVG illustrations rather than copied artwork from the reference site
- Dummy avatar remains intentionally temporary and can be replaced by changing one image file
- Internal pages use the same light palette and orange accent for consistency

## Install and run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## How to edit content

Most site content lives in `src/data/`:

- `site.json` — identity, hero copy, metrics, keywords, navigation
- `links.json` — LinkedIn, GitHub, Scholar, ORCID, institutional/project links
- `about.json` — profile, education, experience, skills, languages, hobbies
- `research.json` — research themes and Problem → Approach → Results records
- `publications.json` — publication records, DOI links, tags
- `student-projects.json` — supervised student projects and competition teams
- `projects.json` — research/software/project cards, images, links, and featured state
- `fablab.json`, `entrepreneurship.json`, `teaching.json`, `activities.json`, `cv.json`, `contact.json` — corresponding sections

`TO_BE_ADDED` is intentionally preserved where the supplied CVs and verified public sources do not support a specific detail. This prevents invented publication links, code repositories, project claims, or research results.

## Blog / scientific notes

The blog is now **file-based**. There is no `blog.json` to maintain. Add a Markdown file and the portfolio discovers it automatically.

The recommended structure is one folder per post:

```text
src/content/blogs/
  my-new-post/
    index.md
    cover.png
    figure-1.png
```

The folder name becomes the URL slug (`/blog/my-new-post`). The article begins with a small front-matter block containing its title, date, draft/published state, category, tags, featured flag, and optional relative cover image. Figures can sit in the **same directory** and are referenced with normal relative Markdown such as `![Caption](./figure-1.png)`.

The authoring syntax supports standard Markdown/GFM, KaTeX equations, fenced code, tables, plus two intentionally simple custom markers:

- `**bold**` → bold
- `*italic*` → italic
- `++underline++` → underline
- `==highlight==` → highlighted text
- `~~strike-through~~` → strike-through
- `` `inline code` `` → inline code

Copy `src/content/blogs/scientific-note-template/` to start a new article. A complete guide is in `BLOG_AUTHORING.md`. Drafts appear in local development but are hidden from production.

## Assets

- Placeholder avatar: `public/images/profile/dummy-avatar.png` — intentionally temporary and easy to replace
- Previous extracted CV portrait remains available at `public/images/profile/oussama-serhane.jpg` but is not used by the site
- Project visual placeholders: `public/images/projects/`
- Blog content and figures: `src/content/blogs/` (recommended: one folder per post)
- Fablab assets: `public/images/fablab/`
- CV: `public/cv/Oussama_Serhane_CV.pdf`

Project SVGs are deliberately illustrative rather than fake project photographs. Replace them with real project images/videos when available.

## Local static preview

A dependency-free preview of the redesigned academic home page is included in the package. From the project directory you can run:

```bash
python -m http.server 8765
```

Then open `http://localhost:8765/preview.html`.

## Cloudflare Pages

Recommended settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`
- Node version: current supported LTS

`public/_redirects` contains `/* /index.html 200` so React Router deep links work on static hosting.

After choosing the production domain, update the Open Graph URL in `index.html` and the domain in `public/robots.txt` / `public/sitemap.xml`.

## Remaining content worth adding

The current site intentionally leaves unsupported details pending. The highest-value next inputs are real photos/videos and technical descriptions for **SAHM**, **QUADBOT**, **Digital Twin + ICN/NDN**, Fablab/CDE activities, project/code links, publication PDFs, and the first scientific blog article.

---

## Folder-based academic content (v5)

Teaching modules, publications, honors/awards, and student projects are now maintained as Markdown content instead of JSON.

- Teaching: `src/content/teaching/<module>/index.md` + PDF files in the same folder.
- Publications: `src/content/publications/publications.md` (one file for the whole list).
- Honors & Awards: `src/content/honors/honors.md` (one file for the whole list).
- Student Projects: `src/content/student-projects/<project>/index.md` + local images; optional YouTube embed.
- Blog: `src/content/blogs/<post>/index.md` + local images.

See **`CONTENT_AUTHORING.md`** for exact syntax and copy/paste templates.

### Placeholder lecture PDFs

The `OOP` and `AI` teaching folders contain small placeholder PDFs only to demonstrate the automatic download workflow. Replace those PDF files with your real lecture material; no code change is required. You may also place multiple PDFs in a module folder.
