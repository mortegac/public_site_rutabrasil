import Navbar from "@/components/sections/Navbar";
import TripPlannerForm from "@/components/sections/TripPlannerForm";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import FeaturedDestinations from "@/components/sections/FeaturedDestinations";
import Editorial from "@/components/sections/Editorial";
import BrazilTeaser from "@/components/sections/BrazilTeaser";
import Regions from "@/components/sections/Regions";
import DestinationsGrid from "@/components/sections/DestinationsGrid";
import Routes from "@/components/sections/Routes";
import Budget from "@/components/sections/Budget";
import Living from "@/components/sections/Living";
import Logistics from "@/components/sections/Logistics";
import Plan from "@/components/sections/Plan";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero>
          <TripPlannerForm />
        </Hero>
        <Features />
        <FeaturedDestinations />
        <Editorial />
        <BrazilTeaser />
        <Regions />
        <DestinationsGrid />
        <Routes />
        <Budget />
        <Living />
        <Logistics />
        <Plan />
      </main>
      <Footer />
    </>
  );
}
