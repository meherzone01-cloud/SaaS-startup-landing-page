import Button from "../components/ui/Button.jsx";
import Container from "../components/ui/Container.jsx";
import { RouteLink } from "../router/Router.jsx";

const NotFound = () => (
  <section className="py-24">
    <Container>
      <div className="mx-auto max-w-xl rounded-2xl border border-base-200 bg-white p-10 text-center shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">404</p>
        <h1 className="mt-4 font-display text-3xl font-semibold text-base-900">Page not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-base-600">
          The page you are looking for isn&apos;t part of the Solenne demo. Try one of these
          instead:
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button as={RouteLink} to="/">
            Back to home
          </Button>
          <Button as={RouteLink} to="/products" variant="secondary">
            Browse products
          </Button>
          <Button as={RouteLink} to="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>
    </Container>
  </section>
);

export default NotFound;
