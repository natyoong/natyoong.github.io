/* ──────────────────────────────────────────────────────────────
   The Tay's Furniture: shop settings and the list of pieces.
   This is the only file to edit when you add a piece, change a
   price or mark something as sold. Photos go in the images/ folder.
   ────────────────────────────────────────────────────────────── */

window.SHOP = {
  name: "The Tay’s Furniture",

  // Optional. Buying happens on Carousell. Add a WhatsApp number (country code,
  // digits only, e.g. "6591234567") to also show "Ask on WhatsApp" buttons.
  whatsapp: "6582996911",

  // How the WhatsApp number is written in the contact section. Leave "" to hide that line.
  phone: "+65 8299 6911",

  // Optional. Leave "" to hide the Email button.
  email: "",

  // Your Carousell page, where buyers buy. Each piece's own `carousell` link takes priority.
  carousell: "https://carousell.app.link/oO7fbLrtJ8b",

  // Where buyers collect from. Shown in a few places on the page.
  area: "Singapore",

  currency: "S$",

  // The big photo at the top (a nicely styled room works well). Leave "" to show the drawing.
  heroImage: "",

  // A short line shown near the top of the page and above the pieces. Leave "" to hide it.
  notice: "All pieces need to go by the end of December.",

  // Filter buttons, in this order. Each piece's `category` must be one of these keys.
  categories: {
    sofas:   { label: "Sofas",              icon: "sofa" },
    tables:  { label: "Tables & desks",     icon: "table" },
    storage: { label: "Cabinets & storage", icon: "storage" },
    beds:    { label: "Beds",               icon: "bed" },
    others:  { label: "Others",             icon: "lamp" },
  },
};

/* Each piece:
   id             short name used in its link: lowercase-with-dashes, unique, and not
                  one of the page's own section names (top, shop, how, story, faq, contact)
   name           shown on the card
   category       one of the keys above
   price          number in dollars, or null to show "Ask for price"
   originalPrice  optional, shown as "S$1,200 new"
   status         "available", "reserved" or "sold"
   condition      Carousell's scale: "Like new", "Lightly used", "Well used" or "Heavily used"
   size           free text
   material       free text
   description    a few honest sentences
   notes          optional extra line, e.g. delivery terms or what's not included
   carousell      optional link to this piece's own Carousell listing. Without it,
                  the piece's Carousell button goes to your Carousell page instead.
   images         photo paths, first one is the cover

   Details and photos below were copied from the Carousell listings on 9 Dec 2026
   (the kitchen island on 10 Dec 2026). */

window.PRODUCTS = [
  {
    id: "leather-l-sofa",
    name: "Dark brown L-shaped leather sofa",
    category: "sofas",
    price: 1800,
    status: "available",
    condition: "Lightly used",
    size: "Two parts: 200 × 100 × 70 cm and 100 × 200 × 70 cm (L × B × H)",
    material: "6 mm thick breathable leather",
    description: "A roomy L-shaped sofa with a right-side chaise and deep seats, in a dark brown leather that goes with most interiors. Comfortable for lounging and hosting. Comes with a set of yellow and pink throw pillows.",
    carousell: "https://www.carousell.sg/p/dark-brown-l-shaped-leather-sofa-1474147936/",
    images: ["images/leather-l-sofa-1.jpg"],
  },
  {
    id: "tv-console-gold-legs",
    name: "Modern wooden TV console with gold legs",
    category: "storage",
    price: 400,
    status: "available",
    condition: "Lightly used",
    size: "200 × 40 × 60 cm (L × B × H)",
    material: "Wood, brushed gold handles and metal legs",
    description: "Chevron-patterned cabinet doors, two side cabinets and two drawers in the middle for media and odds and ends. Brushed gold handles with matching metal legs. Sturdy, and made to sit under a TV.",
    carousell: "https://www.carousell.sg/p/modern-wooden-tv-console-with-gold-legs-1473565289/",
    images: ["images/tv-console-gold-legs-1.jpg"],
  },
  {
    id: "glass-coffee-table",
    name: "Square glass coffee table",
    category: "tables",
    price: 400,
    status: "available",
    condition: "Lightly used",
    size: "91 × 91 × 37 cm (L × B × H)",
    material: "Clear glass top, black metal geometric base",
    description: "A square coffee table with a clear glass top on a geometric black metal frame. Keeps the living room feeling open and airy, sturdy for daily use, and easy to wipe clean.",
    carousell: "https://www.carousell.sg/p/square-glass-coffee-table-with-black-metal-geometric-base-1473565288/",
    images: ["images/glass-coffee-table-1.jpg"],
  },
  {
    id: "black-drawers-set",
    name: "Black chests of drawers, set of 2",
    category: "storage",
    price: 450,
    status: "available",
    condition: "Like new",
    size: "9-drawer: 118 × 40 × 102 cm. 6-drawer: 118 × 40 × 81 cm (L × B × H)",
    material: "Black finish, gold-toned round knobs",
    description: "A matching pair of black chests, one with 9 drawers and one with 6, on stylish tapered legs. Solid and stable, and perfect for clothes or bedroom things. Sold together as a set.",
    carousell: "https://www.carousell.sg/p/2-black-drawers-9-6-drawers-as-a-set-1473565270/",
    images: ["images/black-drawers-set-1.jpg", "images/black-drawers-set-2.jpg"],
  },
  {
    id: "curved-glass-console",
    name: "Clear curved glass console table by Glas",
    category: "tables",
    price: 500,
    status: "available",
    condition: "Like new",
    material: "Thick, heavy-duty tempered glass",
    description: "A curved waterfall console with circular cutouts in both side legs. Slim enough to sit tight against a wall, so it suits a hallway or living room. Strong and sturdy.",
    notes: "Items on the table top not included",
    carousell: "https://www.carousell.sg/p/clear-curved-glass-console-table-by-glas-1467942683/",
    images: ["images/curved-glass-console-1.jpg", "images/curved-glass-console-2.jpg"],
  },
  {
    id: "whiskey-bar-cabinet",
    name: "Wooden bar cabinet with metal base",
    category: "storage",
    price: 5000,
    status: "available",
    condition: "Lightly used",
    material: "Warm wood finish, dark metal base",
    description: "A mid-century modern bar cabinet with curved ends. Rotating bottle shelves on both sides, and a centre compartment with a glass shelf and a built-in glassware holder. Room for all your bottles and cocktail glasses.",
    notes: "The whiskey inside is not included",
    carousell: "https://www.carousell.sg/p/whiskey-wooden-bar-cabinet-with-metal-base-1467942639/",
    images: ["images/whiskey-bar-cabinet-1.jpg", "images/whiskey-bar-cabinet-2.jpg"],
  },
  {
    id: "electric-standing-desk",
    name: "Black electric standing desk",
    category: "tables",
    price: 150,
    status: "available",
    condition: "Lightly used",
    material: "Metal legs, wood-grain textured top",
    description: "Adjusts from sitting to standing height, with a control panel of up/down buttons and 4 memory presets. Built-in motor and cable management underneath. Minor wear near the front edge.",
    notes: "Buyer arranges delivery. Items on the desk not included",
    carousell: "https://www.carousell.sg/p/black-electric-standing-desk-with-memory-preset-controller-1467941976/",
    images: ["images/electric-standing-desk-1.jpg", "images/electric-standing-desk-2.jpg", "images/electric-standing-desk-3.jpg", "images/electric-standing-desk-4.jpg"],
  },
  {
    id: "ikea-vadholma-island",
    name: "IKEA Vadholma kitchen island with butcher-block top",
    category: "tables",
    price: 100,
    status: "available",
    condition: "Well used",
    size: "Over 1.2 m long",
    material: "Thick wooden butcher-block top, black frame",
    description: "A sturdy kitchen island with a thick wooden butcher-block top on a black frame. Two slatted shelves underneath for extra storage, plus a drawer for kitchen tools and utensils. Great for extra prep space or as a small breakfast bar, and fits well in most kitchens.",
    notes: "No dismantling needed. We prefer Carousell delivery and the Buy button",
    carousell: "https://www.carousell.sg/p/ikea-vadholma-kitchen-island-with-butcher-block-top-1478377118/",
    images: ["images/ikea-vadholma-island-1.jpg", "images/ikea-vadholma-island-2.jpg"],
  },
  {
    id: "christmas-tree-set",
    name: "Christmas tree with ornaments and LED lights",
    category: "others",
    price: 150,
    status: "available",
    condition: "Lightly used",
    size: "Tree 180 cm tall, 110 cm around. Box 105 × 55 × 40 cm",
    description: "A full holiday set in one go: a pine-style tree with built-in pinecones and red berries, two boxes of LED decorative lights, and a mix of gold and silver baubles. It all packs away into boxes for easy storage.",
    notes: "Please arrange your own transport or delivery",
    carousell: "https://www.carousell.sg/p/christmas-tree-with-ornaments-and-led-lights-1478333300/",
    images: ["images/christmas-tree-set-1.jpg", "images/christmas-tree-set-2.jpg", "images/christmas-tree-set-3.jpg", "images/christmas-tree-set-4.jpg", "images/christmas-tree-set-5.jpg", "images/christmas-tree-set-6.jpg", "images/christmas-tree-set-7.jpg", "images/christmas-tree-set-8.jpg"],
  },
  {
    id: "wooden-display-cabinet",
    name: "Wooden display cabinet with glass doors",
    category: "storage",
    price: 500,
    status: "sold",
    condition: "Lightly used",
    size: "90 × 35 × 195 cm (L × B × H)",
    material: "Solid wood, glass doors",
    description: "Glass-fronted upper doors for glassware or liquor, two middle drawers and a roomy cabinet below. Well kept, and suits a dining room or living area.",
    carousell: "https://www.carousell.sg/p/wooden-display-cabinet-with-glass-doors-and-storage-drawers-1473565287/",
    images: ["images/wooden-display-cabinet-1.jpg", "images/wooden-display-cabinet-2.jpg"],
  },
  {
    id: "glass-display-shelf",
    name: "Modern glass display shelf",
    category: "storage",
    price: 500,
    status: "sold",
    condition: "Lightly used",
    material: "Clear glass panels, black frame",
    description: "Four glass tiers plus a base level in a sleek black frame. Sturdy, open and great for showing off decor, vases and collectibles.",
    carousell: "https://www.carousell.sg/p/modern-glass-display-shelf-with-multiple-shelves-1467942055/",
    images: ["images/glass-display-shelf-1.jpg", "images/glass-display-shelf-2.jpg"],
  },
  {
    id: "dunlopillo-queen-bed",
    name: "Dunlopillo queen storage bed with mattress",
    category: "beds",
    price: 250,
    status: "sold",
    condition: "Lightly used",
    size: "Queen",
    material: "Dunlopillo Morgan mattress, brown upholstered frame",
    description: "The frame lifts up on hydraulics to reveal a huge storage space for luggage and bulky things, and has a comfortable padded headboard. Came with a free quilted mattress protector.",
    carousell: "https://www.carousell.sg/p/dunlopillo-morgan-queen-size-storage-bed-with-mattress-1467943163/",
    images: ["images/dunlopillo-queen-bed-1.jpg", "images/dunlopillo-queen-bed-2.jpg"],
  },
  {
    id: "yamaha-ym5-piano",
    name: "Yamaha YM5 upright piano with bench",
    category: "others",
    price: 2500,
    status: "sold",
    condition: "Lightly used",
    material: "Glossy black finish, made in Japan",
    description: "Clean inside with a neat pin block, a rich tone and a responsive touch. Came with a matching padded black bench.",
    carousell: "https://www.carousell.sg/p/yamaha-ym5-upright-piano-with-bench-1467942056/",
    images: ["images/yamaha-ym5-piano-1.jpg", "images/yamaha-ym5-piano-2.jpg", "images/yamaha-ym5-piano-3.jpg"],
  },
];
