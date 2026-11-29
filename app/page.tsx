import Navbar from "@/components/sections/Navbar";
import TripPlannerForm from "@/components/sections/TripPlannerForm";
import Hero from "@/components/sections/Hero";
import SolutionsSection from "@/components/sections/SolutionsSection";
import MyTripSection from "@/components/sections/MyTripSection";
import RutaPassSection from "@/components/sections/RutaPassSection";
import DestinationsShowcase from "@/components/sections/DestinationsShowcase";
import PricingSection from "@/components/sections/PricingSection";
import RutaMarketSection from "@/components/sections/RutaMarketSection";
import RutaLivingPromo from "@/components/sections/RutaLivingPromo";
import BlogPreviewSection from "@/components/sections/BlogPreviewSection";
import B2BBanner from "@/components/sections/B2BBanner";
import Footer from "@/components/sections/Footer";

// import Features from "@/components/sections/Features";
// import FeaturedDestinations from "@/components/sections/FeaturedDestinations";
// import Editorial from "@/components/sections/Editorial";
// import BrazilTeaser from "@/components/sections/BrazilTeaser";
// import Regions from "@/components/sections/Regions";
// import DestinationsGrid from "@/components/sections/DestinationsGrid";
// import Routes from "@/components/sections/Routes";
// import Budget from "@/components/sections/Budget";
// import Living from "@/components/sections/Living";
// import Logistics from "@/components/sections/Logistics";
// import Plan from "@/components/sections/Plan";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero>
          <TripPlannerForm />
        </Hero>
        <SolutionsSection />
        <MyTripSection />
        <RutaPassSection />
        <DestinationsShowcase />
        <PricingSection />
        <RutaMarketSection />
        <RutaLivingPromo />
        <BlogPreviewSection />
        <B2BBanner />
      </main>
      <Footer />
    </>
  );
}
