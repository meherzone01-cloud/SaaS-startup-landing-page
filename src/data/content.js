import {
  BookOpenCheck,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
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
  tagline: "Wellness Collective",
  email: "hello@solenne.example",
  phone: "+1 (503) 555-0182",
  address: "128 Botanical Row, Portland, OR"
};

export const navLinks = [
  { label: "Catalogue", to: "/products", icon: ShoppingBag },
  { label: "Why Solenne", to: "/#features", icon: Layers },
  { label: "How it works", to: "/#how-it-works", icon: Workflow },
  { label: "Starter kits", to: "/#starter-kits", icon: CreditCard },
  { label: "FAQ", to: "/#faq", icon: HelpCircle }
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
    title: "Premium botanical products",
    description: "Small-batch skincare and nutrition made with traceable, ethically sourced ingredients."
  },
  {
    icon: GraduationCap,
    title: "Education & community",
    description: "Product training, sharing tools, and local events help you grow with confidence."
  }
];

export const collections = [
  {
    title: "Botanical skincare",
    description: "Considered rituals for daily renewal, from cleansing to overnight repair.",
    image: "/images/showcase-skincare.png"
  },
  {
    title: "Daily nutrition",
    description: "Clean, third-party-tested formulas for energy, recovery, and everyday balance.",
    image: "/images/showcase-nutrition.png"
  },
  {
    title: "Home & aroma",
    description: "Botanical candles and mists that turn any room into a calm ritual.",
    image: "/images/showcase-aroma.png"
  }
];

export const steps = [
  {
    title: "Choose your starter kit",
    description: "Pick a distributor kit that fits your goals. Every kit includes products and onboarding."
  },
  {
    title: "Share your referral link",
    description: "Send customers straight to your personal catalogue for products and routines."
  },
  {
    title: "Earn on product volume",
    description: "Commissions come from real product sales. Recruitment fees and sign-up bonuses? Never."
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
      "Flexible refill subscriptions",
      "30-day happiness guarantee"
    ],
    cta: "Shop as a customer",
    to: "/products"
  },
  {
    name: "Starter Kit",
    price: "$99",
    detail: "One-time kit",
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
    detail: "One-time kit",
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
    role: "Customer, London",
    quote:
      "The Renewal Serum transformed my evening routine. My orders arrive on time, and the refill subscription makes it effortless.",
    avatar: "/avatars/avatar-1.svg"
  },
  {
    name: "Diego Ramírez",
    role: "Distributor, Madrid",
    quote:
      "I share products I genuinely use. Seeing every sales-volume commission itemised on the ledger makes running my business simple.",
    avatar: "/avatars/avatar-2.svg"
  },
  {
    name: "Hanna Lindqvist",
    role: "Distributor, Stockholm",
    quote:
      "The team overview helps me support new distributors without chasing spreadsheets. Everything lives in one calm dashboard.",
    avatar: "/avatars/avatar-3.svg"
  }
];

export const faqs = [
  {
    question: "How do distributors earn with Solenne?",
    answer:
      "Through a unilevel plan paid on product sales volume. Personal sales to customers earn 20%, and sales volume from up to five levels of your team earns 8% down to 0.5%. There are no recruitment fees, no sign-up bonuses, and no rewards for simply enrolling people."
  },
  {
    question: "Are recruitment-based commissions part of the plan?",
    answer:
      "No. Enrolling a distributor never generates a commission. Income depends entirely on real product sales to verified customers, and every commission line item is tied to a customer order in your ledger."
  },
  {
    question: "How do distributor verification and withdrawals work?",
    answer:
      "Before requesting a withdrawal, distributors complete a free identity and tax check. In this demo, verification packets and withdrawal requests are reviewed with mock data in the admin console — no money moves."
  },
  {
    question: "What is included in a starter kit?",
    answer:
      "Starter kits are one-time product bundles that include your first products, a personal referral link, and onboarding training. They are product purchases, not fees for joining a team."
  },
  {
    question: "Can customers shop without becoming a distributor?",
    answer:
      "Yes. Anyone can shop the full catalogue at retail, collect loyalty points, and manage refill subscriptions without joining the distributor network."
  }
];
