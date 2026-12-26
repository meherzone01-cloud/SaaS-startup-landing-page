export const categories = [
  "All",
  "Health & Wellness",
  "Personal Care",
  "Daily Essentials"
];

export const products = [
  {
    id: "daily-greens",
    name: "Daily Greens",
    category: "Health & Wellness",
    price: 58,
    pv: 47,
    size: "300 g · 30 servings",
    description:
      "A crisp blend of 21 leafy greens and adaptogens for everyday energy and balance.",
    highlights: [
      "21 leafy greens, grasses, and adaptogens",
      "One scoop stirs clear into water or a smoothie",
      "Third-party tested for heavy metals and microbes",
      "Unsweetened, naturally lemon-lime"
    ],
    ingredients:
      "Barley grass, wheatgrass, spinach, kale, moringa, spirulina, ashwagandha root, ginger root, natural lime and lemon extract.",
    howToUse:
      "Mix one scoop (10 g) with 250 ml of cold water or your favourite smoothie each morning. Best enjoyed with breakfast.",
    image: "/images/products/daily-greens.png",
    active: true
  },
  {
    id: "renewal-serum",
    name: "Renewal Serum",
    category: "Personal Care",
    price: 68,
    pv: 55,
    size: "30 ml · 60 pumps",
    description:
      "A nightly botanical serum with bakuchiol and sea buckthorn to smooth and replenish.",
    highlights: [
      "Bakuchiol and sea buckthorn support overnight renewal",
      "Lightweight, fast-absorbing finish",
      "Suitable for most skin types, including sensitive skin",
      "Dermatologist tested, vegan, and cruelty-free"
    ],
    ingredients:
      "Aqua, bakuchiol, sea buckthorn fruit oil, squalane, niacinamide, panthenol, sodium hyaluronate, tocopherol.",
    howToUse:
      "After cleansing at night, press two to three pumps onto the face and neck. Follow with Hydra-Creme. Use daily and wear SPF in the morning.",
    image: "/images/products/renewal-serum.png",
    active: true
  },
  {
    id: "marine-collagen",
    name: "Marine Collagen",
    category: "Health & Wellness",
    price: 64,
    pv: 52,
    size: "250 g · 25 servings",
    description:
      "Wild-caught marine collagen peptides with vitamin C for skin, hair, and joints.",
    highlights: [
      "10 g of hydrolysed marine collagen peptides per serve",
      "Added vitamin C supports natural collagen formation",
      "Dissolves cleanly with no aftertaste",
      "Sustainably sourced from wild-caught fish"
    ],
    ingredients:
      "Hydrolysed marine collagen peptides, vitamin C (ascorbic acid), natural vanilla flavour.",
    howToUse:
      "Add one scoop (10 g) to water, coffee, or a smoothie once daily. Suitable for hot and cold drinks.",
    image: "/images/products/marine-collagen.png",
    active: true
  },
  {
    id: "calm-blend",
    name: "Calm Blend",
    category: "Health & Wellness",
    price: 42,
    pv: 34,
    size: "180 g · 30 servings",
    description:
      "An evening adaptogen blend of ashwagandha, magnesium, and raw cacao.",
    highlights: [
      "Ashwagandha, magnesium glycinate, and L-theanine",
      "Warm raw cacao with no refined sugar",
      "A gentle evening ritual in a cup",
      "Non-habit forming and caffeine-free"
    ],
    ingredients:
      "Raw cacao powder, ashwagandha root extract, magnesium glycinate, L-theanine, cinnamon, sea salt.",
    howToUse:
      "Whisk one scoop (6 g) into warm milk or water about an hour before bed.",
    image: "/images/products/calm-blend.png",
    active: true
  },
  {
    id: "hydra-creme",
    name: "Hydra-Creme",
    category: "Personal Care",
    price: 54,
    pv: 44,
    size: "50 ml",
    description:
      "A cushiony ceramide moisturiser that locks in hydration for a full 24 hours.",
    highlights: [
      "Ceramides and glycerin support the moisture barrier",
      "Rich but never greasy texture",
      "Fragrance-free and non-comedogenic",
      "Layers well under make-up and SPF"
    ],
    ingredients:
      "Aqua, glycerin, caprylic/capric triglyceride, ceramide NP, shea butter, squalane, allantoin, sodium hyaluronate.",
    howToUse:
      "Apply a pea-sized amount to clean skin morning and night, after your serum. Massage gently until absorbed.",
    image: "/images/products/hydra-creme.png",
    active: true
  },
  {
    id: "golden-body-oil",
    name: "Golden Body Oil",
    category: "Personal Care",
    price: 46,
    pv: 38,
    size: "100 ml",
    description:
      "A fast-absorbing body oil with jojoba, calendula, and vitamin E for soft, glowing skin.",
    highlights: [
      "Jojoba, calendula, and vitamin E",
      "Absorbs quickly with a soft botanical scent",
      "Ideal after showering or as a massage oil",
      "Recyclable glass bottle"
    ],
    ingredients:
      "Simmondsia chinensis (jojoba) seed oil, calendula officinalis flower oil, helianthus annuus seed oil, tocopheryl acetate, citrus bergamia peel oil.",
    howToUse:
      "Warm two to three pumps between your palms and massage over damp skin after showering.",
    image: "/images/products/golden-body-oil.png",
    active: true
  },
  {
    id: "lavender-mist",
    name: "Lavender Home Mist",
    category: "Daily Essentials",
    price: 32,
    pv: 26,
    size: "200 ml",
    description:
      "A soft linen and room mist with French lavender and chamomile.",
    highlights: [
      "French lavender and chamomile essential oils",
      "Fine mist for rooms, linens, and pillows",
      "Alcohol-free, gentle fragrance",
      "Refillable amber glass bottle"
    ],
    ingredients:
      "Aqua, lavandula angustifolia (lavender) oil, chamomilla recutita flower oil, polysorbate 20, citric acid.",
    howToUse:
      "Mist lightly over linens, cushions, or into the air. Shake before use. Avoid spraying on polished wood.",
    image: "/images/products/lavender-mist.png",
    active: true
  },
  {
    id: "cedar-candle",
    name: "Cedar & Bergamot Candle",
    category: "Daily Essentials",
    price: 38,
    pv: 31,
    size: "220 g · 45 hour burn",
    description:
      "A hand-poured soy candle with cedarwood, bergamot, and warm amber.",
    highlights: [
      "Hand-poured natural soy and coconut wax",
      "Cedarwood, bergamot, and warm amber notes",
      "Cotton wick with an even, clean burn",
      "Reusable ceramic vessel"
    ],
    ingredients:
      "Soy and coconut wax blend, parfum (cedarwood, bergamot, amber, vanilla), cotton wick.",
    howToUse:
      "Trim the wick to 5 mm before each use. Burn for two hours at a time on a heat-safe surface, away from draughts.",
    image: "/images/products/cedar-candle.png",
    active: true
  }
];

export const featuredProductIds = [
  "renewal-serum",
  "daily-greens",
  "marine-collagen",
  "cedar-candle"
];
