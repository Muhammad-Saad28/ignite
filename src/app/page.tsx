import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProduct from "@/components/FeaturedProduct";
import WhyIgnite from "@/components/WhyIgnite";
import HowItWorks from "@/components/HowItWorks";
import Applications from "@/components/Applications";
import BrandStory from "@/components/BrandStory";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5EBDD] text-[#111111]">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProduct />
        <WhyIgnite />
        <HowItWorks />
        <Applications />
        <BrandStory />
        <Reviews />
        <Faq />
      </main>
      <Footer />
      <CartDrawer />
      <CheckoutModal />
    </div>
  );
}
