# Blog authoring guide

The blog is file-based. You do **not** edit a JSON index and you do **not** register a route manually.

## Recommended layout: one folder per post

Create a folder under `src/content/blogs/`:

```text
src/content/blogs/
  my-new-post/
    index.md
    cover.png
    figure-1.png
    experiment-results.svg
```

The folder name becomes the URL slug:

```text
my-new-post  ->  /blog/my-new-post
```

A single Markdown file directly under `src/content/blogs/` is also supported, but one folder per post is recommended because it keeps the article and its figures together.

## Required post format

Start `index.md` with this metadata block:

```md
---
title: Energy-Aware Edge Intelligence
excerpt: A short sentence shown on the blog index.
date: 2026-10-12
status: draft
category: Edge AI
tags: Edge Computing, AI, Energy
featured: false
cover: ./cover.png
---
```

Then write normal Markdown below it.

### Metadata

- `title` — post title.
- `excerpt` — short description shown on the blog page.
- `date` — recommended format `YYYY-MM-DD`.
- `status` — `draft` or `published`. Drafts are visible during local development and hidden from the production build.
- `category` — one short category.
- `tags` — comma-separated tags.
- `featured` — `true` or `false`.
- `cover` — optional relative path to a cover image in the same folder.
- `readingMinutes` — optional. If omitted, it is estimated automatically.
- `updated` — optional update date.

## Text-formatting syntax

| Format | Write this |
|---|---|
| Heading 1 | `# Heading` |
| Heading 2 | `## Heading` |
| Heading 3 | `### Heading` |
| Bold | `**bold text**` |
| Italic | `*italic text*` |
| Underline | `++underlined text++` |
| Highlight | `==highlighted text==` |
| Strike-through | `~~old text~~` |
| Inline code | `` `code` `` |
| Quote | `> quoted text` |
| Bullet | `- item` |
| Numbered list | `1. item` |
| Link | `[label](https://example.com)` |

Underline and highlight are custom portfolio syntax. The other forms are standard Markdown/GFM.

## Images in the same directory

Put the image next to `index.md` and use a relative Markdown path:

```md
![Figure 1. System architecture](./figure-1.png)
```

No image import is required in React. The Vite blog loader resolves it automatically.

## Equations

Inline equation:

```md
The objective is $J(\theta)$.
```

Display equation:

```md
$$
J(\theta)=\mathbb{E}\left[\sum_{t=0}^{T}\gamma^t r_t\right]
$$
```

## Code

````md
```python
def score(x):
    return x * 2
```
````

## Tables

```md
| Metric | Value |
|---|---:|
| Latency | 18 ms |
| Energy | 2.4 J |
```

## Fastest workflow for a new post

1. Copy `src/content/blogs/scientific-note-template/`.
2. Rename the copied folder to the desired URL slug.
3. Edit `index.md`.
4. Replace `cover.svg` and add any figures beside the Markdown file.
5. Keep `status: draft` while writing.
6. Change it to `status: published` when ready.

That is all. The blog index and `/blog/<slug>` route update automatically.
