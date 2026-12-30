# Anas Gamal — Portfolio

[![Deploy](https://github.com/ANAS-2004-Cu/Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/ANAS-2004-Cu/Portfolio/actions/workflows/deploy.yml)

**Live:** https://anas-2004-cu.github.io/Portfolio/

![The first screen of the site](docs/preview.jpg)

My personal site: a space-themed, bilingual (English / Arabic) portfolio written in TypeScript, where a crew of named cursors builds the page in front of the visitor.

## Features

- Light and dark themes, English and Arabic with full right-to-left layout
- [Cursor Crew](https://github.com/agadin/cursor-crew) opening animation on the first visit
- Moving starfield, a tilted wall of screenshots, spring animations
- Project stories in a bottom sheet on phones and a panel on desktop
- An offline-first demo showing optimistic UI
- Respects "reduce motion"

## Run it

Needs Node.js 22 or newer.

```sh
npm ci
```

```sh
npm run dev
```

## Edit the content

Everything written on the site is in [`src/data.ts`](src/data.ts), and images are in [`public/img/`](public/img).

**[دليل التعديل بالعربي: إضافة وتعديل ومسح المشاريع والبيانات والصور](docs/GUIDE.ar.md)**

```sh
npm run check
```

finds mistakes such as a missing image or a missing Arabic sentence. The build runs it too, so a broken edit is not deployed.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages ([`deploy.yml`](.github/workflows/deploy.yml)).
One-time setting: repository **Settings → Pages → Source: GitHub Actions**.

## Structure

| Path | What is in it |
| --- | --- |
| `src/data.ts` | All content |
| `src/types.ts` | The shape of that content |
| `src/components/` | One file per part of the page |
| `src/styles.css` | Colors, layout, animations |
| `public/img/` | Photo and screenshots |
| `public/fonts/` | Bricolage Grotesque and Readex Pro (OFL) |
| `scripts/check.js` | Content checker |
