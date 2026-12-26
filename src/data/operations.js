import { products } from "./catalog.js";
import { company } from "./content.js";
import { initialVerificationRequests, teamLevels } from "./portal.js";
import { getInitials, slugify } from "../lib/format.js";

export const REFERRAL_BASE = "https://shop.solenne.example/r";

export const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "Portugal",
  "Sweden",
  "Spain",
  "France",
  "Netherlands",
  "Ireland",
  "New Zealand"
];

export const defaultCommissionRates = {
  personal: 20,
  levels: [8, 4, 2, 1, 0.5]
};

export const demoCredentials = {
  customer: { email: "maya.thompson@example.com", password: "demo1234" },
  distributor: { email: "jordan.ellis@example.com", password: "demo1234" },
  admin: { email: "admin@solenne.example", password: "admin-demo" }
};

export const adminAccount = {
  id: "AD-001",
  name: "Solenne Ops",
  email: "admin@solenne.example",
  password: "admin-demo",
  initials: "SO"
};

export const contactSubjects = [
  "General question",
  "Order support",
  "Distributor opportunity",
  "Product advice",
  "Press or partnership"
];

export const seedCustomers = [
  {
    id: "SC-1024",
    name: "Maya Thompson",
    email: "maya.thompson@example.com",
    password: "demo1234",
    phone: "+1 (503) 555-0147",
    address: "214 Alder Street",
    city: "Portland, OR",
    postal: "97205",
    country: "United States",
    loyaltyTier: "Silver",
    points: 1840,
    pointsToNextTier: 660,
    tierProgress: 74,
    joined: "2025-08-14",
    status: "Active"
  },
  {
    id: "SC-1025",
    name: "Clara Jensen",
    email: "clara.jensen@example.com",
    password: "demo1234",
    phone: "+1 (206) 555-0114",
    address: "48 Willow Lane",
    city: "Seattle, WA",
    postal: "98104",
    country: "United States",
    loyaltyTier: "Bronze",
    points: 920,
    pointsToNextTier: 1580,
    tierProgress: 37,
    joined: "2026-02-03",
    status: "Active"
  },
  {
    id: "SC-1026",
    name: "Ava Patel",
    email: "ava.patel@example.com",
    password: "demo1234",
    phone: "+1 (312) 555-0168",
    address: "1120 Maple Court",
    city: "Chicago, IL",
    postal: "60605",
    country: "United States",
    loyaltyTier: "Bronze",
    points: 640,
    pointsToNextTier: 1860,
    tierProgress: 26,
    joined: "2026-04-19",
    status: "Active"
  },
  {
    id: "SC-1027",
    name: "Noah Williams",
    email: "noah.williams@example.com",
    password: "demo1234",
    phone: "+1 (720) 555-0191",
    address: "77 Birch Road",
    city: "Denver, CO",
    postal: "80202",
    country: "United States",
    loyaltyTier: "Bronze",
    points: 310,
    pointsToNextTier: 2190,
    tierProgress: 12,
    joined: "2026-06-08",
    status: "Inactive"
  },
  {
    id: "SC-1028",
    name: "Grace Kim",
    email: "grace.kim@example.com",
    password: "demo1234",
    phone: "+1 (415) 555-0136",
    address: "302 Cypress Avenue",
    city: "San Francisco, CA",
    postal: "94107",
    country: "United States",
    loyaltyTier: "Silver",
    points: 1620,
    pointsToNextTier: 880,
    tierProgress: 65,
    joined: "2025-11-22",
    status: "Active"
  },
  {
    id: "SC-1029",
    name: "Oliver Reid",
    email: "oliver.reid@example.com",
    password: "demo1234",
    phone: "+1 (617) 555-0183",
    address: "9 Harbor View",
    city: "Boston, MA",
    postal: "02110",
    country: "United States",
    loyaltyTier: "Bronze",
    points: 480,
    pointsToNextTier: 2020,
    tierProgress: 19,
    joined: "2026-07-30",
    status: "Active"
  },
  {
    id: "SC-1030",
    name: "Fatima Noor",
    email: "fatima.noor@example.com",
    password: "demo1234",
    phone: "+1 (713) 555-0159",
    address: "520 Meadow Park",
    city: "Houston, TX",
    postal: "77002",
    country: "United States",
    loyaltyTier: "Bronze",
    points: 760,
    pointsToNextTier: 1740,
    tierProgress: 30,
    joined: "2026-03-11",
    status: "Active"
  }
].map((customer) => ({ ...customer, initials: getInitials(customer.name) }));

const emailFor = (name) => `${slugify(name).replace(/-/g, ".")}@example.com`;

const teamAccounts = teamLevels.flatMap((level) =>
  level.members.map((member) => {
    const firstName = member.name.split(" ")[0].toUpperCase();
    const shortId = member.id.slice(-4);
    const slug = `${slugify(member.name)}-${shortId}`;
    return {
      id: member.id,
      name: member.name,
      email: emailFor(member.name),
      password: "demo1234",
      phone: "",
      address: "",
      city: "",
      postal: "",
      country: "United States",
      sponsorId: member.sponsorId,
      sponsorName: member.sponsorName,
      rank: member.rank,
      status: "Approved",
      joined: member.joined,
      joinedLevel: level.level,
      personalVolume: member.volume,
      teamVolume: 0,
      slug,
      referralCode: `${firstName}-${shortId}`,
      referralLink: `${REFERRAL_BASE}/${slug}`,
      bio: "",
      initials: getInitials(member.name)
    };
  })
);

export const seedDistributors = [
  {
    id: "PT-1042",
    name: "Jordan Ellis",
    email: "jordan.ellis@example.com",
    password: "demo1234",
    phone: "+1 (503) 555-0119",
    address: "88 Linden Avenue",
    city: "Portland, OR",
    postal: "97214",
    country: "United States",
    sponsorId: null,
    sponsorName: "Solenne House",
    rank: "Silver",
    status: "Approved",
    joined: "March 2025",
    joinedLevel: 0,
    personalVolume: 1240,
    teamVolume: 8460,
    slug: "jordan-wellness",
    referralCode: "JORDAN-WELLNESS",
    referralLink: `${REFERRAL_BASE}/jordan-wellness`,
    bio: "Wellness educator and Silver partner sharing everyday botanical rituals.",
    initials: "JE"
  },
  ...teamAccounts,
  {
    id: "PT-1101",
    name: "Liam Carter",
    email: "liam.carter@example.com",
    password: "demo1234",
    phone: "+1 (415) 555-0122",
    address: "",
    city: "",
    postal: "",
    country: "United States",
    sponsorId: "PT-1042",
    sponsorName: "Jordan Ellis",
    rank: "New partner",
    status: "Pending approval",
    joined: "Dec 2026",
    appliedAt: "2026-12-24",
    personalVolume: 0,
    teamVolume: 0,
    slug: "liam-carter-1101",
    referralCode: "LIAM-1101",
    referralLink: `${REFERRAL_BASE}/liam-carter-1101`,
    bio: "",
    initials: "LC"
  },
  {
    id: "PT-1102",
    name: "Aisha Rahman",
    email: "aisha.rahman@example.com",
    password: "demo1234",
    phone: "+44 20 7946 0182",
    address: "",
    city: "",
    postal: "",
    country: "United Kingdom",
    sponsorId: null,
    sponsorName: "Solenne House",
    rank: "New partner",
    status: "Pending approval",
    joined: "Dec 2026",
    appliedAt: "2026-12-25",
    personalVolume: 0,
    teamVolume: 0,
    slug: "aisha-rahman-1102",
    referralCode: "AISHA-1102",
    referralLink: `${REFERRAL_BASE}/aisha-rahman-1102`,
    bio: "",
    initials: "AR"
  },
  {
    id: "PT-1098",
    name: "Owen Wright",
    email: "owen.wright@example.com",
    password: "demo1234",
    phone: "+1 (602) 555-0170",
    address: "",
    city: "",
    postal: "",
    country: "United States",
    sponsorId: "PT-1042",
    sponsorName: "Jordan Ellis",
    rank: "New partner",
    status: "Rejected",
    joined: "Dec 2026",
    appliedAt: "2026-12-09",
    personalVolume: 0,
    teamVolume: 0,
    slug: "owen-wright-1098",
    referralCode: "OWEN-1098",
    referralLink: `${REFERRAL_BASE}/owen-wright-1098`,
    bio: "",
    initials: "OW"
  }
];

export const seedVerificationRequests = [
  ...initialVerificationRequests,
  {
    id: "VR-3007",
    partnerId: "PT-1101",
    name: "Liam Carter",
    country: "Not provided",
    idType: "Passport",
    submittedAt: "2026-12-24",
    status: "Not submitted",
    documents: ["Government ID", "Proof of address", "Tax form"],
    note: "Awaiting distributor verification submission."
  },
  {
    id: "VR-3008",
    partnerId: "PT-1102",
    name: "Aisha Rahman",
    country: "Not provided",
    idType: "Passport",
    submittedAt: "2026-12-25",
    status: "Not submitted",
    documents: ["Government ID", "Proof of address", "Tax form"],
    note: "Awaiting distributor verification submission."
  }
];

const orderProduct = (productId) => products.find((product) => product.id === productId);

const orderLine = (productId, qty) => {
  const product = orderProduct(productId);
  return {
    productId,
    name: product.name,
    category: product.category,
    qty,
    price: product.price,
    pv: product.pv,
    image: product.image
  };
};

const makeOrder = ({
  id,
  date,
  customerId = null,
  customerName,
  status = "Delivered",
  distributorId = "PT-1042",
  channel = "Referral link",
  items
}) => {
  const lines = items.map(([productId, qty]) => orderLine(productId, qty));
  const subtotal = lines.reduce((sum, item) => sum + item.price * item.qty, 0);
  const pv = lines.reduce((sum, item) => sum + item.pv * item.qty, 0);
  const shipping = subtotal >= 75 ? 0 : 6;
  const distributor = seedDistributors.find((entry) => entry.id === distributorId);
  return {
    id,
    date,
    customerId,
    customerName,
    status,
    channel,
    distributorId,
    distributorName: distributor ? distributor.name : null,
    items: lines,
    subtotal,
    shipping,
    total: subtotal + shipping,
    pv
  };
};

export const seedOrders = [
  makeOrder({ id: "SO-8930", date: "2026-12-24", customerId: "SC-1030", customerName: "Fatima Noor", status: "Processing", items: [["lavender-mist", 2], ["cedar-candle", 1]] }),
  makeOrder({ id: "SO-8914", date: "2026-12-23", customerId: "SC-1024", customerName: "Maya Thompson", status: "Processing", items: [["renewal-serum", 1], ["hydra-creme", 1]] }),
  makeOrder({ id: "SO-8902", date: "2026-12-23", customerId: "SC-1025", customerName: "Clara Jensen", items: [["renewal-serum", 4]] }),
  makeOrder({ id: "SO-8898", date: "2026-12-22", customerName: "Priya Shah", status: "Processing", items: [["daily-greens", 5]] }),
  makeOrder({ id: "SO-8891", date: "2026-12-21", customerName: "Marcus Lee", status: "Shipped", items: [["hydra-creme", 3]] }),
  makeOrder({ id: "SO-8884", date: "2026-12-20", customerName: "Ethan Brooks", items: [["marine-collagen", 2]] }),
  makeOrder({ id: "SO-8877", date: "2026-12-19", customerId: "SC-1026", customerName: "Ava Patel", items: [["golden-body-oil", 3]] }),
  makeOrder({ id: "SO-8869", date: "2026-12-17", customerName: "Sofia Almeida", items: [["calm-blend", 6]] }),
  makeOrder({ id: "SO-8861", date: "2026-12-16", customerName: "Tomás Silva", items: [["daily-greens", 4]] }),
  makeOrder({ id: "SO-8854", date: "2026-12-14", customerName: "Nadia Karim", items: [["cedar-candle", 8]] }),
  makeOrder({ id: "SO-8901", date: "2026-12-14", customerId: "SC-1024", customerName: "Maya Thompson", status: "Shipped", items: [["daily-greens", 2]] }),
  makeOrder({ id: "SO-8848", date: "2026-12-12", customerId: "SC-1027", customerName: "Noah Williams", items: [["renewal-serum", 2]] }),
  makeOrder({ id: "SO-8841", date: "2026-12-10", customerName: "Ben Osei", items: [["hydra-creme", 4]] }),
  makeOrder({ id: "SO-8835", date: "2026-12-08", customerName: "Lucas Meyer", items: [["marine-collagen", 3]] }),
  makeOrder({ id: "SO-8827", date: "2026-12-05", customerName: "Ravi Patel", items: [["hydra-creme", 6]] }),
  makeOrder({ id: "SO-8819", date: "2026-12-03", customerName: "Chloe Bennett", items: [["golden-body-oil", 2]] }),
  makeOrder({ id: "SO-8862", date: "2026-12-02", customerId: "SC-1024", customerName: "Maya Thompson", items: [["golden-body-oil", 1], ["lavender-mist", 1]] }),
  makeOrder({ id: "SO-8688", date: "2026-11-22", customerId: "SC-1028", customerName: "Grace Kim", items: [["daily-greens", 3], ["marine-collagen", 1]] }),
  makeOrder({ id: "SO-8790", date: "2026-11-18", customerId: "SC-1024", customerName: "Maya Thompson", items: [["marine-collagen", 1]] }),
  makeOrder({ id: "SO-8744", date: "2026-11-03", customerId: "SC-1024", customerName: "Maya Thompson", items: [["renewal-serum", 2]] }),
  makeOrder({ id: "SO-8612", date: "2026-10-18", customerId: "SC-1029", customerName: "Oliver Reid", items: [["renewal-serum", 2], ["calm-blend", 2]] }),
  makeOrder({ id: "SO-8535", date: "2026-09-21", customerId: "SC-1030", customerName: "Fatima Noor", items: [["hydra-creme", 2], ["cedar-candle", 2]] }),
  makeOrder({ id: "SO-8452", date: "2026-08-16", customerId: "SC-1025", customerName: "Clara Jensen", items: [["golden-body-oil", 2], ["lavender-mist", 1]] }),
  makeOrder({ id: "SO-8371", date: "2026-07-14", customerId: "SC-1028", customerName: "Grace Kim", items: [["daily-greens", 2]] }),
  makeOrder({ id: "SO-8302", date: "2026-06-21", customerId: "SC-1026", customerName: "Ava Patel", items: [["renewal-serum", 1], ["marine-collagen", 1]] })
];

export const seedSiteContent = {
  announcement:
    "Holiday dispatch: order by Dec 18 for pre-holiday delivery. This is a demo storefront — orders are not shipped.",
  heroEyebrow: "Product-first direct selling",
  heroTitle: "Share botanical wellness people love.",
  heroHighlight: "Grow income from real product sales.",
  heroDescription:
    "Solenne is a modern direct selling collective for premium health, personal care, and daily essentials. Distributors share personal referral links, customers reorder directly, and commissions are paid on product sales volume — never on recruitment.",
  supportEmail: company.email,
  supportPhone: company.phone,
  address: company.address,
  hours: company.hours,
  footerBlurb:
    "A modern direct selling collective for premium health, personal care, and daily essentials — built on product sales, not recruitment fees."
};

export const seedContactMessages = [
  {
    id: "MSG-1003",
    name: "Elena Duarte",
    email: "elena.duarte@example.com",
    subject: "Press or partnership",
    message:
      "Hello, I run a small wellness studio in Seattle and would love to know whether you offer product education sessions for new customers. Thank you!",
    date: "2026-12-22",
    read: false
  },
  {
    id: "MSG-1002",
    name: "Thomas Becker",
    email: "thomas.becker@example.com",
    subject: "Order support",
    message:
      "I placed a demo order last week and wanted to check how the Processing to Shipped timeline works. Is there anything I need to do?",
    date: "2026-12-19",
    read: true
  },
  {
    id: "MSG-1001",
    name: "Renée Laurent",
    email: "renee.laurent@example.com",
    subject: "Distributor opportunity",
    message:
      "I have a small circle of friends who already use the Renewal Serum and I would like to learn more about becoming a distributor in France.",
    date: "2026-12-11",
    read: true
  }
];

export const productImageOptions = [
  { value: "/images/products/daily-greens.png", label: "Daily Greens" },
  { value: "/images/products/renewal-serum.png", label: "Renewal Serum" },
  { value: "/images/products/marine-collagen.png", label: "Marine Collagen" },
  { value: "/images/products/calm-blend.png", label: "Calm Blend" },
  { value: "/images/products/hydra-creme.png", label: "Hydra-Creme" },
  { value: "/images/products/golden-body-oil.png", label: "Golden Body Oil" },
  { value: "/images/products/lavender-mist.png", label: "Lavender Home Mist" },
  { value: "/images/products/cedar-candle.png", label: "Cedar & Bergamot Candle" },
  { value: "/images/hero-collection.png", label: "Collection still life" }
];
