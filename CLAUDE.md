# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

The goal of this project is to create a simple, clean, easy to navigate, aesthetic blog site. Emphasis on minimalism.

## Project Overview

This is an Astro-based blog/personal website with the following key features:
- Static site generation with Astro 5.x
- Blog content management using Astro's content collections
- Mathematical notation support via KaTeX (remark-math + rehype-katex)
- Search functionality powered by Pagefind
- Styling with PicoCSS framework

## Development Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server at localhost:4321 |
| `npm run build` | Build production site to ./dist/ and generate search index |
| `npm run preview` | Preview production build locally |
| `npm run run` | Build and preview in one command |
| `make run` | Alternative build and preview via Makefile |
| `make watch` | Auto-rebuild on file changes using entr |

The build process includes a post-build step that generates the Pagefind search index.

## Architecture

### Content Structure
- Blog posts are managed through Astro's content collections in `src/content/blog/`
- Content schema defined in `src/content/config.ts` requires: title, date, description
- Posts support nested folder organization (e.g., `go/mit-distributed-computing/`)
- Markdown files are rendered with math support via KaTeX

### Layout System
- `BaseLayout.astro`: Main layout with navigation, footer, and PicoCSS integration
- `BlogPostLayout.astro`: Specialized layout for blog posts with metadata display
- `MarkdownPost.astro`: Layout for rendering markdown content

### Key Components
- `Navigation.astro`: Site navigation component
- `Footer.astro`: Site footer
- `MyMedias.astro`: Media/social links component

### Styling
- Primary CSS framework: PicoCSS (loaded via CDN)
- Global styles in `src/styles/global.css`
- Search styling in `src/styles/pagefind.css`
- KaTeX styles loaded for mathematical notation

### Dynamic Routes
- Blog posts use dynamic routing via `src/pages/blog/[...slug].astro`
- Static paths generated from content collection at build time
- Search page at `/search` integrates with Pagefind UI

## Important Notes

- The project uses ES modules (`"type": "module"` in package.json)
- Mathematical content requires both remark-math and rehype-katex plugins
- Search functionality depends on the postbuild Pagefind step
- Content collection schema is strictly typed with Zod validation
