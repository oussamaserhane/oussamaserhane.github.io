# Content Authoring Guide

This version of the portfolio is designed so that the main academic content can be edited without touching React components.

## 1. Teaching: one folder per module

Location:

```text
src/content/teaching/
  OOP/
    index.md
    OOP_Lecture_Notes.pdf
  AI/
    index.md
    AI_Lecture_Notes.pdf
```

To add a module:

1. Copy `src/content/teaching/_module-template/`.
2. Rename the folder, for example `Data-Structures`.
3. Edit `index.md`.
4. Put one or more `.pdf` files in the same folder.

The website automatically discovers the module and every PDF in the folder. Each PDF gets a download link. You do not need to edit React code or register the file anywhere.

Example `index.md`:

```md
---
title: Object-Oriented Programming
shortTitle: OOP
code: OOP
order: 1
level: Computer Science
semester: Semester 1
excerpt: Java programming and object-oriented design.
---

## Module overview

Write the module introduction here.

### Main topics

- Classes and objects
- Inheritance
- Polymorphism
```

The `order` field controls the order on the Teaching page.

## 2. Publications: one Markdown file for the complete list

Location:

```text
src/content/publications/publications.md
```

To add a publication, copy one complete `##` section and edit it:

```md
## Paper title
- **Authors:** Oussama Serhane; Coauthor One; Coauthor Two
- **Venue:** Journal or Conference Name
- **Year:** 2026
- **DOI:** https://doi.org/...
- **PDF:** https://... or TO_BE_ADDED
- **Scholar:** https://scholar.google.com/...
- **Tags:** Edge Computing, AI, Optimization
```

Important:

- Separate authors with semicolons `;`.
- Separate tags with commas `,`.
- Use `TO_BE_ADDED` for a missing link.
- The website automatically sorts publications by year and keeps search/filter functionality.

## 3. Honors & Awards: one Markdown file

Location:

```text
src/content/honors/honors.md
```

Add an item by copying a full `##` section:

```md
## Award title
- **Year:** 2026
- **Category:** Award
- **Location:** City, Country
- **Organization:** Organization name
- **Description:** Short description of the recognition.
```

The website automatically sorts entries by year.

## 4. Student Projects: one folder per project

Location:

```text
src/content/student-projects/
  droneload-international-2025/
    index.md
    cover.svg
    prototype.jpg
```

To add a student project:

1. Copy `src/content/student-projects/_project-template/`.
2. Rename the folder. The folder name becomes the URL slug.
3. Edit `index.md`.
4. Put project images in the same folder.
5. Optionally add a YouTube URL.

Example metadata:

```md
---
title: Autonomous Delivery Robot
excerpt: Student robotics project developed under supervision.
date: 2026
status: published
category: Robotics
tags: Robotics, ROS, Computer Vision
featured: true
cover: ./cover.jpg
youtube: https://www.youtube.com/watch?v=VIDEO_ID
projectLink: TO_BE_ADDED
---
```

If `youtube:` contains a valid YouTube URL, the project page automatically renders a responsive video player.

You can also embed additional YouTube videos anywhere inside the Markdown body with:

```text
::youtube[https://www.youtube.com/watch?v=VIDEO_ID]
```

Images in the same folder use ordinary Markdown:

```md
![Robot prototype](./prototype.jpg)
```

Use `status: draft` while preparing a project. Drafts are visible during local development and hidden from the production build.

## 5. Blog: one folder per post

The existing blog system continues to use:

```text
src/content/blogs/
  article-slug/
    index.md
    cover.png
    figure-1.png
```

See `BLOG_AUTHORING.md` for the full blog workflow.

## 6. Shared text-formatting syntax

Blog posts, teaching module introductions, and student project pages support:

```md
**bold**
*italic*
++underlined++
==highlighted==
~~strikethrough~~
`inline code`

## Section heading
### Subsection heading

> Quotation or important note

[Link text](https://example.com)
```

Scientific equations are supported:

```md
Inline: $E = mc^2$

$$
J(\theta)=\mathbb{E}\left[\sum_t \gamma^t r_t\right]
$$
```

Tables and fenced code blocks are also supported.

## 7. Files that are now content sources

The following old JSON files are no longer used and were removed to avoid duplicate sources of truth:

- `src/data/teaching.json`
- `src/data/publications.json`
- `src/data/activities.json`
- `src/data/student-projects.json`

Teaching, publications, honors, and student projects now come directly from the Markdown/folder structure described above.
