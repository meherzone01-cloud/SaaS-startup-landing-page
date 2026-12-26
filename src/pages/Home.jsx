import Hero from "../components/sections/Hero.jsx";
import Trusted from "../components/sections/Trusted.jsx";
import Intro from "../components/sections/Intro.jsx";
import FeaturedProducts from "../components/sections/FeaturedProducts.jsx";
import Features from "../components/sections/Features.jsx";
import Opportunity from "../components/sections/Opportunity.jsx";
import Integrations from "../components/sections/Integrations.jsx";
import HowItWorks from "../components/sections/HowItWorks.jsx";
import Pricing from "../components/sections/Pricing.jsx";
import Testimonials from "../components/sections/Testimonials.jsx";
import FAQ from "../components/sections/FAQ.jsx";
import ContactStrip from "../components/sections/ContactStrip.jsx";
import CTA from "../components/sections/CTA.jsx";

const Home = () => (
  <>
    <Hero />
    <Trusted />
    <Intro />
    <FeaturedProducts />
    <Features />
    <Opportunity />
    <HowItWorks />
    <Integrations />
    <Pricing />
    <Testimonials />
    <FAQ />
    <ContactStrip />
    <CTA />
  </>
);

export default Home;
