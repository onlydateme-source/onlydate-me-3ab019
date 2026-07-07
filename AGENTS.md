# AGENTS.md

## Project Overview

Northstar is a product landing page built with TanStack Start and deployed on Netlify. The site presents a clean, opinionated marketing page with a hero section, feature highlights, testimonials, a call-to-action, and a newsletter signup powered by Netlify Forms.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router |
| Styling | Tailwind CSS 4 with global CSS tokens |
| Icons | lucide-react |
| Deployment | Netlify |
| Forms | Netlify Forms |

## Key Directories

```text
public/
  __forms.html        Static Netlify Forms detection skeleton for newsletter signup
  placeholder.png     Starter visual asset used in the hero background
src/
  routes/
    __root.tsx        Root HTML shell and metadata
    index.tsx         Main landing page
    products/         Template product detail route retained from the scaffold
  styles.css          Global Tailwind import, fonts, and base styles
```

## Coding Conventions

- Keep route components in `src/routes/` and use TanStack Router file-based routing.
- Prefer Tailwind utility classes for page-specific layout and `src/styles.css` for global base styles.
- Use lucide-react icons for UI iconography.
- When adding or changing Netlify Forms in React-rendered pages, keep `public/__forms.html` in sync with the actual submitted fields and submit AJAX requests to `/__forms.html`.
- Do not add persistence with local files or in-memory stores. Use Netlify platform primitives for data that must survive deploys or requests.

## Non-Obvious Decisions

The newsletter form uses a static hidden HTML file because Netlify detects forms from built HTML, while the visible form is rendered by TanStack Start. The visible form includes the same `form-name`, field names, and honeypot field as the skeleton.
