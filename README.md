# Northstar Landing Page

Northstar is a clean, professional product landing page for a product command center. It includes an editorial hero section, asymmetric feature highlights, customer testimonials, a focused call-to-action, and a footer newsletter signup form.

## Technology

- TanStack Start with React 19
- TanStack Router file-based routes
- Tailwind CSS 4
- lucide-react icons
- Netlify Forms for newsletter submissions

## Local Development

Install dependencies, then run the development server:

```bash
npm install
npm run dev
```

The Netlify deployment uses the build configuration in `netlify.toml`.

## Forms

The newsletter form is registered with Netlify Forms through `public/__forms.html`. Keep that file synchronized with the visible React form in `src/routes/index.tsx` whenever form fields change.
