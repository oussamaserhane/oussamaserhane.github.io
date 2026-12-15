---
title: Scientific Note Template
excerpt: Copy this folder, rename it, edit index.md, and keep the post figures beside the article file.
date: 2026-10-12
status: draft
category: Research Notes
tags: Scientific Writing, Template
featured: true
cover: ./cover.svg
---

# Scientific Note Template

> **Status:** This is a draft authoring template. Copy the whole folder and rename it to the slug you want in the URL.

## Formatting syntax

Use normal Markdown plus two simple custom markers:

| What you want | Syntax | Result |
|---|---|---|
| Bold | `**important text**` | **important text** |
| Italic | `*emphasis*` | *emphasis* |
| Underline | `++underlined text++` | ++underlined text++ |
| Highlight | `==key result==` | ==key result== |
| Strike-through | `~~old text~~` | ~~old text~~ |
| Inline code | `` `variable_name` `` | `variable_name` |
| Link | `[OpenAI](https://openai.com)` | linked text |

Headings use `#`, `##`, and `###`. Bullets use `-`. Numbered lists use `1.`. Quotes use `>`.

## Images kept with the blog

Put an image in the same folder as `index.md`, then reference it with a relative path:

```md
![Short figure caption](./figure-1.png)
```

The portfolio automatically resolves the image during the Vite build. The optional cover image in the metadata works the same way: `cover: ./cover.svg`.

## 1. Motivation and research question

Explain the problem and why it matters. A scientific blog post should stay readable to a broader technical audience while preserving research rigor.

**Research question:** Replace this sentence with the question you are studying.

## 2. Background

Introduce only the concepts necessary to understand the rest of the post. Link to publications, datasets, repositories, or previous posts where appropriate.

## 3. Method / experiment

A compact experiment table can be useful:

| Element | Value |
|---|---|
| System / dataset | TO_BE_ADDED |
| Baseline | TO_BE_ADDED |
| Method | TO_BE_ADDED |
| Metrics | TO_BE_ADDED |
| Repetitions | TO_BE_ADDED |

For mathematical notation, use LaTeX delimiters. Inline math uses `$E = mc^2$`. Display math uses:

$$
J(\theta)=\mathbb{E}\left[\sum_{t=0}^{T} \gamma^t r_t\right]
$$

## 4. Results

Present the evidence and distinguish measured results from interpretation. Use ++underlining++ sparingly for definitions and ==highlighting== for a key result.

## 5. Interpretation and limitations

Explain what the results mean, what they do **not** establish, assumptions, threats to validity, and open questions.

## 6. Reproducibility

```text
Code: TO_BE_ADDED
Data: TO_BE_ADDED
Environment: TO_BE_ADDED
Configuration: TO_BE_ADDED
```

## 7. References

1. TO_BE_ADDED
2. TO_BE_ADDED
