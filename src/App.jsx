import SiteLayout from "./components/layouts/SiteLayout.jsx";
import AuthLayout from "./components/layouts/AuthLayout.jsx";
import DashboardLayout from "./components/layouts/DashboardLayout.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DistributorOverview from "./pages/DistributorOverview.jsx";
import DistributorReferrals from "./pages/DistributorReferrals.jsx";
import DistributorCommissions from "./pages/DistributorCommissions.jsx";
import DistributorVerification from "./pages/DistributorVerification.jsx";
import DistributorWithdrawals from "./pages/DistributorWithdrawals.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminVerification from "./pages/AdminVerification.jsx";
import AdminWithdrawals from "./pages/AdminWithdrawals.jsx";
import NotFound from "./pages/NotFound.jsx";
import { Router, useRouter } from "./router/Router.jsx";
import { DemoStoreProvider } from "./state/DemoStore.jsx";

const withPortal = (portal, page) => (
  <DashboardLayout portal={portal}>{page}</DashboardLayout>
);

const AppRoutes = () => {
  const { route } = useRouter();

  if (route === "/") {
    return (
      <SiteLayout>
        <Home />
      </SiteLayout>
    );
  }

  if (route === "/products") {
    return (
      <SiteLayout>
        <Products />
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

  if (route === "/signup") {
    return (
      <AuthLayout>
        <SignUp />
      </AuthLayout>
    );
  }

  if (route === "/dashboard") {
    return withPortal("customer", <Dashboard />);
  }

  if (route === "/distributor") {
    return withPortal("distributor", <DistributorOverview />);
  }

  if (route === "/distributor/referrals") {
    return withPortal("distributor", <DistributorReferrals />);
  }

  if (route === "/distributor/commissions") {
    return withPortal("distributor", <DistributorCommissions />);
  }

  if (route === "/distributor/verification") {
    return withPortal("distributor", <DistributorVerification />);
  }

  if (route === "/distributor/withdrawals") {
    return withPortal("distributor", <DistributorWithdrawals />);
  }

  if (route === "/admin") {
    return withPortal("admin", <AdminDashboard />);
  }

  if (route === "/admin/verification") {
    return withPortal("admin", <AdminVerification />);
  }

  if (route === "/admin/withdrawals") {
    return withPortal("admin", <AdminWithdrawals />);
  }

  return <NotFound />;
};

const App = () => (
  <DemoStoreProvider>
    <Router>
      <AppRoutes />
    </Router>
  </DemoStoreProvider>
);

export default App;
