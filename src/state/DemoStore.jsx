import { createContext, useContext, useRef, useState } from "react";
import { products as seedProducts } from "../data/catalog.js";
import {
  commissionLedger as initialCommissionLedger,
  demoDistributor,
  initialWithdrawals
} from "../data/portal.js";
import {
  adminAccount,
  contactSubjects,
  defaultCommissionRates,
  REFERRAL_BASE,
  seedContactMessages,
  seedCustomers,
  seedDistributors,
  seedOrders,
  seedSiteContent,
  seedVerificationRequests
} from "../data/operations.js";
import { demoAuthProvider } from "../services/authService.js";
import { getInitials, monthYearLabel, slugify, todayISO } from "../lib/format.js";

const DemoStoreContext = createContext(null);

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const FREE_SHIPPING_FROM = 75;
const SHIPPING_FEE = 6;

const toAmount = (value) => {
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0 ? Number(numeric.toFixed(2)) : 0;
};

const normalizeProduct = (product) => ({
  ...product,
  name: String(product.name || "").trim(),
  category: product.category || "Health & Wellness",
  price: toAmount(product.price),
  pv: toAmount(product.pv),
  size: String(product.size || "").trim(),
  description: String(product.description || "").trim(),
  highlights: Array.isArray(product.highlights)
    ? product.highlights.filter(Boolean)
    : String(product.highlights || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
  ingredients: String(product.ingredients || "").trim(),
  howToUse: String(product.howToUse || "").trim(),
  image: product.image || "/images/hero-collection.png",
  active: product.active !== false
});

const customerSession = (customer) => ({
  role: "customer",
  id: customer.id,
  name: customer.name,
  email: customer.email,
  initials: customer.initials
});

const distributorSession = (distributor) => ({
  role: "distributor",
  id: distributor.id,
  name: distributor.name,
  email: distributor.email,
  initials: distributor.initials,
  status: distributor.status,
  rank: distributor.rank,
  referralCode: distributor.referralCode,
  referralLink: distributor.referralLink,
  sponsorName: distributor.sponsorName
});

export const DemoStoreProvider = ({ children }) => {
  const [products, setProducts] = useState(() => seedProducts.map(normalizeProduct));
  const [cart, setCart] = useState({});
  const [customers, setCustomers] = useState(seedCustomers);
  const [distributors, setDistributors] = useState(seedDistributors);
  const [orders, setOrders] = useState(seedOrders);
  const [commissionLedger, setCommissionLedger] = useState(initialCommissionLedger);
  const [commissionRates, setCommissionRates] = useState(defaultCommissionRates);
  const [verificationRequests, setVerificationRequests] = useState(seedVerificationRequests);
  const [withdrawals, setWithdrawals] = useState(initialWithdrawals);
  const [distributorBalance, setDistributorBalance] = useState(842.5);
  const [siteContent, setSiteContent] = useState(seedSiteContent);
  const [contactMessages, setContactMessages] = useState(seedContactMessages);
  const [session, setSession] = useState(null);

  const counters = useRef({
    order: 8931,
    commission: 1085,
    customer: 1031,
    distributor: 1128,
    verification: 3009,
    withdrawal: 2047,
    message: 1004
  });

  const activePartner =
    session?.role === "distributor"
      ? distributors.find((entry) => entry.id === session.id) || { ...demoDistributor }
      : distributors.find((entry) => entry.id === demoDistributor.id) || demoDistributor;

  const balanceOwnerId =
    session?.role === "distributor" ? session.id : demoDistributor.id;

  const activeProducts = products.filter((product) => product.active !== false);

  const cartItems = Object.entries(cart)
    .map(([id, quantity]) => {
      const product = products.find((entry) => entry.id === id);
      if (!product || quantity <= 0) {
        return null;
      }
      return {
        ...product,
        quantity,
        lineTotal: Number((product.price * quantity).toFixed(2)),
        linePV: product.pv * quantity
      };
    })
    .filter(Boolean);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = Number(cartItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2));
  const cartPV = cartItems.reduce((sum, item) => sum + item.linePV, 0);
  const cartShipping =
    cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const cartTotal = Number((cartSubtotal + cartShipping).toFixed(2));

  const partnerWithdrawals = withdrawals.filter(
    (request) => request.partnerId === activePartner.id
  );

  const partnerVerification =
    verificationRequests.find((request) => request.partnerId === activePartner.id) || {
      id: "VR-new",
      partnerId: activePartner.id,
      name: activePartner.name || demoDistributor.name,
      country: activePartner.country || "Not provided",
      idType: "Passport",
      submittedAt: todayISO(),
      status: "Not submitted",
      documents: ["Government ID", "Proof of address", "Tax form"],
      note: "Complete your verification to unlock withdrawal requests."
    };

  const commissionPlan = [
    { key: "personal", label: "Personal sales", rate: `${commissionRates.personal}%` },
    ...commissionRates.levels.map((rate, index) => ({
      key: `level-${index + 1}`,
      label: `Level ${index + 1}`,
      rate: `${rate}%`
    }))
  ];

  const unreadMessages = contactMessages.filter((message) => !message.read).length;

  // ---------------------------------------------------------------- cart
  const addToCart = (id, quantity = 1) => {
    const product = activeProducts.find((entry) => entry.id === id);
    if (!product) {
      return;
    }
    const increment = Math.max(1, Math.floor(Number(quantity) || 1));
    setCart((prev) => ({
      ...prev,
      [id]: Math.min((prev[id] || 0) + increment, 99)
    }));
  };

  const setCartQuantity = (id, quantity) => {
    const next = Math.floor(Number(quantity) || 0);
    setCart((prev) => {
      if (next <= 0) {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: Math.min(next, 99) };
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const clearCart = () => setCart({});

  // ---------------------------------------------------------------- products
  const addProduct = (data) => {
    const normalized = normalizeProduct(data);
    if (!normalized.name || !normalized.size || !normalized.description) {
      return { ok: false, error: "Name, size, and description are required." };
    }
    if (normalized.price <= 0 || normalized.pv <= 0) {
      return { ok: false, error: "Price and Product Volume must be greater than zero." };
    }
    const baseId = slugify(normalized.name) || `product-${Date.now()}`;
    let id = baseId;
    let suffix = 2;
    while (products.some((product) => product.id === id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    setProducts((prev) => [...prev, { ...normalized, id }]);
    return { ok: true, id };
  };

  const updateProduct = (id, patch) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? normalizeProduct({ ...product, ...patch, id }) : product
      )
    );
    return { ok: true };
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
    removeFromCart(id);
    return { ok: true };
  };

  // ---------------------------------------------------------------- auth
  const signIn = ({ role, email, password }) => {
    const result = demoAuthProvider.signIn({
      role,
      email,
      password,
      customers,
      distributors,
      admin: adminAccount
    });
    if (!result.ok) {
      return result;
    }
    setSession(result.user);
    return result;
  };

  const signOut = () => {
    demoAuthProvider.signOut();
    setSession(null);
  };

  const emailInUse = (email) =>
    customers.some((customer) => customer.email.toLowerCase() === email) ||
    distributors.some((distributor) => distributor.email.toLowerCase() === email) ||
    adminAccount.email.toLowerCase() === email;

  const registerCustomer = ({ name, email, password, phone = "" }) => {
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (cleanName.length < 2) {
      return { ok: false, error: "Enter your full name." };
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (String(password || "").length < 8) {
      return { ok: false, error: "Use a password with at least 8 characters." };
    }
    if (emailInUse(cleanEmail)) {
      return { ok: false, error: "An account already exists with this email address." };
    }
    const id = `SC-${counters.current.customer++}`;
    const customer = {
      id,
      name: cleanName,
      email: cleanEmail,
      password,
      phone: String(phone || "").trim(),
      address: "",
      city: "",
      postal: "",
      country: "United States",
      loyaltyTier: "Bronze",
      points: 0,
      pointsToNextTier: 2500,
      tierProgress: 0,
      joined: todayISO(),
      status: "Active",
      initials: getInitials(cleanName)
    };
    setCustomers((prev) => [customer, ...prev]);
    setSession(customerSession(customer));
    return { ok: true, customer };
  };

  const registerDistributor = ({ name, email, password, country, sponsorCode }) => {
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanCode = String(sponsorCode || "").trim().toUpperCase();
    if (cleanName.length < 2) {
      return { ok: false, error: "Enter your full name." };
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (String(password || "").length < 8) {
      return { ok: false, error: "Use a password with at least 8 characters." };
    }
    if (emailInUse(cleanEmail)) {
      return { ok: false, error: "An account already exists with this email address." };
    }
    const sponsor = cleanCode
      ? distributors.find(
          (entry) => entry.referralCode.toUpperCase() === cleanCode && entry.status === "Approved"
        )
      : null;
    if (cleanCode && !sponsor) {
      return { ok: false, error: "That sponsor referral code was not recognised." };
    }

    const id = `PT-${counters.current.distributor++}`;
    const shortId = id.slice(-4);
    const slug = `${slugify(cleanName) || "partner"}-${shortId}`;
    const firstName = cleanName.split(/\s+/)[0].toUpperCase();
    const distributor = {
      id,
      name: cleanName,
      email: cleanEmail,
      password,
      phone: "",
      address: "",
      city: "",
      postal: "",
      country: country || "United States",
      sponsorId: sponsor ? sponsor.id : null,
      sponsorName: sponsor ? sponsor.name : "Solenne House",
      rank: "New partner",
      status: "Pending approval",
      joined: monthYearLabel(todayISO()),
      appliedAt: todayISO(),
      personalVolume: 0,
      teamVolume: 0,
      slug,
      referralCode: `${firstName}-${shortId}`,
      referralLink: `${REFERRAL_BASE}/${slug}`,
      bio: "",
      initials: getInitials(cleanName)
    };
    const verification = {
      id: `VR-${counters.current.verification++}`,
      partnerId: id,
      name: cleanName,
      country: distributor.country,
      idType: "Passport",
      submittedAt: todayISO(),
      status: "Not submitted",
      documents: ["Government ID", "Proof of address", "Tax form"],
      note: "Awaiting distributor verification submission."
    };
    setDistributors((prev) => [...prev, distributor]);
    setVerificationRequests((prev) => [verification, ...prev]);
    setSession(distributorSession(distributor));
    return { ok: true, distributor };
  };

  // ---------------------------------------------------------------- customers / distributors admin
  const updateCustomer = (id, patch) => {
    const allowed = ["name", "phone", "address", "city", "postal", "country"];
    const clean = Object.fromEntries(
      Object.entries(patch).filter(([key]) => allowed.includes(key))
    );
    if (clean.name !== undefined) {
      clean.name = String(clean.name).trim();
      if (clean.name.length < 2) {
        return { ok: false, error: "Name is too short." };
      }
      clean.initials = getInitials(clean.name);
    }
    setCustomers((prev) =>
      prev.map((customer) => (customer.id === id ? { ...customer, ...clean } : customer))
    );
    if (session?.role === "customer" && session.id === id) {
      setSession((prev) => ({ ...prev, ...(clean.name ? { name: clean.name, initials: clean.initials } : {}) }));
    }
    return { ok: true };
  };

  const updateCustomerStatus = (id, status) => {
    setCustomers((prev) =>
      prev.map((customer) => (customer.id === id ? { ...customer, status } : customer))
    );
  };

  const updateDistributor = (id, patch) => {
    const allowed = ["name", "phone", "address", "city", "postal", "country", "bio"];
    const clean = Object.fromEntries(
      Object.entries(patch).filter(([key]) => allowed.includes(key))
    );
    if (clean.name !== undefined) {
      clean.name = String(clean.name).trim();
      if (clean.name.length < 2) {
        return { ok: false, error: "Name is too short." };
      }
      clean.initials = getInitials(clean.name);
    }
    setDistributors((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, ...clean } : entry))
    );
    if (session?.role === "distributor" && session.id === id) {
      setSession((prev) => ({ ...prev, ...(clean.name ? { name: clean.name, initials: clean.initials } : {}) }));
    }
    return { ok: true };
  };

  const updateDistributorStatus = (id, status) => {
    setDistributors((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, status, reviewedAt: todayISO() } : entry
      )
    );
    if (session?.role === "distributor" && session.id === id) {
      setSession((prev) => ({ ...prev, status }));
    }
    return { ok: true };
  };

  // ---------------------------------------------------------------- orders
  const placeOrder = ({ delivery, referralCode = "", customerId = null }) => {
    if (!cartItems.length) {
      return { ok: false, error: "Your cart is empty." };
    }
    const cleanDelivery = {
      name: String(delivery?.name || "").trim(),
      email: String(delivery?.email || "").trim().toLowerCase(),
      phone: String(delivery?.phone || "").trim(),
      address: String(delivery?.address || "").trim(),
      city: String(delivery?.city || "").trim(),
      postal: String(delivery?.postal || "").trim(),
      country: String(delivery?.country || "").trim()
    };
    if (cleanDelivery.name.length < 2) {
      return { ok: false, error: "Enter the recipient's full name." };
    }
    if (!EMAIL_PATTERN.test(cleanDelivery.email)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (!cleanDelivery.address || !cleanDelivery.city || !cleanDelivery.postal || !cleanDelivery.country) {
      return { ok: false, error: "Enter a complete delivery address." };
    }

    const cleanCode = String(referralCode || "").trim().toUpperCase();
    const distributor = cleanCode
      ? distributors.find(
          (entry) => entry.referralCode.toUpperCase() === cleanCode && entry.status === "Approved"
        )
      : null;
    if (cleanCode && !distributor) {
      return { ok: false, error: "That referral code was not recognised. Clear it or use JORDAN-WELLNESS." };
    }

    const date = todayISO();
    const id = `SO-${counters.current.order++}`;
    const attributedCustomerId =
      session?.role === "customer" ? session.id : customerId || null;
    const customerName =
      session?.role === "customer" ? session.name : cleanDelivery.name;

    const order = {
      id,
      date,
      customerId: attributedCustomerId,
      customerName,
      status: "Processing",
      channel: distributor ? "Referral link" : "Storefront",
      distributorId: distributor ? distributor.id : null,
      distributorName: distributor ? distributor.name : null,
      referralCode: distributor ? distributor.referralCode : null,
      delivery: cleanDelivery,
      items: cartItems.map((item) => ({
        productId: item.id,
        name: item.name,
        category: item.category,
        qty: item.quantity,
        price: item.price,
        pv: item.pv,
        image: item.image
      })),
      subtotal: cartSubtotal,
      shipping: cartShipping,
      total: cartTotal,
      pv: cartPV
    };

    let commission = null;
    if (distributor) {
      const rate = Number(commissionRates.personal) || 0;
      commission = {
        id: `CM-${counters.current.commission++}`,
        date,
        orderId: id,
        source: `${customerName} · ${order.items
          .map((item) => `${item.name} ×${item.qty}`)
          .join(", ")}`,
        level: "Personal",
        volume: order.pv,
        rateLabel: `${rate}%`,
        rate,
        distributorId: distributor.id,
        amount: Number(((order.pv * rate) / 100).toFixed(2)),
        status: "Pending clearance"
      };
      // Eligibility is strictly order.pv — product volume only. Nothing here is tied to
      // registration, enrolment, or recruitment.
      setCommissionLedger((prev) => [commission, ...prev]);
    }

    setOrders((prev) => [order, ...prev]);

    if (attributedCustomerId) {
      setCustomers((prev) =>
        prev.map((customer) =>
          customer.id === attributedCustomerId
            ? { ...customer, points: customer.points + Math.round(order.pv) }
            : customer
        )
      );
    }

    setCart({});
    return { ok: true, order, commission };
  };

  const updateOrderStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
    if (status === "Cancelled") {
      setCommissionLedger((prev) =>
        prev.map((entry) => (entry.orderId === id ? { ...entry, status: "Void" } : entry))
      );
    }
    if (status === "Delivered") {
      setCommissionLedger((prev) =>
        prev.map((entry) =>
          entry.orderId === id && entry.status === "Pending clearance"
            ? { ...entry, status: "Approved" }
            : entry
        )
      );
    }
  };

  // ---------------------------------------------------------------- commissions
  const updateCommissionRates = (next) => {
    const personal = Number(next.personal);
    const levels = (next.levels || []).map(Number);
    const all = [personal, ...levels];
    if (
      all.length !== 6 ||
      all.some((value) => !Number.isFinite(value) || value < 0 || value > 100)
    ) {
      return { ok: false, error: "Enter percentages between 0 and 100 for every level." };
    }
    setCommissionRates({
      personal: Number(personal.toFixed(2)),
      levels: levels.map((value) => Number(value.toFixed(2)))
    });
    return { ok: true };
  };

  const resetCommissionRates = () => setCommissionRates(defaultCommissionRates);

  // ---------------------------------------------------------------- verification / withdrawals
  const submitVerification = ({ legalName, country, idType }) => {
    const partnerId = activePartner.id;
    const note = "Packet submitted by distributor. Awaiting reviewer sign-off.";
    const existing = verificationRequests.find((request) => request.partnerId === partnerId);
    if (existing) {
      setVerificationRequests((prev) =>
        prev.map((request) =>
          request.partnerId === partnerId
            ? {
                ...request,
                name: legalName,
                country,
                idType,
                submittedAt: todayISO(),
                status: "In review",
                note
              }
            : request
        )
      );
      return;
    }
    const id = `VR-${counters.current.verification++}`;
    setVerificationRequests((prev) => [
      {
        id,
        partnerId,
        name: legalName,
        country,
        idType,
        submittedAt: todayISO(),
        status: "In review",
        documents: ["Government ID", "Proof of address", "Tax form"],
        note
      },
      ...prev
    ]);
  };

  const updateVerificationStatus = (id, status) => {
    setVerificationRequests((prev) =>
      prev.map((request) => {
        if (request.id !== id) {
          return request;
        }
        if (status === "Approved") {
          return { ...request, status, note: "Identity and tax details confirmed (demo)." };
        }
        if (status === "Rejected") {
          return {
            ...request,
            status,
            note: "Documents need attention. Please resubmit in the distributor workspace."
          };
        }
        return { ...request, status };
      })
    );
  };

  const requestWithdrawal = ({ amount, method }) => {
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return { ok: false, error: "Enter a valid withdrawal amount." };
    }

    const roundedAmount = Number(numericAmount.toFixed(2));

    if (roundedAmount < 50) {
      return { ok: false, error: "The minimum demo withdrawal is $50.00." };
    }

    if (roundedAmount > distributorBalance) {
      return { ok: false, error: "Amount exceeds your available demo balance." };
    }

    const request = {
      id: `WR-${counters.current.withdrawal++}`,
      partnerId: activePartner.id,
      partnerName: activePartner.name,
      amount: roundedAmount,
      method,
      requestedAt: todayISO(),
      status: "Pending review"
    };

    setWithdrawals((prev) => [request, ...prev]);
    setDistributorBalance((prev) => Number((prev - roundedAmount).toFixed(2)));
    return { ok: true, request };
  };

  const updateWithdrawalStatus = (id, status) => {
    const target = withdrawals.find((request) => request.id === id);
    if (!target || target.status === status) {
      return;
    }

    setWithdrawals((prev) =>
      prev.map((request) => {
        if (request.id !== id) {
          return request;
        }
        if (status === "Rejected") {
          return {
            ...request,
            status,
            note: "Rejected in demo admin review. Amount returned to balance."
          };
        }
        return { ...request, status, note: "" };
      })
    );

    if (status === "Rejected" && target.partnerId === balanceOwnerId) {
      setDistributorBalance((prev) => Number((prev + target.amount).toFixed(2)));
    }
  };

  // ---------------------------------------------------------------- site content
  const updateSiteContent = (patch) => {
    const allowed = Object.keys(seedSiteContent);
    const clean = Object.fromEntries(
      Object.entries(patch).filter(([key]) => allowed.includes(key))
    );
    setSiteContent((prev) => ({ ...prev, ...clean }));
    return { ok: true };
  };

  const resetSiteContent = () => setSiteContent(seedSiteContent);

  // ---------------------------------------------------------------- contact messages
  const submitContactMessage = ({ name, email, subject, message }) => {
    const clean = {
      name: String(name || "").trim(),
      email: String(email || "").trim().toLowerCase(),
      subject: contactSubjects.includes(subject) ? subject : contactSubjects[0],
      message: String(message || "").trim()
    };
    if (clean.name.length < 2) {
      return { ok: false, error: "Enter your name." };
    }
    if (!EMAIL_PATTERN.test(clean.email)) {
      return { ok: false, error: "Enter a valid email address." };
    }
    if (clean.message.length < 10) {
      return { ok: false, error: "Please add a few more details to your message." };
    }
    const entry = {
      id: `MSG-${counters.current.message++}`,
      ...clean,
      date: todayISO(),
      read: false
    };
    setContactMessages((prev) => [entry, ...prev]);
    return { ok: true, message: entry };
  };

  const markMessageRead = (id, read = true) => {
    setContactMessages((prev) =>
      prev.map((message) => (message.id === id ? { ...message, read } : message))
    );
  };

  const deleteMessage = (id) => {
    setContactMessages((prev) => prev.filter((message) => message.id !== id));
  };

  return (
    <DemoStoreContext.Provider
      value={{
        products,
        activeProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        cartItems,
        cartCount,
        cartSubtotal,
        cartPV,
        cartShipping,
        cartTotal,
        addToCart,
        setCartQuantity,
        removeFromCart,
        clearCart,
        customers,
        registerCustomer,
        updateCustomer,
        updateCustomerStatus,
        distributors,
        registerDistributor,
        updateDistributor,
        updateDistributorStatus,
        activePartner,
        session,
        signIn,
        signOut,
        orders,
        placeOrder,
        updateOrderStatus,
        commissionLedger,
        commissionRates,
        commissionPlan,
        updateCommissionRates,
        resetCommissionRates,
        verificationRequests,
        updateVerificationStatus,
        submitVerification,
        partnerVerification,
        withdrawals,
        partnerWithdrawals,
        distributorBalance,
        requestWithdrawal,
        updateWithdrawalStatus,
        siteContent,
        updateSiteContent,
        resetSiteContent,
        contactMessages,
        unreadMessages,
        submitContactMessage,
        markMessageRead,
        deleteMessage
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
};

export const useDemoStore = () => {
  const context = useContext(DemoStoreContext);
  if (!context) {
    throw new Error("useDemoStore must be used inside DemoStoreProvider");
  }
  return context;
};
