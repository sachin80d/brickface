import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Financing from "@/components/Financing";
import CaseStudies from "@/components/CaseStudies";
import Team from "@/components/Team";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* Scroll 2: the rounded panel that rides up over the hero (serhant "Our Regions"). */}
        <Services />

        {/* Financing (ported from brickface.com) */}
        <Financing />

        {/* Case studies carousel (content from brickface.com/case-studies) */}
        <CaseStudies />

        {/* Meet Our Skilled Professionals (ported from brickface.com) */}
        <Team />

        {/* Why Choose Us (content from brickface.com) */}
        <WhyUs />

        {/* Contact — serhant "Get in Touch" layout; brickface.com "25% Off Welcome Offer" copy + hero quote form */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
