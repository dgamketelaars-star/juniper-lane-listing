# 18 Juniper Lane · property listing

A single-property listing page for a family home for sale: photos, key facts, features, location and a viewing request.

> **Demo website.** The estate agency and the listing are fictional, and the phone number is a 555 number. Built as a UX and front-end portfolio project; nothing you enter is sent or stored.

**[▶ View the live demo](https://dgamketelaars-star.github.io/juniper-lane-listing/)**

<p align="center"><img src="docs/preview.jpg" alt="The property listing on desktop and phone, showing a modern house at dusk with price and key facts" width="860"></p>

## The brief

A premium home deserves more than a portal listing. The page had to present the house in a high-end way, give buyers the facts they compare on straight away, and make booking a viewing the obvious next step.

## UX decisions

- **Facts before the story.** Price, size, bedrooms, bathrooms, garage and lot size sit in one scannable strip directly under the hero, because that's what buyers check first.
- **Two clear calls to action.** Book a viewing or see all photos, right in the hero.
- **Location answered on the page.** A map with nearby schools, shops and transport, so buyers don't need to leave the page to judge the area.
- **A viewing request, not a contact form.** The form asks for a preferred time of day, which is what the agent needs to call back.

## What's in it

- **Key facts strip:** six facts in one row, as a definition list for screen readers.
- **Photo gallery:** six photos with a full-screen lightbox (arrow keys, Esc); focus returns to the photo you opened.
- **Features and location:** checklist of features, OpenStreetMap map and a nearby list.
- **Viewing request form:** inline validation and a confirmation you can reset.

## Quality

- **Accessible:** skip link, semantic landmarks, one `h1` per page, visible keyboard focus, AA colour contrast, 44 px touch targets, labelled form fields and support for `prefers-reduced-motion`.
- **Tested:** 12 end-to-end checks in [`e2e/`](e2e/) run the production build in a real browser with Playwright, on desktop and phone widths. They cover the photo lightbox, the viewing request form, the phone menu and reduced motion, along with keyboard focus, touch target size, horizontal overflow and console errors.
- **Responsive:** designed mobile-first and checked from 390 px phones to 1440 px desktops.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/juniper-lane-listing/
npm run build    # production build in dist/
```

To run the end-to-end tests:

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e                  # starts a preview server and runs the checks
npm run test:e2e -- <url>         # or test a deployed copy, e.g. the live demo
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.
