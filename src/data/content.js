import {
  BookOpenCheck,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  Layers,
  Leaf,
  Link2,
  Network,
  ReceiptText,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
  Wallet,
  Workflow
} from "lucide-react";

export const company = {
  name: "Solenne",
  legalName: "Solenne Wellness Collective (demo)",
  tagline: "Wellness Collective",
  email: "hello@solenne.example",
  phone: "+1 (503) 555-0182",
  address: "128 Botanical Row, Portland, OR",
  hours: "Monday to Friday, 9:00 am – 5:00 pm PT"
};

export const companyStats = [
  { label: "Active distributors", value: "12.4k" },
  { label: "Product volume (2026, demo)", value: "$48M" },
  { label: "Customer reorder rate", value: "82%" },
  { label: "Countries served", value: "14" }
];

export const navLinks = [
  { label: "About", to: "/about", icon: Layers },
  { label: "Products", to: "/products", icon: ShoppingBag },
  { label: "Opportunity", to: "/business-opportunity", icon: HeartHandshake },
  { label: "How it works", to: "/how-it-works", icon: Workflow },
  { label: "Compensation", to: "/compensation-plan", icon: CreditCard },
  { label: "FAQ", to: "/faq", icon: BookOpenCheck }
];

export const trustBadges = [
  "Cruelty-free & vegan",
  "Dermatologist tested",
  "Non-GMO formulas",
  "Recyclable packaging",
  "GMP-certified labs",
  "Carbon-neutral shipping"
];

export const platformHighlights = [
  {
    icon: Link2,
    title: "Referral links",
    description: "Personal links for every product and routine, ready to share in one tap."
  },
  {
    icon: BookOpenCheck,
    title: "Commission ledger",
    description: "Every sales-volume commission line item is visible and itemised in real time."
  },
  {
    icon: Network,
    title: "Team overview",
    description: "See your unilevel structure and product volume by level at a glance."
  },
  {
    icon: UserCheck,
    title: "Distributor verification",
    description: "A simple identity check keeps the marketplace trusted and compliant."
  },
  {
    icon: Wallet,
    title: "Withdrawal requests",
    description: "Request transfers from your earned balance and follow every status update."
  },
  {
    icon: ShoppingBag,
    title: "Catalogue & orders",
    description: "Browse the full catalogue, reorder favourites, and track customer deliveries."
  }
];

export const features = [
  {
    icon: HeartHandshake,
    title: "Product-first income",
    description: "Commissions are earned on product sales volume — never on recruitment or sign-up fees."
  },
  {
    icon: Network,
    title: "Unilevel sales volume",
    description: "A clear five-level unilevel plan rewards consistent retail volume across your team."
  },
  {
    icon: ReceiptText,
    title: "Open commission ledger",
    description: "Every order, level, rate, and amount is itemised so earnings are easy to verify."
  },
  {
    icon: ShieldCheck,
    title: "Compliance by design",
    description: "Verification, honest claims, and a published income disclosure sit at the core of every account."
  },
  {
    icon: Leaf,
    title: "Premium everyday products",
    description: "Small-batch health, personal care, and home essentials made with traceable, ethically sourced ingredients."
  },
  {
    icon: GraduationCap,
    title: "Education & community",
    description: "Product training, sharing tools, and local events help you grow with confidence."
  }
];

export const collections = [
  {
    title: "Health & Wellness",
    description: "Clean, third-party-tested formulas for energy, recovery, and everyday balance.",
    image: "/images/showcase-nutrition.png"
  },
  {
    title: "Personal Care",
    description: "Considered daily rituals, from cleansing and hydration to overnight renewal.",
    image: "/images/showcase-skincare.png"
  },
  {
    title: "Daily Essentials",
    description: "Botanical candles and mists that turn any room into a calm ritual.",
    image: "/images/showcase-aroma.png"
  }
];

export const steps = [
  {
    title: "Choose how you start",
    description:
      "Shop the catalogue as a customer or choose a distributor starter kit that includes products, training, and your referral link."
  },
  {
    title: "Share your personal link",
    description:
      "Send customers straight to your own Solenne catalogue for products and routines they will genuinely use."
  },
  {
    title: "Earn on product volume",
    description:
      "Commissions come from eligible product sales volume only. No recruitment fees, no sign-up bonuses — ever."
  }
];

export const starterKits = [
  {
    name: "Customer",
    price: "Free",
    detail: "No membership fee",
    description: "Shop the catalogue at retail, collect loyalty points, and manage refills.",
    features: [
      "Full catalogue access",
      "Loyalty points on every order",
      "Flexible refill reminders",
      "30-day happiness guarantee"
    ],
    cta: "Shop as a customer",
    to: "/products"
  },
  {
    name: "Starter Kit",
    price: "$99",
    detail: "One-time product bundle",
    description: "Everything you need to begin sharing Solenne products with your circle.",
    features: [
      "Renewal Serum + Daily Greens",
      "Personal referral link & catalogue",
      "Unilevel sales-volume account",
      "Distributor onboarding course",
      "Compliance starter guide"
    ],
    cta: "Become a distributor",
    to: "/signup",
    highlighted: true
  },
  {
    name: "Growth Kit",
    price: "$249",
    detail: "One-time product bundle",
    description: "A larger product bundle and deeper training for building a steady business.",
    features: [
      "Three best-selling products + samples",
      "Branded sharing tools & training library",
      "One-to-one onboarding check-in",
      "Priority distributor support",
      "Quarterly volume bonus eligibility"
    ],
    cta: "Choose Growth Kit",
    to: "/signup"
  }
];

export const testimonials = [
  {
    name: "Amara Okafor",
    role: "Demo customer, London",
    quote:
      "The Renewal Serum transformed my evening routine. My orders arrive on time, and the refill reminder makes it effortless.",
    avatar: "/avatars/avatar-1.svg"
  },
  {
    name: "Diego Ramírez",
    role: "Demo distributor, Madrid",
    quote:
      "I share products I genuinely use. Seeing every sales-volume commission itemised on the ledger makes running my business simple.",
    avatar: "/avatars/avatar-2.svg"
  },
  {
    name: "Hanna Lindqvist",
    role: "Demo distributor, Stockholm",
    quote:
      "The team overview helps me support new distributors without chasing spreadsheets. Everything lives in one calm dashboard.",
    avatar: "/avatars/avatar-3.svg"
  }
];

export const faqs = [
  {
    question: "How do distributors earn with Solenne?",
    answer:
      "Through a unilevel plan paid on eligible product sales volume. Personal customer sales earn 20% of PV, and sales volume from up to five levels of your team earns 8% down to 0.5%. There are no recruitment fees, no sign-up bonuses, and no rewards for simply enrolling people."
  },
  {
    question: "Are recruitment-based commissions part of the plan?",
    answer:
      "No. Enrolling a distributor never generates a commission. Income depends entirely on real product sales to verified customers, and every commission line item is tied to a customer product order in your ledger. Rates shown on this website are demonstration values until the official plan is approved."
  },
  {
    question: "How do distributor verification and withdrawals work?",
    answer:
      "Before requesting a withdrawal, distributors complete a free identity and tax check. In this demo, verification packets and withdrawal requests are reviewed with mock data in the admin console — no money moves and no payment details are collected."
  },
  {
    question: "What is included in a starter kit?",
    answer:
      "Starter kits are one-time product bundles that include your first products, a personal referral link, and onboarding training. They are product purchases, not fees for joining a team, and they never generate recruitment commissions."
  },
  {
    question: "Can customers shop without becoming a distributor?",
    answer:
      "Yes. Anyone can shop the full catalogue at retail, collect loyalty points, and reorder favourites without joining the distributor network. Customer accounts are free."
  },
  {
    question: "How are orders attributed to a distributor?",
    answer:
      "When a customer orders through a distributor's referral link or referral code, the order is connected to that distributor. Eligible product volume from that order is what appears in the commission ledger."
  },
  {
    question: "What are the product categories?",
    answer:
      "The catalogue is organised into three simple ranges: Health & Wellness, Personal Care, and Daily Essentials. Product Volume (PV) is assigned to every product and is the only base used to calculate sample commissions."
  },
  {
    question: "What is the refund and return policy?",
    answer:
      "Our demo policy offers a 30-day happiness guarantee on products, provided they are returned in a resaleable condition, and a straightforward resolution for damaged or incorrect items. Because this is a demo storefront, no payments are collected and no returns are processed. See the Refund & Return Policy page for the full template."
  },
  {
    question: "Can I cancel an order or change my details?",
    answer:
      "In the demo you can update your personal profile, and a distributor team can move an order from Processing to Shipped or Delivered in the admin console. A live deployment would use the same statuses: Processing, Shipped, Delivered, and Cancelled."
  },
  {
    question: "How does the demo handle my information?",
    answer:
      "This first version stores account, cart, and order data in browser memory only for the current tab; nothing is sent to a server and data resets when the page is refreshed. The architecture is prepared for Supabase authentication and a hosted database in a later release."
  }
];
