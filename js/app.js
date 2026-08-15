/**
 * Field & Form — catalog behavior.
 * Reads the PRODUCTS array from data/products.js (loaded before this file)
 * and renders the grid, filters, search, sort, and the product detail modal.
 * No build step, no dependencies.
 */

(function () {
  "use strict";

  const state = {
    category: "all",
    query: "",
    sort: "name-asc"
  };

  // PRODUCTS is declared with `const` in data/products.js. Top-level `const`
  // in a classic <script> does not attach to `window`, but it IS shared
  // across all classic scripts in the page's global lexical scope, so it's
  // safe to reference by name here as long as products.js loads first.
  const catalog = typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS) ? PRODUCTS : [];

  // Maps a category name to a CSS custom-property color, cycling through a
  // fixed palette so new categories added to products.js get a color too.
  const CATEGORY_COLOR_VARS = ["--cat-apparel", "--cat-footwear", "--cat-accessories", "--cat-home-goods"];
  const categoryColorMap = new Map();

  function colorForCategory(category) {
    if (!categoryColorMap.has(category)) {
      const index = categoryColorMap.size % CATEGORY_COLOR_VARS.length;
      categoryColorMap.set(category, `var(${CATEGORY_COLOR_VARS[index]}, var(--cat-default))`);
    }
    return categoryColorMap.get(category);
  }

  function slugify(value) {
    return String(value)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(price);
  }

  // ------------------------------ DOM refs ------------------------------

  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");
  const emptyStateReset = document.getElementById("empty-state-reset");
  const resultsCount = document.getElementById("results-count");
  const categoryPillsEl = document.getElementById("category-pills");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");

  const modalBackdrop = document.getElementById("modal-backdrop");
  const modal = document.getElementById("product-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalPrice = document.getElementById("modal-price");
  const modalDescription = document.getElementById("modal-description");
  const modalTags = document.getElementById("modal-tags");

  let lastFocusedElement = null;

  // ------------------------------ Category pills ------------------------------

  function buildCategoryPills() {
    const categories = Array.from(new Set(catalog.map((p) => p.category))).sort();
    const all = [{ label: "All", value: "all" }].concat(
      categories.map((c) => ({ label: c, value: c }))
    );

    categoryPillsEl.innerHTML = "";
    all.forEach(({ label, value }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pill";
      button.textContent = label;
      button.dataset.value = value;
      button.setAttribute("aria-pressed", String(state.category === value));
      button.addEventListener("click", () => {
        state.category = value;
        syncPillState();
        render();
      });
      categoryPillsEl.appendChild(button);
    });
  }

  function syncPillState() {
    Array.from(categoryPillsEl.children).forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.value === state.category));
    });
  }

  // ------------------------------ Filtering / sorting ------------------------------

  function getVisibleProducts() {
    const query = state.query.trim().toLowerCase();

    let results = catalog.filter((product) => {
      const matchesCategory = state.category === "all" || product.category === state.category;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        product.name,
        product.category,
        product.shortDescription,
        product.description,
        ...(product.tags || [])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    results = results.slice().sort((a, b) => {
      switch (state.sort) {
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return results;
  }

  // ------------------------------ Rendering ------------------------------

  function render() {
    const products = getVisibleProducts();

    grid.innerHTML = "";

    if (products.length === 0) {
      emptyState.hidden = false;
      resultsCount.textContent = "0 products";
      return;
    }

    emptyState.hidden = true;
    resultsCount.textContent = `${products.length} product${products.length === 1 ? "" : "s"}`;

    const fragment = document.createDocumentFragment();
    products.forEach((product) => fragment.appendChild(buildCard(product)));
    grid.appendChild(fragment);
  }

  function buildCard(product) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "product-card";
    card.setAttribute("aria-haspopup", "dialog");

    const catColor = colorForCategory(product.category);

    card.innerHTML = `
      <span class="product-card__frame" style="--cat-color:${catColor}">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
        <span class="product-card__category" style="--cat-color:${catColor}">${escapeHtml(product.category)}</span>
      </span>
      <span class="product-card__info">
        <span class="product-card__name">${escapeHtml(product.name)}</span>
        <span class="product-card__price">${formatPrice(product.price)}</span>
      </span>
      <span class="product-card__desc">${escapeHtml(product.shortDescription || "")}</span>
    `;

    card.addEventListener("click", () => openModal(product));
    return card;
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : String(value);
    return div.innerHTML;
  }

  // ------------------------------ Modal ------------------------------

  function openModal(product) {
    lastFocusedElement = document.activeElement;

    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalCategory.textContent = product.category;
    modalCategory.style.setProperty("--cat-color", colorForCategory(product.category));
    modalTitle.textContent = product.name;
    modalPrice.textContent = formatPrice(product.price);
    modalDescription.textContent = product.description || product.shortDescription || "";

    modalTags.innerHTML = "";
    (product.tags || []).forEach((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modal.focus();

    history.replaceState(null, "", `#product-${product.id}`);
  }

  function closeModal() {
    if (modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    history.replaceState(null, "", window.location.pathname + window.location.search);

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function openModalFromHash() {
    const match = window.location.hash.match(/^#product-(\d+)$/);
    if (!match) return;
    const id = Number(match[1]);
    const product = catalog.find((p) => p.id === id);
    if (product) openModal(product);
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalBackdrop.hidden) closeModal();
  });

  // ------------------------------ Controls ------------------------------

  let searchDebounce;
  searchInput.addEventListener("input", (event) => {
    clearTimeout(searchDebounce);
    const value = event.target.value;
    searchDebounce = setTimeout(() => {
      state.query = value;
      render();
    }, 120);
  });

  sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });

  emptyStateReset.addEventListener("click", () => {
    state.category = "all";
    state.query = "";
    searchInput.value = "";
    sortSelect.value = "name-asc";
    state.sort = "name-asc";
    syncPillState();
    render();
  });

  // ------------------------------ Init ------------------------------

  buildCategoryPills();
  render();
  openModalFromHash();
})();
