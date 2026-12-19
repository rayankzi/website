# Personal Website

## Overview

This is the repository for my personal website. The main technologies I use in this project are Next JS and Tailwind CSS (with shadcn ui components).

**When starting work on a Next.js project, ALWAYS call the `init` tool from
next-devtools-mcp FIRST to set up proper context and establish documentation
requirements. Do this automatically without being asked.**

## Bash Commands

- bun run build: Build the project
- bun dev: Run a development server of the project

## Code Style

- Use ES modules (import/export) syntax, not CommonJS (require)
- Destructure imports when possible (eg. import { foo } from 'bar')

# Workflow

- Do NOT run `bun run build` as a verification measure once you are done with a text, only remind the user to do so

## Website design

- Use a proportional sans font for the site and regular-weight monospace for code examples. Avoid Inter, Geist, and serif fonts.
- Use only Regular and Bold, with at most four text sizes. Keep each theme to two accent colors, three neutral shades, and one `line` color for card borders.
- Group home page entries in cards with a thin `line` border and `rounded-lg` corners. Work and education share one tabbed card, where a thin rail connects the logos. Elsewhere, group content with spacing and alignment.
- Avoid other dividers and borders, pills, complex line art, and animation.
- Keep home page text short: one sentence per role and one per project. Full details belong on the Work and Projects pages.
- Place useful metadata beneath the relevant content. In the tabbed card, dates sit at the right of the role or degree line. Avoid em dashes.
