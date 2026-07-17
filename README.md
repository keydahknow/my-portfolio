# Personal Portfolio

A modern, responsive personal portfolio website built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Modern design** — Professional dark theme with blue accents, smooth animations, and clean typography
- **Fully responsive** — Looks great on desktop, tablet, and mobile
- **Single-page layout** — Hero, About Me, Projects grid, and Contact sections
- **Easy to customize** — All content lives in one data file
- **SEO-ready** — Metadata and Open Graph tags configured out of the box

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customization

Edit `src/data/portfolio.ts` to update:

- Your name, title, and tagline
- Email and social links
- About section text and highlights
- Technologies (shown in About section)
- Project listings

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & theme
│   ├── layout.tsx       # Root layout & metadata
│   └── page.tsx         # Main page
├── components/
│   ├── Header.tsx       # Navigation bar
│   ├── Hero.tsx         # Landing section
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Project showcase
│   ├── Contact.tsx      # Contact section
│   ├── Footer.tsx       # Site footer
│   └── SectionHeading.tsx
└── data/
    └── portfolio.ts     # All site content
```

## Deploy

The easiest way to deploy is with [Vercel](https://vercel.com):

```bash
npx vercel
```

## Tech Stack

- [Next.js 15](https://nextjs.org/) — React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS 4](https://tailwindcss.com/) — Utility-first styling
- [Geist Font](https://vercel.com/font) — Modern typeface
