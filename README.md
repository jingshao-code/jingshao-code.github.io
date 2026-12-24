# jingshao-code.github.io

Source of <https://jingshao-code.github.io/>. Plain Jekyll, built by GitHub Pages on every push to `main`.

## Where to edit

| To change | Edit |
| --- | --- |
| Bio and photo caption | `index.html` |
| News | `_data/news.yml` |
| Publications | `_data/publications.yml` (thumbnails go in `assets/img/pubs/`) |
| Experience | `_data/experience.yml` (logos go in `assets/img/logos/`) |
| Daily Paper | `_data/daily_papers.yml` (the menu item appears once the list has an entry) |
| Teaching | `_data/teaching.yml` |
| Services | `_data/service.yml` |
| Profile photo | `assets/img/avatar.jpg` |
| Visitor map in the footer | `visitor_map_id` in `_config.yml` |
| Colors, fonts, page width | `assets/css/style.css` (`--page-width` at the top) |

## Writing a blog post

Add a Markdown file to `_posts/` named `YYYY-MM-DD-short-title.md`:

```markdown
---
layout: post
title: "Notes on <paper title>"
category: Paper Notes
date: 2026-12-13
---

One or two sentences that show up as the summary on the blog page.

<!--more-->

The rest of the post. Images go in `assets/img/blog/`.
```

For a long note on a paper, add `paper:` (with `title`, `url`, and optionally `authors`, `venue`, `code`, `project`) to the front matter: the post then ends with a box linking to the original paper, and its back link goes to Daily Paper. Add `math: true` to use formulas (`$$ ... $$`). Put the post's address in the `note:` field of that paper's entry in `_data/daily_papers.yml`. The title in the Daily Paper list then opens the note instead of the paper.

`category` is one of the names in `_data/blog_categories.yml` (Paper Notes, Research, Engineering, Life); it drives the filter on the blog page.

Push to `main` and the post appears at `/blog/` about a minute later.
