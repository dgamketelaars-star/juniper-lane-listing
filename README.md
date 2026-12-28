# 18 Juniper Lane · property listing

A single-property listing page for a family home for sale: photos, key facts, features, location and a viewing request form. It's a portfolio project; the estate agency and the listing are fictional.

**Live demo:** https://dgamketelaars-star.github.io/juniper-lane-listing/

## What's in it

- **Key facts at a glance.** Price, size, bedrooms, bathrooms, garage and lot size in one scannable row.
- **Photo gallery.** An editorial grid with a full-screen lightbox. It works with the keyboard (arrow keys, Esc), and focus returns to the photo you opened.
- **Viewing request form.** Labelled fields, an optional preferred time, inline validation with clear messages, focus moved to the first problem, and a confirmation you can reset.
- **Accessible.** Skip link, semantic landmarks, one `h1`, AA colour contrast, visible focus, 44 px touch targets, descriptive alt text and support for `prefers-reduced-motion`.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/juniper-lane-listing/
npm run build    # production build in dist/
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.

## Note

The form does not send messages, and the phone number is a fictional 555 number.
