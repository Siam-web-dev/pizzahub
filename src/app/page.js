import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import CategoriesSection from "@/components/home/CategoriesSection";
import {
  HowItWorksSection,
  WhyChooseSection,
} from "@/components/home/InfoSections";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedMenu />
        <CategoriesSection />
        <WhyChooseSection />
        <HowItWorksSection />
      </main>
      <Footer />
    </div>
  );
}
