# ml-blog-portfolio

A personal blog + portfolio for machine learning, data science, and engineering
writing. Built with Astro, MDX, Tailwind v4, Shiki, and KaTeX.

## Stack

- **Astro** — static-first, zero JS by default
- **MDX** — Markdown posts with embeddable components (`<Callout>`, charts, demos)
- **Content Collections** — typed, schema-validated frontmatter
- **Tailwind CSS v4** — design tokens in `src/styles/global.css`
- **Shiki** — build-time syntax highlighting (dual light/dark themes)
- **KaTeX** — LaTeX math via `$...$` and `$$...$$`

## Commands

```bash
npm run dev      # local dev server at http://localhost:4321
npm run build    # production build (+ Pagefind search index) to ./dist
npm run preview  # preview the production build (search works here)
npm run write    # draft a new post with Claude (the draft studio)
```

## Draft studio — write posts with Claude

`npm run write` drafts a post using **your logged-in Claude account** (via the
Claude Code CLI — no API key, no separate billing). It reads an existing post
for voice, drafts the body, and writes a new `.mdx` file with `draft: true` so
nothing publishes until you review it.

```bash
npm run write                      # interactive prompts
npm run write -- --model opus      # pick a model (default: sonnet)
npm run write -- --dry-run         # scaffold a file without calling Claude
# non-interactive (all fields as flags):
npm run write -- --title "Multi-head attention" \
  --description "Extending attention to many heads" \
  --category tutorial --tags "nlp, python" --outline "start from single-head..."
```

If you see an auth error, run `claude` once in the same terminal to sign in,
then retry. After drafting, open the file, edit, and set `draft: false` to
publish.

## Writing studio (MCP server)

`studio/blog-mcp.mjs` is an MCP server that lets you draft, edit, and publish
posts by talking to Claude (Desktop or Code) — Claude writes, and calls the
server's tools to save the files. Runs on your Claude subscription, no API key.
A project `.mcp.json` is committed so Claude Code picks it up automatically.
See [studio/README.md](studio/README.md) for tools and setup.

## Search (Pagefind)

Full-text search is built into `npm run build` — Pagefind indexes the built
site into `dist/pagefind/`. Open search from the header (magnifying glass) or
press `/`. It works in `npm run preview` and in production, **not** in
`astro dev` (there's no built index during dev).

## Writing a post

Add a `.md` or `.mdx` file to `src/content/posts/`:

```yaml
---
title: "Your title"
description: "One-line summary shown in lists and meta tags"
pubDate: 2026-06-12
category: tutorial        # tutorial | deep-dive | guide | note
tags: [nlp, python]
featured: false           # surface on the home page
draft: false              # hide from the site while true
---
```

Reading time is computed automatically.

## Writing a note

Notes are short thoughts. Add a `.md` file to `src/content/notes/` with `title`
and `pubDate`. Add `linkedin: "https://..."` to link to the matching LinkedIn post.

## Adding a project

Copy `src/content/projects/project-template.md`, fill it in and set `draft: false`.

- `personal: true` puts it on the Projects page. Leave it out for the Work page.
- `diagram` picks an animated diagram from `src/components/ProjectDiagram.astro`.
  Each has four parts, so write four short `steps`.
- `repo` shows a "Code on GitHub" link. Use a public repository.
- `order` sets the position in the list; lower comes first.

## Structure

```
src/
├─ pages/          routes (home, work, projects, writing, notes, tags, about, 404, rss)
├─ layouts/        BaseLayout, PostLayout, ProjectLayout
├─ components/     Nav, Footer, SkillMap (home page diagram), WorkItem, ProjectDiagram, ...
├─ content/        posts/, notes/ and projects/ (your Markdown/MDX)
├─ data/           medium.ts: the Medium articles listed under Writing
├─ styles/         global.css: colours, fonts and shared styles
├─ consts.ts       site name, menu, social links
└─ content.config.ts   the fields each kind of content can have
```

## Deploying to Cloudflare Pages

The site is a static build, deployed via GitHub → Cloudflare Pages (every push
redeploys). One-time setup:

1. Go to **Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select the `ml-blog-portfolio` repo.
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** pinned to 22 via `.nvmrc` (no action needed)
4. **Save and Deploy.** You get `https://ml-blog-portfolio.pages.dev`.

After that, `git push` auto-deploys. Build config lives in the repo:
`.nvmrc` (Node 22), `engines` in `package.json`, `robots.txt` + `og.png` in
`public/`, and `site` in `astro.config.mjs`.

### Custom domain
Add it under the Pages project → **Custom domains**, then set `site` in
`astro.config.mjs` to the domain and push (so sitemap/RSS/canonical URLs match).

### Notes
- The build runs Pagefind (`astro build && pagefind --site dist`); `pagefind` is
  a devDependency, installed automatically by the host.
- The `studio/` folder is a **local tool** — it is never built or served by the
  site (Astro only builds `src/pages/`). Do not deploy it.
