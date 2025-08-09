import Navbar from "@/components/ui/header";
import HomeSection from "@/components/ui/hero";
import FeaturesSection from "@/components/ui/features";
import ReviewsSection from "@/components/ui/review";
import PricingSection from "@/components/ui/price";
import Footer from "@/components/ui/footer";
export default function Home() {
  return (
   <>
    <Navbar/>
    <HomeSection />
    <FeaturesSection />
    <ReviewsSection/>
    <PricingSection />
    <Footer/>
   </>
  );
}
