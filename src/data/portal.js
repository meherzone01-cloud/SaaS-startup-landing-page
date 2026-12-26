export const demoDistributor = {
  id: "PT-1042",
  name: "Jordan Ellis",
  initials: "JE",
  rank: "Silver",
  nextRank: "Gold",
  rankProgress: 62,
  joined: "March 2025",
  personalVolume: 1240,
  teamVolume: 8460
};

export const referralLinks = [
  {
    id: "RL-01",
    label: "Personal catalogue",
    description: "Your main storefront link — share it in bio, chats, or printed cards.",
    url: "https://shop.solenne.example/r/jordan-wellness",
    visits: 482,
    customers: 37
  },
  {
    id: "RL-02",
    label: "Renewal Serum spotlight",
    description: "A landing page for the skincare product you share most often.",
    url: "https://shop.solenne.example/r/jordan-wellness/renewal-serum",
    visits: 216,
    customers: 19
  },
  {
    id: "RL-03",
    label: "Evening calm bundle",
    description: "A curated bundle link for Calm Blend and Lavender Home Mist.",
    url: "https://shop.solenne.example/r/jordan-wellness/evening-calm",
    visits: 128,
    customers: 9
  }
];

export const teamLevels = [
  {
    level: 1,
    rate: "8%",
    memberCount: 6,
    volume: 2480,
    members: [
      { name: "Priya Shah", rank: "Bronze", joined: "Jan 2026", volume: 980 },
      { name: "Marcus Lee", rank: "Bronze", joined: "Feb 2026", volume: 760 },
      { name: "Sofia Almeida", rank: "Silver", joined: "Nov 2025", volume: 740 }
    ]
  },
  {
    level: 2,
    rate: "4%",
    memberCount: 9,
    volume: 2140,
    members: [
      { name: "Ethan Brooks", rank: "Bronze", joined: "Mar 2026", volume: 520 },
      { name: "Nadia Karim", rank: "Bronze", joined: "Apr 2026", volume: 460 },
      { name: "Lucas Meyer", rank: "Bronze", joined: "May 2026", volume: 410 }
    ]
  },
  {
    level: 3,
    rate: "2%",
    memberCount: 5,
    volume: 1650,
    members: [
      { name: "Chloe Bennett", rank: "Bronze", joined: "Jun 2026", volume: 610 },
      { name: "Tomás Silva", rank: "Bronze", joined: "Jul 2026", volume: 480 }
    ]
  },
  {
    level: 4,
    rate: "1%",
    memberCount: 3,
    volume: 1290,
    members: [
      { name: "Aiko Tanaka", rank: "Bronze", joined: "Aug 2026", volume: 540 },
      { name: "Ben Osei", rank: "Bronze", joined: "Sep 2026", volume: 420 }
    ]
  },
  {
    level: 5,
    rate: "0.5%",
    memberCount: 1,
    volume: 900,
    members: [
      { name: "Ravi Patel", rank: "Bronze", joined: "Oct 2026", volume: 900 }
    ]
  }
];

export const commissionPlan = [
  { label: "Personal sales", rate: "20%" },
  { label: "Level 1", rate: "8%" },
  { label: "Level 2", rate: "4%" },
  { label: "Level 3", rate: "2%" },
  { label: "Level 4", rate: "1%" },
  { label: "Level 5", rate: "0.5%" }
];

export const commissionLedger = [
  {
    id: "CM-1084",
    date: "2026-12-23",
    orderId: "SO-8902",
    source: "Clara Jensen · Renewal Serum ×4",
    level: "Personal",
    volume: 220,
    rateLabel: "20%",
    amount: 44.0,
    status: "Approved"
  },
  {
    id: "CM-1083",
    date: "2026-12-22",
    orderId: "SO-8898",
    source: "Priya Shah · Daily Greens ×5",
    level: "Level 1",
    volume: 235,
    rateLabel: "8%",
    amount: 18.8,
    status: "Pending clearance"
  },
  {
    id: "CM-1082",
    date: "2026-12-21",
    orderId: "SO-8891",
    source: "Marcus Lee · Hydra-Creme ×3",
    level: "Level 1",
    volume: 132,
    rateLabel: "8%",
    amount: 10.56,
    status: "Approved"
  },
  {
    id: "CM-1081",
    date: "2026-12-20",
    orderId: "SO-8884",
    source: "Ethan Brooks · Marine Collagen ×2",
    level: "Level 2",
    volume: 104,
    rateLabel: "4%",
    amount: 4.16,
    status: "Approved"
  },
  {
    id: "CM-1080",
    date: "2026-12-19",
    orderId: "SO-8877",
    source: "Ava Patel · Golden Body Oil ×3",
    level: "Personal",
    volume: 114,
    rateLabel: "20%",
    amount: 22.8,
    status: "Paid"
  },
  {
    id: "CM-1079",
    date: "2026-12-17",
    orderId: "SO-8869",
    source: "Sofia Almeida · Calm Blend ×6",
    level: "Level 1",
    volume: 204,
    rateLabel: "8%",
    amount: 16.32,
    status: "Paid"
  },
  {
    id: "CM-1078",
    date: "2026-12-16",
    orderId: "SO-8861",
    source: "Tomás Silva · Daily Greens ×4",
    level: "Level 3",
    volume: 188,
    rateLabel: "2%",
    amount: 3.76,
    status: "Paid"
  },
  {
    id: "CM-1077",
    date: "2026-12-14",
    orderId: "SO-8854",
    source: "Nadia Karim · Cedar & Bergamot Candle ×8",
    level: "Level 2",
    volume: 248,
    rateLabel: "4%",
    amount: 9.92,
    status: "Paid"
  },
  {
    id: "CM-1076",
    date: "2026-12-12",
    orderId: "SO-8848",
    source: "Noah Williams · Renewal Serum ×2",
    level: "Personal",
    volume: 110,
    rateLabel: "20%",
    amount: 22.0,
    status: "Paid"
  },
  {
    id: "CM-1075",
    date: "2026-12-10",
    orderId: "SO-8841",
    source: "Ben Osei · Hydra-Creme ×4",
    level: "Level 4",
    volume: 176,
    rateLabel: "1%",
    amount: 1.76,
    status: "Paid"
  },
  {
    id: "CM-1074",
    date: "2026-12-08",
    orderId: "SO-8835",
    source: "Lucas Meyer · Marine Collagen ×3",
    level: "Level 2",
    volume: 156,
    rateLabel: "4%",
    amount: 6.24,
    status: "Paid"
  },
  {
    id: "CM-1073",
    date: "2026-12-05",
    orderId: "SO-8827",
    source: "Ravi Patel · Hydra-Creme ×6",
    level: "Level 5",
    volume: 264,
    rateLabel: "0.5%",
    amount: 1.32,
    status: "Paid"
  },
  {
    id: "CM-1072",
    date: "2026-12-03",
    orderId: "SO-8819",
    source: "Chloe Bennett · Golden Body Oil ×2",
    level: "Level 3",
    volume: 76,
    rateLabel: "2%",
    amount: 1.52,
    status: "Paid"
  }
];

export const demoCustomer = {
  name: "Maya Thompson",
  initials: "MT",
  email: "maya.thompson@example.com",
  loyaltyTier: "Silver",
  points: 1840,
  pointsToNextTier: 660,
  tierProgress: 74
};

export const customerOrders = [
  {
    id: "SO-8914",
    date: "2026-12-23",
    items: "Renewal Serum, Hydra-Creme",
    total: 122,
    pv: 99,
    status: "Processing"
  },
  {
    id: "SO-8901",
    date: "2026-12-14",
    items: "Daily Greens ×2",
    total: 116,
    pv: 94,
    status: "Shipped"
  },
  {
    id: "SO-8862",
    date: "2026-12-02",
    items: "Golden Body Oil, Lavender Home Mist",
    total: 78,
    pv: 64,
    status: "Delivered"
  },
  {
    id: "SO-8790",
    date: "2026-11-18",
    items: "Marine Collagen",
    total: 64,
    pv: 52,
    status: "Delivered"
  },
  {
    id: "SO-8744",
    date: "2026-11-03",
    items: "Renewal Serum ×2",
    total: 136,
    pv: 110,
    status: "Delivered"
  }
];

export const nextRefill = {
  productName: "Renewal Serum",
  price: 68,
  pv: 55,
  cadence: "Every 30 days",
  nextShipDate: "2027-01-03",
  paymentLabel: "Visa ending 4242 (demo)"
};

export const initialVerificationRequests = [
  {
    id: "VR-3001",
    partnerId: "PT-1042",
    name: "Jordan Ellis",
    country: "United States",
    idType: "Passport",
    submittedAt: "2026-12-20",
    status: "In review",
    documents: ["Government ID", "Proof of address", "Tax form"],
    note: "Documents received. Awaiting reviewer sign-off."
  },
  {
    id: "VR-3002",
    partnerId: "PT-1033",
    name: "Priya Shah",
    country: "United Kingdom",
    idType: "Driver's licence",
    submittedAt: "2026-12-22",
    status: "In review",
    documents: ["Government ID", "Proof of address", "Tax form"],
    note: ""
  },
  {
    id: "VR-3003",
    partnerId: "PT-1057",
    name: "Marcus Lee",
    country: "Canada",
    idType: "Passport",
    submittedAt: "2026-12-23",
    status: "In review",
    documents: ["Government ID", "Tax form"],
    note: ""
  },
  {
    id: "VR-3004",
    partnerId: "PT-1062",
    name: "Sofia Almeida",
    country: "Portugal",
    idType: "National ID",
    submittedAt: "2026-12-24",
    status: "In review",
    documents: ["Government ID", "Proof of address", "Tax form"],
    note: ""
  },
  {
    id: "VR-3005",
    partnerId: "PT-1074",
    name: "Ethan Brooks",
    country: "Australia",
    idType: "Driver's licence",
    submittedAt: "2026-12-18",
    status: "Approved",
    documents: ["Government ID", "Proof of address", "Tax form"],
    note: "Identity and tax details confirmed."
  },
  {
    id: "VR-3006",
    partnerId: "PT-1090",
    name: "Nadia Karim",
    country: "Germany",
    idType: "Passport",
    submittedAt: "2026-12-11",
    status: "Rejected",
    documents: ["Government ID", "Proof of address"],
    note: "Proof of address document was unreadable. Waiting for resubmission."
  }
];

export const initialWithdrawals = [
  {
    id: "WR-2046",
    partnerId: "PT-1090",
    partnerName: "Nadia Karim",
    amount: 260,
    method: "Bank transfer (demo)",
    requestedAt: "2026-12-15",
    status: "Paid (demo)"
  },
  {
    id: "WR-2045",
    partnerId: "PT-1074",
    partnerName: "Ethan Brooks",
    amount: 125,
    method: "PayPal (demo)",
    requestedAt: "2026-12-23",
    status: "Approved"
  },
  {
    id: "WR-2044",
    partnerId: "PT-1042",
    partnerName: "Jordan Ellis",
    amount: 75,
    method: "Bank transfer (demo)",
    requestedAt: "2026-12-22",
    status: "Rejected",
    note: "Account name does not match the verified profile (demo)."
  },
  {
    id: "WR-2043",
    partnerId: "PT-1062",
    partnerName: "Sofia Almeida",
    amount: 390,
    method: "Bank transfer (demo)",
    requestedAt: "2026-12-20",
    status: "Pending review"
  },
  {
    id: "WR-2042",
    partnerId: "PT-1057",
    partnerName: "Marcus Lee",
    amount: 210,
    method: "PayPal (demo)",
    requestedAt: "2026-12-19",
    status: "Pending review"
  },
  {
    id: "WR-2041",
    partnerId: "PT-1033",
    partnerName: "Priya Shah",
    amount: 480,
    method: "Bank transfer (demo)",
    requestedAt: "2026-12-18",
    status: "Pending review"
  },
  {
    id: "WR-2036",
    partnerId: "PT-1042",
    partnerName: "Jordan Ellis",
    amount: 150,
    method: "Solenne wallet credit",
    requestedAt: "2026-12-12",
    status: "Approved"
  },
  {
    id: "WR-2031",
    partnerId: "PT-1042",
    partnerName: "Jordan Ellis",
    amount: 320,
    method: "Bank transfer (demo)",
    requestedAt: "2026-12-02",
    status: "Paid (demo)"
  }
];

export const adminTopProducts = [
  { productId: "renewal-serum", units: 1240, volume: 84320 },
  { productId: "daily-greens", units: 980, volume: 56840 },
  { productId: "hydra-creme", units: 860, volume: 46440 },
  { productId: "marine-collagen", units: 640, volume: 40960 }
];
