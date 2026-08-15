/**
 * PRODUCT DATA
 * ============
 * This is the ONLY file you need to edit to change what's in your catalog.
 * It's plain JavaScript holding one array of objects, so the syntax is the
 * same as JSON — just remember to keep commas between entries and quotes
 * around text values.
 *
 * Each product object supports these fields:
 *
 *   id                 Number. Must be unique. Never reuse an id.
 *   name               String. Product name shown on the card and detail view.
 *   price               Number. No currency symbol or commas (e.g. 42.5, not "$42.50").
 *   category           String. Used for the filter pills. Any value works —
 *                       new categories appear automatically in the filter bar.
 *   image              String. Path to the product image, relative to index.html
 *                       (e.g. "images/products/my-item.jpg").
 *   shortDescription   String. One short sentence shown on the product card.
 *   description        String. Longer text shown in the product detail view.
 *   tags               Array of strings. Shown as small labels in the detail view
 *                       and also matched when someone searches.
 *
 * See README.md for full instructions on adding, editing, and removing
 * products, plus guidance on preparing your own images.
 */

const PRODUCTS = [
  {
    id: 1,
    name: "Harbor Wool Sweater",
    price: 128,
    category: "Apparel",
    image: "images/products/harbor-wool-sweater.svg",
    shortDescription: "A heavyweight crew-neck knit in undyed wool.",
    description: "Cut from a heavyweight, undyed wool blend and finished with a ribbed collar and cuffs, the Harbor Sweater is built for cold mornings and long walks. The relaxed fit layers easily over a shirt without feeling bulky.",
    tags: ["wool", "knitwear", "unisex", "made to order"]
  },
  {
    id: 2,
    name: "Cinder Linen Shirt",
    price: 86,
    category: "Apparel",
    image: "images/products/cinder-linen-shirt.svg",
    shortDescription: "A breathable button-down in stonewashed linen.",
    description: "Stonewashed for softness from the first wear, the Cinder Shirt is cut from 100% European linen with a relaxed, boxy silhouette. A single chest pocket and horn buttons keep the details quiet and considered.",
    tags: ["linen", "breathable", "everyday"]
  },
  {
    id: 3,
    name: "Ridge Utility Jacket",
    price: 214,
    category: "Apparel",
    image: "images/products/ridge-utility-jacket.svg",
    shortDescription: "A durable canvas jacket with four boxed pockets.",
    description: "Built from a waxed cotton canvas that softens and weathers beautifully with age, the Ridge Jacket carries four boxed pockets, a corduroy under-collar, and a straight, unlined cut that layers over anything.",
    tags: ["canvas", "outerwear", "durable"]
  },
  {
    id: 4,
    name: "Trail Canvas Sneaker",
    price: 95,
    category: "Footwear",
    image: "images/products/trail-canvas-sneaker.svg",
    shortDescription: "A low-profile sneaker in heavyweight canvas.",
    description: "A minimal, low-profile silhouette in heavyweight cotton canvas with a natural gum rubber sole. The Trail Sneaker is stitched, not glued, so it can be resoled rather than replaced.",
    tags: ["canvas", "everyday", "resoleable"]
  },
  {
    id: 5,
    name: "Basin Leather Boot",
    price: 172,
    category: "Footwear",
    image: "images/products/basin-leather-boot.svg",
    shortDescription: "A vegetable-tanned boot built to break in slowly.",
    description: "Made on a wide, walkable last from vegetable-tanned leather that darkens and molds to your foot over time. A Goodyear-welted construction means the Basin Boot can be resoled for decades of wear.",
    tags: ["leather", "welted", "all-season"]
  },
  {
    id: 6,
    name: "Slate Suede Loafer",
    price: 118,
    category: "Footwear",
    image: "images/products/slate-suede-loafer.svg",
    shortDescription: "An unlined penny loafer in soft Italian suede.",
    description: "Unlined and unstructured for a soft, sock-like fit, the Slate Loafer is made from Italian suede over a flexible crepe sole. Dress it up or wear it bare-ankled with everything else in the closet.",
    tags: ["suede", "loafer", "italian-made"]
  },
  {
    id: 7,
    name: "Bramble Leather Belt",
    price: 54,
    category: "Accessories",
    image: "images/products/bramble-leather-belt.svg",
    shortDescription: "A 1.25in strap belt in full-grain leather.",
    description: "A single piece of full-grain leather, cut to a 1.25 inch strap and finished with a solid brass buckle. The Bramble Belt is built to outlast the jeans you're wearing it with.",
    tags: ["leather", "brass hardware"]
  },
  {
    id: 8,
    name: "Kestrel Canvas Tote",
    price: 68,
    category: "Accessories",
    image: "images/products/kestrel-canvas-tote.svg",
    shortDescription: "A structured tote in 18oz waxed canvas.",
    description: "Structured enough to hold its shape empty and roomy enough for a day of errands, the Kestrel Tote is sewn from 18oz waxed canvas with leather straps and a interior pocket for keys and a phone.",
    tags: ["canvas", "everyday carry"]
  },
  {
    id: 9,
    name: "Ember Wool Scarf",
    price: 46,
    category: "Accessories",
    image: "images/products/ember-wool-scarf.svg",
    shortDescription: "A lambswool scarf woven in a small mill.",
    description: "Woven from lambswool on vintage looms at a small mill, the Ember Scarf comes finished with a hand-twisted fringe. Generously sized for wrapping twice around on the coldest days.",
    tags: ["wool", "winter", "small-batch"]
  },
  {
    id: 10,
    name: "Clay Pour-Over Mug",
    price: 28,
    category: "Home Goods",
    image: "images/products/clay-pour-over-mug.svg",
    shortDescription: "A hand-thrown stoneware mug with a matte glaze.",
    description: "Each Clay Mug is hand-thrown on a wheel and finished with a matte, food-safe glaze, so no two are exactly alike. Holds 12oz and is safe for the microwave and dishwasher.",
    tags: ["stoneware", "handmade", "kitchen"]
  },
  {
    id: 11,
    name: "Linen Table Runner",
    price: 42,
    category: "Home Goods",
    image: "images/products/linen-table-runner.svg",
    shortDescription: "A stonewashed linen runner, 14in x 90in.",
    description: "Stonewashed for a soft hand-feel and a relaxed drape, this linen table runner measures 14 by 90 inches and is finished with a simple mitered hem on all sides.",
    tags: ["linen", "tabletop"]
  },
  {
    id: 12,
    name: "Stoneware Vase Set",
    price: 76,
    category: "Home Goods",
    image: "images/products/stoneware-vase-set.svg",
    shortDescription: "A set of three matte stoneware bud vases.",
    description: "A set of three bud vases in three heights and a shared matte glaze, cast from the same stoneware body as the rest of the Clay collection. Sold as a set of three.",
    tags: ["stoneware", "handmade", "set of 3"]
  }
];
