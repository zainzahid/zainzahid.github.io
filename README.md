# Zain Zahid's Portfolio Website

[![Deploy site to Pages](https://github.com/zainzahid/zainzahid.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/zainzahid/zainzahid.github.io/actions/workflows/deploy.yml)

Personal portfolio website built with [Eleventy](https://www.11ty.dev/) and [Bun](https://bun.sh/).

🌐 **Live Site:** [https://zainzahid.github.io](https://zainzahid.github.io)

## About

This is the personal portfolio website of Zain Zahid, a Full Stack AI Engineer with over 7 years of experience in diverse work environments. The site showcases experience, skills, projects, education, awards, and certifications.

## Tech Stack

- **Static Site Generator:** Eleventy 3 (Nunjucks templates)
- **Runtime / Package Manager:** Bun
- **Deployment:** GitHub Pages with GitHub Actions
- **Styling:** Custom CSS with Bootstrap 5.1.3 integration
- **Icons:** Bootstrap Icons
- **Fonts:** Space Grotesk

## Development

### Prerequisites

- [Bun](https://bun.sh/) (version pinned in `package.json` → `packageManager`)

### Commands

```bash
bun install        # Install dependencies
bun run dev        # Dev server with live reload at http://localhost:1313
bun run build      # Production build into _site/
bun run clean      # Remove _site/
bunx serve _site -l 8092     # preview the build
```

## Project Structure

```
├── src/
│   ├── content/          # Section content (Markdown + YAML front matter)
│   │   ├── about.md
│   │   ├── experience.md
│   │   ├── skills.md
│   │   ├── projects.md
│   │   ├── education.md
│   │   ├── awards.md
│   │   └── certifications.md
│   ├── _data/
│   │   ├── site.js           # Site title, URL, author, nav menu
│   │   ├── sections.js       # Loads src/content/*.md as `sections.<name>`
│   │   └── skill_icons.yaml  # Icons for skills
│   ├── _includes/
│   │   ├── layouts/base.njk  # HTML shell (<head>, vendor CSS/JS)
│   │   └── partials/         # One partial per section + styles/scripts
│   ├── assets/           # Images, fonts, favicon (copied as-is)
│   └── index.njk         # The single page
├── eleventy.config.js
└── .github/workflows/deploy.yml
```

## Content Management

All content lives in `src/content/`, one file per section. Edit the YAML front matter
(between the `---` lines) and the change shows up on the page, e.g.
`src/content/experience.md` → `sections.experience.jobs`.

Tip: if the build fails with a YAML error, the message points at the exact file and line.
A common cause is text left outside a quoted string.

## Deployment

Pushing to `master` builds with Bun + Eleventy and deploys to GitHub Pages via
`.github/workflows/deploy.yml`. The workflow can also be run manually from the Actions tab.
