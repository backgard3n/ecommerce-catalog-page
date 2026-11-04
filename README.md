# Field & Form — Product Catalog 🛍️

**A fast, accessible, responsive product catalogue built with plain HTML, CSS and JavaScript: live search, category filters, sorting, shareable product links, and an editorial design system, with zero dependencies and no build step.**

**🔗 Live demo: [backgard3n.github.io/ecommerce-catalog-page](https://backgard3n.github.io/ecommerce-catalog-page/)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build%20step-none-C1502E)
![Dependencies](https://img.shields.io/badge/dependencies-0-40513b)

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [How it works](#how-it-works)
- [Design system](#design-system)
- [Accessibility](#accessibility)
- [Project structure](#project-structure)
- [Running locally](#running-locally)
- [Editing the catalogue](#editing-the-catalogue)
- [Deployment](#deployment)
- [Design decisions](#design-decisions)
- [Possible extensions](#possible-extensions)

---

## Overview

Field & Form is the browsing side of an online store for a fictional brand selling apparel, footwear, accessories and homeware. It's deliberately **framework-free**, to show what modern, well-structured vanilla JavaScript can do: the entire app is about 280 lines of JS, loads instantly, and runs from a double-clicked `index.html` with no server.

Scope is browsing only: no cart, checkout or backend. All 12 products and their illustrations were created for this project.

---

## Features

| Feature | Details |
|---|---|
| **Responsive product grid** | Cards with image, name, price and a one-line description; the layout adapts from phone to wide desktop |
| **Category filters** | Filter "pills" are **generated automatically** from the data, so adding a product with a new category creates its pill with no code changes |
| **Live search** | Filters as you type, matching name, category, both descriptions and tags |
| **Sorting** | Name A–Z / Z–A, price low → high / high → low |
| **Combined filtering** | Search, category and sort all apply together, with a live result count |
| **Product detail modal** | Larger image, full description and tags; closes with **Esc**, a backdrop click or the close button |
| **Shareable deep links** | Opening a product sets the URL to `#product-<id>`, so links open straight to that item |
| **Empty state** | A friendly "no results" message with a one-click reset when filters match nothing |
| **Category accent colours** | Each category gets its own accent colour, applied consistently across cards and pills |

---

## How it works

```mermaid
flowchart LR
    D["data/products.js<br/>PRODUCTS array"] --> S["state<br/>{ category, query, sort }"]
    U["User input<br/>pills · search · sort"] --> S
    S --> F["getVisibleProducts()<br/>filter → search → sort"]
    F --> R["render()<br/>DocumentFragment → grid"]
    R --> M["openModal()<br/>+ URL hash"]
    H["URL #product-id"] --> M
```

The app uses a small **state → render** pattern, the same idea React is built on, implemented by hand:

1. **Single source of truth.** One `state` object holds the current `category`, `query` and `sort`.
2. **Events only update state.** Clicking a pill, typing or changing the sort just changes `state` and calls `render()`.
3. **Pure filtering.** `getVisibleProducts()` derives the visible list from `state` without mutating the catalogue: filter by category, search a combined lowercase "haystack" of every text field, then sort a copy.
4. **Efficient rendering.** Cards are built into a `DocumentFragment` and inserted in one DOM operation, avoiding a reflow per card.
5. **Safe output.** Product text is escaped (`escapeHtml`) before being inserted, so data can never inject markup.
6. **URL as state.** The modal syncs with `location.hash`, and on page load `openModalFromHash()` restores a shared product link.

**Why `products.js` rather than `products.json`?** Loading data with a `<script>` tag instead of `fetch()` means the site also works from `file://`. Anyone can open it by double-clicking, with no local server and no CORS errors.

---

## Design system

Every visual decision lives in CSS custom properties at the top of `css/styles.css`, so re-theming the whole site means changing a handful of values:

```css
:root {
  --color-bg: #f7f3ec;          /* warm cream background */
  --color-accent: #c1502e;      /* terracotta: prices, active states, links */
  --cat-apparel: #c1502e;       /* per-category accents */
  --cat-footwear: #40513b;
  --cat-accessories: #2e4057;
  --cat-home-goods: #a8792f;
  --font-display: "Fraunces", Georgia, serif;   /* headings, prices, logo */
  --font-body: "Inter", sans-serif;              /* body copy and UI */
}
```

- **Typography:** *Fraunces* (an expressive serif) for an editorial, magazine-like feel, paired with *Inter* for crisp, readable UI text.
- **Palette:** warm cream and terracotta, with an earthy accent per category.
- **Imagery:** uniform 4:5 portrait illustrations, so the grid reads as one cohesive set.

---

## Accessibility

- Every product card is a real `<button>`, so it is keyboard-focusable and announced correctly by screen readers.
- Filter pills expose their on/off state with `aria-pressed`.
- The result count is an `aria-live` region, so screen-reader users hear "5 products" as they filter.
- The modal closes on **Escape**, and **focus returns to the card that opened it**.
- There are visible focus styles, semantic landmarks (`header`, `main`, `footer`) and alt text on images.

---

## Project structure

```text
ecommerce-catalog-page/
├── index.html          # Markup: header, filters, grid, modal
├── css/
│   └── styles.css      # Design tokens + all styling (~660 lines)
├── js/
│   └── app.js          # State, filtering, search, sort, rendering, modal, deep links
├── data/
│   └── products.js     # The catalogue: one PRODUCTS array
└── images/products/    # 12 original SVG product illustrations
```

---

## Running locally

**Option 1:** double-click `index.html`. That's it.

**Option 2:** serve it locally:

```bash
python -m http.server 8000      # or: npx serve
```

Then visit `http://localhost:8000`.

---

## Editing the catalogue

All product data is in [`data/products.js`](data/products.js):

```js
{
  id: 13,                                   // unique, never reused
  name: "Harbor Wool Sweater",
  price: 89,                                // plain number, no currency symbol
  category: "Apparel",                      // a new value creates a new filter pill
  image: "images/products/harbor-wool-sweater.svg",
  shortDescription: "One line for the card.",
  description: "Longer text for the detail view.",
  tags: ["wool", "knitwear"]                // shown in the modal and searchable
}
```

Save the file and refresh the page. There's nothing to rebuild. Images look best at a **4:5 portrait** ratio (e.g. 1000 × 1250 px) and under about 300 KB.

---

## Deployment

The site is hosted on **GitHub Pages** straight from the `main` branch. Because there's no build step, Pages serves the files exactly as they are in the repo, and every push to `main` is live within a minute or two.

---

## Design decisions

| Decision | Reasoning |
|---|---|
| **No framework** | 12 products don't need React; vanilla JS keeps the page tiny, fast and dependency-free |
| **Data in one file** | A non-developer can update the catalogue without touching any logic |
| **Derived categories** | Filters can never drift out of sync with the products |
| **Hash-based deep links** | Shareable product URLs on static hosting, with no server-side routing |
| **CSS custom properties** | One place to re-brand everything |

---

## Possible extensions

- A cart with `localStorage` persistence
- Price-range and multi-category filters
- Data loaded from a headless CMS or a JSON API
- Lazy-loaded responsive images (`srcset`)
- Automated accessibility checks (axe) in CI

---

**Author:** [Jack Jardine](https://www.linkedin.com/in/jackjardine/), Software Engineering student at the University of Glasgow
