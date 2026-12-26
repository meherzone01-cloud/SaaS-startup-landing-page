const normalizeEmail = (email) => (email || "").trim().toLowerCase();

const toSessionUser = (role, account) => ({
  role,
  id: account.id,
  name: account.name,
  email: account.email,
  initials: account.initials,
  status: account.status,
  referralCode: account.referralCode,
  referralLink: account.referralLink,
  rank: account.rank,
  sponsorName: account.sponsorName
});

/**
 * Demo authentication boundary.
 * Components never compare passwords themselves. Swap the demo provider below for
 * Supabase Auth (signInWithPassword / signUp / signOut) and hydrate the same session
 * shape from the profiles table; the portal guards and dashboards do not need to change.
 */
export const demoAuthProvider = {
  signIn({ role, email, password, customers = [], distributors = [], admin = null }) {
    const normalized = normalizeEmail(email);

    if (!normalized || !password) {
      return { ok: false, error: "Enter your email address and password." };
    }

    if (role === "admin") {
      if (normalized === admin.email && password === admin.password) {
        return { ok: true, user: toSessionUser("admin", admin) };
      }
      return { ok: false, error: "Incorrect staff email or password." };
    }

    const directory = role === "customer" ? customers : distributors;
    const account = directory.find((item) => normalizeEmail(item.email) === normalized);

    if (!account || account.password !== password) {
      return {
        ok: false,
        error:
          role === "customer"
            ? "We couldn't find a customer account with those details."
            : "We couldn't find a distributor account with those details."
      };
    }

    if (role === "distributor" && account.status === "Rejected") {
      return {
        ok: false,
        error: "This partner application was not approved. Please contact partner support."
      };
    }

    return { ok: true, user: toSessionUser(role, account) };
  },

  signOut() {
    return { ok: true };
  }
};
