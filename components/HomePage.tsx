import type { ReactNode } from "react";
import Navbar from "@/components/sections/Navbar";
import TripPlannerForm from "@/components/sections/TripPlannerForm";
import Hero from "@/components/sections/Hero";
import SolutionsSection from "@/components/sections/SolutionsSection";
import MyTripSection from "@/components/sections/MyTripSection";
// import RutaPassSection from "@/components/sections/RutaPassSection"; // oculto hasta desarrollarlo (roadmap)
import FeaturedDestinations from "@/components/sections/FeaturedDestinations";
// import PricingSection from "@/components/sections/PricingSection"; // oculto hasta desarrollarlo (roadmap)
// import RutaMarketSection from "@/components/sections/RutaMarketSection"; // oculto hasta desarrollarlo (roadmap)
import RutaLivingPromo from "@/components/sections/RutaLivingPromo";
import BlogPreviewSection from "@/components/sections/BlogPreviewSection";
import B2BBanner from "@/components/sections/B2BBanner";
import Footer from "@/components/sections/Footer";

// import Features from "@/components/sections/Features";
// import Editorial from "@/components/sections/Editorial";
// import BrazilTeaser from "@/components/sections/BrazilTeaser";
// import Regions from "@/components/sections/Regions";
// import DestinationsGrid from "@/components/sections/DestinationsGrid";
// import Routes from "@/components/sections/Routes";
// import Budget from "@/components/sections/Budget";
// import Living from "@/components/sections/Living";
// import Logistics from "@/components/sections/Logistics";
// import Plan from "@/components/sections/Plan";

export default function HomePage({ origin, intro }: { origin?: string; intro?: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero waveFill={intro ? "#064E3B" : undefined}>
          <TripPlannerForm defaultOrigin={origin} />
        </Hero>
        {intro}
        <SolutionsSection />
        <MyTripSection />
        {/* <RutaPassSection /> oculto hasta desarrollarlo (roadmap) */}
        <FeaturedDestinations />
        {/* <PricingSection /> oculto hasta desarrollarlo (roadmap) */}
        {/* <RutaMarketSection /> oculto hasta desarrollarlo (roadmap) */}
        <RutaLivingPromo />
        <BlogPreviewSection />
        <B2BBanner />
      </main>
      <Footer />
    </>
  );
}
