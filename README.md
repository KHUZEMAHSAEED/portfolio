# Khuzemah Saeed — Portfolio

A Next.js (App Router) portfolio: a homepage, a searchable project index and
ten case-study pages.

The palette comes from the portrait: its cool grey wall is the page colour and
the oxblood knit is the accent. The signature element is the "What I've wired
together" panel, which connects real platforms to the case studies behind them.

No UI framework or CSS library is used, just plain CSS with design tokens.

## Run it locally

You'll need [Node.js](https://nodejs.org) 18.18+ installed.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel

**Option A — from the Vercel dashboard (no CLI):**
1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com/new, import that repository.
3. Leave all settings as default (Vercel auto-detects Next.js) and click Deploy.

**Option B — from your terminal:**
```bash
npm install -g vercel
vercel
```
Follow the prompts; Vercel will give you a live URL when it finishes.

## Editing content

All copy lives in `data/portfolioData.js`:

- `PROFILE` — name, headline, contact details, availability and the recruiter
  "hiring snapshot". Optional fields (`noticePeriod`, `employmentType`,
  `relocation`, `languages`, `photo`, `certifications`, `testimonials`) stay
  hidden on the site until you fill them in.
- `IMPACT`, `DOMAINS`, `FAQ` — headline numbers (shown beside the matching job),
  industries and recruiter Q&A.
- `SERVICES`, `PROCESS`, `SYSTEMS` — services, working process and the connected
  systems panel (`SYSTEMS` points at `NODES` and at case studies).
- `PROJECT_CARDS` / `HOMEPAGE_PROJECTS` — short card copy and which case
  studies appear on the homepage (and in what order).
- `FEATURED_PROJECTS`, `EXPERIENCE`, `SKILLS`, `CORE_SKILLS` — full case
  studies, work history and the skills matrix.

## Styling

- `app/globals.css` — design tokens, base styles, buttons, forms, header, footer
- `app/styles/home.css`, `projects.css`, `overlays.css` — everything else

Light and dark themes follow `prefers-color-scheme`. Breakpoints are 760px and
960px. Sections are server components; only interactive parts ship JavaScript,
and dialogs load the first time they are opened (`components/Shell.jsx`).
