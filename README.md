# Field & Form — Product Catalog

A modern, static product catalog. Browsing only — no cart, no checkout, no
payment processing, no backend. It's plain HTML, CSS, and JavaScript, so it
can be hosted for free on GitHub Pages and edited by hand for as long as you
want it.

![No build step](https://img.shields.io/badge/build%20step-none-C1502E)

## What's included

- A responsive grid of product cards (image, name, price, short description)
- Category filter pills, live search, and sort by name or price
- A product detail modal with a larger image, full description, and tags
- 12 placeholder products with hand-drawn placeholder illustrations, so you
  can see the layout before swapping in your own catalog
- All product data lives in **one file**: [`data/products.js`](data/products.js)

There is no build step, no package manager, and no framework. Open
`index.html` in a browser and it works.

## Project structure

```
.
├── index.html              Page markup (header, filters, grid, modal)
├── css/
│   └── styles.css          All styling (colors, type, layout — edit here to re-theme)
├── js/
│   └── app.js               Rendering, filtering, search, sort, modal logic
├── data/
│   └── products.js          ⭐ Your product data — the file you'll edit most
├── images/
│   └── products/            Product images (placeholder SVGs to start)
└── README.md
```

## Viewing it locally

Because product data is loaded from a plain `<script>` tag (not `fetch`),
you can just **double-click `index.html`** and it will open and work
correctly in your browser — no local server required.

If you'd rather run a local server (optional), any of these work from the
project folder:

```bash
# Python
python -m http.server 8000

# Node (no install needed)
npx serve
```

Then visit `http://localhost:8000` (or whatever port it prints).

---

## Editing your catalog

### Adding, editing, or removing a product

Open [`data/products.js`](data/products.js). It defines one array called
`PRODUCTS`. Each product is an object with these fields:

| Field               | Type              | Notes                                                                 |
|---------------------|-------------------|------------------------------------------------------------------------|
| `id`                | number            | Must be unique. Never reuse an id, even if you delete a product.       |
| `name`              | string            | Shown on the card and in the detail view.                              |
| `price`             | number            | No currency symbol or commas — e.g. `42.5`, not `"$42.50"`.            |
| `category`          | string            | Powers the filter pills. New categories show up automatically.         |
| `image`             | string            | Path to the image, relative to `index.html` (e.g. `images/products/my-item.jpg`). |
| `shortDescription`  | string            | One short sentence, shown on the product card.                         |
| `description`       | string            | Longer text, shown in the product detail modal.                        |
| `tags`              | array of strings  | Shown as labels in the detail view; also matched by search.            |

**To add a product**, copy an existing entry, paste it before the closing
`];`, give it a new unique `id`, and fill in your own values:

```js
{
  id: 13,
  name: "Your Product Name",
  price: 49,
  category: "Accessories",
  image: "images/products/your-product.jpg",
  shortDescription: "A short, one-line summary for the card.",
  description: "A longer description shown when someone opens the product's detail view.",
  tags: ["material", "style", "made-in-usa"]
}
```

Don't forget a comma after the previous entry's closing `}`.

**To edit a product**, change the values on its object directly.

**To remove a product**, delete its whole `{ ... }` object (and the trailing
comma of the entry before it, if it's now the last one).

**To add a new category**, just type a new value into a product's `category`
field — a filter pill for it appears automatically, no other changes needed.

Save the file and refresh the page — no build step, no restart.

### Adding your own images

1. Save your images (JPG, PNG, WebP, or SVG all work) into
   `images/products/`.
2. Point a product's `image` field at the path, e.g.
   `"images/products/harbor-wool-sweater.jpg"`.

Tips for best results:

- **Aspect ratio**: cards and the modal are tuned for a **4:5 portrait**
  crop (e.g. 1000×1250px). Other ratios will still work but get
  center-cropped (`object-fit: cover`) inside the frame.
- **File size**: aim under ~300KB per image so the grid stays fast. Export
  as JPG (~80% quality) or WebP for photos.
- **Consistency**: similar lighting/background across product photos will
  make the grid feel cohesive — the placeholder SVGs are deliberately
  uniform for this reason.

You can delete the placeholder `.svg` files in `images/products/` once
you've swapped every product over to your own images.

---

## Customizing the design

Everything visual is controlled from the top of [`css/styles.css`](css/styles.css)
via CSS custom properties:

```css
:root {
  --color-bg: #f7f3ec;       /* page background */
  --color-accent: #c1502e;   /* price, active states, links */
  --cat-apparel: #c1502e;    /* per-category accent colors */
  --cat-footwear: #40513b;
  --cat-accessories: #2e4057;
  --cat-home-goods: #a8792f;
  --font-display: "Fraunces", Georgia, serif;  /* headings, price, logo */
  --font-body: "Inter", sans-serif;             /* body copy, UI */
}
```

Change a value and every element using it updates. To rename the site,
update the `<title>`, the `.logo__text` markup, and the footer text in
`index.html`.

---

## Putting this on GitHub

### 1. Create a GitHub repo and push this code

If you don't already have one, [create a new repository on GitHub](https://github.com/new)
(leave it **empty** — no README, .gitignore, or license, since this project
already has them). Then, from this project folder:

```bash
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git branch -M main
git push -u origin main
```

*(This project has already been initialized with `git init` and an initial
commit — you just need to add your remote and push.)*

### 2. Enable GitHub Pages

1. On GitHub, go to your repository's **Settings** tab.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait a minute or two — GitHub will show a banner with your live URL once it's published.

No GitHub Actions workflow is needed for this project — it's plain
HTML/CSS/JS with no build step, so the "deploy from a branch" option serves
the files as-is.

### 3. Your live URL

GitHub Pages will publish your site at:

```
https://<your-username>.github.io/<your-repo-name>/
```

For example, if your GitHub username is `jane` and the repo is named
`field-and-form`, the site will be live at
`https://jane.github.io/field-and-form/`.

### 4. Making future edits

Every time you want to change your catalog:

1. Edit `data/products.js` (or images, or CSS) locally.
2. Preview by opening `index.html` in your browser.
3. Commit and push:

   ```bash
   git add .
   git commit -m "Update catalog"
   git push
   ```

4. GitHub Pages automatically rebuilds and republishes — changes usually go
   live within a minute or two at your same URL. No extra steps required.

---

## Accessibility & browser support

- Filter pills, search, and sort are all keyboard- and screen-reader-friendly
  (`aria-pressed`, `aria-live` result counts, focus is returned to the
  triggering card when the modal closes).
- The modal traps focus visually and closes on **Escape**, backdrop click,
  or the close button. Opening a product updates the URL (`#product-<id>`)
  so a link to a specific product can be shared and will open directly to
  that item.
- Works in all modern evergreen browsers (Chrome, Firefox, Safari, Edge).

## License

The code in this repository is yours to use and modify freely. The
placeholder illustrations in `images/products/` are original vector art
created for this template — replace them with your own product photography
whenever you're ready.
