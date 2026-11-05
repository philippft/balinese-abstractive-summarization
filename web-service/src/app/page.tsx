import CtaBanner from "@/components/CtaBanner";
import DemoSection from "@/components/DemoSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Splash from "@/components/Splash";
import WhySection from "@/components/WhySection";

export default function Home() {
  return (
    <>
      <Splash />
      <Navbar />
      <Hero />
      <DemoSection />
      <WhySection />
      <HowItWorks />
      <CtaBanner />
      <Footer />
    </>
  );
}
