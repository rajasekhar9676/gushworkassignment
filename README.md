# CampusOne — School ERP Landing Page

Responsive single-page site for a school / college ERP product: hero with gallery, technical specs, features, demo request form, image carousels, testimonials, and footer with newsletter.

**Stack:** HTML5, CSS3, JavaScript (no React, Vue, or UI frameworks).

**Design reference:** [Gushwork Assignment — Figma](https://www.figma.com/design/DOv07H7C2tA5UrVLhmfwfW/Gushwork-Assignment?node-id=490-8785&t=Z0PPuWCdxPbNLcSw-1)

---

## Run locally

1. Keep `index.html`, `styles.css`, and `script.js` in the same folder.
2. Open `index.html` in a browser (Chrome, Edge, Firefox, or Safari).

---

## Project structure

```
├── index.html    # Page markup
├── styles.css    # Layout, components, responsive styles
├── script.js     # Interactivity
└── README.md
```

---

## Features

- **Layout:** Flexbox and Grid; breakpoints for desktop, tablet, and mobile.
- **Navigation:** Center links, Log in / Get Started; hamburger menu on smaller screens.
- **Sticky header:** Extra compact bar above the nav after scrolling past the hero; hides when scrolling up; CSS transitions.
- **Hero:** Image gallery with thumbnails; hover zoom preview on desktop (fine pointer).
- **Sections:** Technical specifications table, feature cards, demo request form, horizontal image strip, product carousel with dots/arrows/swipe, testimonials.
- **Footer:** Newsletter row, link columns, social links, copyright.
- **Accessibility:** Skip link, focus styles, ARIA where useful, `aria-live` on form feedback.
- **Fonts:** [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts.
- **Images:** Remote URLs (Unsplash); replace with local or Figma exports if you need offline or exact assets.

---

## Browser notes

Uses common modern CSS (e.g. `backdrop-filter`, CSS Grid). For best results use a current browser version.
