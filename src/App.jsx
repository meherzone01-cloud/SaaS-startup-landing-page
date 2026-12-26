import SiteLayout from "./components/layouts/SiteLayout.jsx";
import AuthLayout from "./components/layouts/AuthLayout.jsx";
import DashboardLayout from "./components/layouts/DashboardLayout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import BusinessOpportunity from "./pages/BusinessOpportunity.jsx";
import HowItWorksPage from "./pages/HowItWorksPage.jsx";
import CompensationPlan from "./pages/CompensationPlan.jsx";
import Contact from "./pages/Contact.jsx";
import FaqPage from "./pages/FaqPage.jsx";
import Legal from "./pages/Legal.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CustomerOrders from "./pages/CustomerOrders.jsx";
import CustomerProfile from "./pages/CustomerProfile.jsx";
import DistributorPending from "./pages/DistributorPending.jsx";
import DistributorOverview from "./pages/DistributorOverview.jsx";
import DistributorProfile from "./pages/DistributorProfile.jsx";
import DistributorTeam from "./pages/DistributorTeam.jsx";
import DistributorReferrals from "./pages/DistributorReferrals.jsx";
import DistributorSales from "./pages/DistributorSales.jsx";
import DistributorCommissions from "./pages/DistributorCommissions.jsx";
import DistributorVerification from "./pages/DistributorVerification.jsx";
import DistributorWithdrawals from "./pages/DistributorWithdrawals.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminCustomers from "./pages/AdminCustomers.jsx";
import AdminDistributors from "./pages/AdminDistributors.jsx";
import AdminProducts from "./pages/AdminProducts.jsx";
import AdminOrders from "./pages/AdminOrders.jsx";
import AdminReports from "./pages/AdminReports.jsx";
import AdminCommissions from "./pages/AdminCommissions.jsx";
import AdminContent from "./pages/AdminContent.jsx";
import AdminVerification from "./pages/AdminVerification.jsx";
import AdminWithdrawals from "./pages/AdminWithdrawals.jsx";
import NotFound from "./pages/NotFound.jsx";
import { Router, useRouter } from "./router/Router.jsx";
import { DemoStoreProvider, useDemoStore } from "./state/DemoStore.jsx";

const withPortal = (portal, page) => (
  <DashboardLayout portal={portal}>{page}</DashboardLayout>
);

const sitePages = {
  "/about": <About />,
  "/products": <Products />,
  "/business-opportunity": <BusinessOpportunity />,
  "/how-it-works": <HowItWorksPage />,
  "/compensation-plan": <CompensationPlan />,
  "/contact": <Contact />,
  "/faq": <FaqPage />,
  "/privacy-policy": <Legal docKey="privacy" />,
  "/terms": <Legal docKey="terms" />,
  "/refund-policy": <Legal docKey="refunds" />,
  "/cart": <Cart />,
  "/checkout": <Checkout />
};

const customerPages = {
  "/dashboard": <Dashboard />,
  "/dashboard/orders": <CustomerOrders />,
  "/dashboard/profile": <CustomerProfile />
};

const distributorPages = {
  "/distributor": <DistributorOverview />,
  "/distributor/profile": <DistributorProfile />,
  "/distributor/team": <DistributorTeam />,
  "/distributor/referrals": <DistributorReferrals />,
  "/distributor/sales": <DistributorSales />,
  "/distributor/commissions": <DistributorCommissions />,
  "/distributor/verification": <DistributorVerification />,
  "/distributor/withdrawals": <DistributorWithdrawals />
};

const adminPages = {
  "/admin": <AdminDashboard />,
  "/admin/customers": <AdminCustomers />,
  "/admin/distributors": <AdminDistributors />,
  "/admin/products": <AdminProducts />,
  "/admin/orders": <AdminOrders />,
  "/admin/reports": <AdminReports />,
  "/admin/commissions": <AdminCommissions />,
  "/admin/withdrawals": <AdminWithdrawals />,
  "/admin/verification": <AdminVerification />,
  "/admin/content": <AdminContent />
};

const AppRoutes = () => {
  const { route } = useRouter();
  const { session } = useDemoStore();

  if (route === "/") {
    return (
      <SiteLayout>
        <Home />
      </SiteLayout>
    );
  }

  if (sitePages[route]) {
    return <SiteLayout>{sitePages[route]}</SiteLayout>;
  }

  const productMatch = route.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    return (
      <SiteLayout>
        <ProductDetail productId={decodeURIComponent(productMatch[1])} />
      </SiteLayout>
    );
  }

  if (route === "/signin") {
    return (
      <AuthLayout>
        <SignIn />
      </AuthLayout>
    );
  }

  if (route === "/signup" || route === "/register") {
    return (
      <AuthLayout>
        <SignUp />
      </AuthLayout>
    );
  }

  if (customerPages[route]) {
    if (session?.role !== "customer") {
      return (
        <AuthLayout>
          <SignIn requiredRole="customer" />
        </AuthLayout>
      );
    }
    return withPortal("customer", customerPages[route]);
  }

  if (distributorPages[route]) {
    if (session?.role !== "distributor") {
      return (
        <AuthLayout>
          <SignIn requiredRole="distributor" />
        </AuthLayout>
      );
    }
    if (session.status !== "Approved") {
      return <DistributorPending />;
    }
    return withPortal("distributor", distributorPages[route]);
  }

  if (route === "/admin/login") {
    if (session?.role === "admin") {
      return withPortal("admin", <AdminDashboard />);
    }
    return <AdminLogin />;
  }

  if (adminPages[route]) {
    if (session?.role !== "admin") {
      return <AdminLogin />;
    }
    return withPortal("admin", adminPages[route]);
  }

  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  );
};

const App = () => (
  <DemoStoreProvider>
    <Router>
      <AppRoutes />
    </Router>
  </DemoStoreProvider>
);

export default App;
