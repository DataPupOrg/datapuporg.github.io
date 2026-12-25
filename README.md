# DataPup website

The home page and blog for [DataPup](https://github.com/DataPupOrg/DataPup), live at [datapuporg.github.io](https://datapuporg.github.io). Built with [Astro](https://astro.build) and [Svelte](https://svelte.dev).

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`.

## Find your way around

| Path | What it holds |
| --- | --- |
| `src/components/` | Sections of the home page. The interactive ones are Svelte. |
| `src/content/blog/` | Blog posts |
| `src/data/` | Links, authors and the scripted demo |
| `src/styles/global.css` | Colors, fonts and base styles |
| `public/` | Images and video |

## Write a post

Add a Markdown file to `src/content/blog/`. Its file name becomes the address.

```markdown
---
title: My post
description: One sentence about it.
pubDate: "2026-12-25"
author: datapup-team
---
```

Authors are listed in `src/data/authors.json`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages.
