import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhatWeDo from "@/components/WhatWeDo";
import Programs from "@/components/Programs";
import Birthright from "@/components/Birthright";
import Gallery from "@/components/Gallery";
import WhyJoin from "@/components/WhyJoin";
import GlobalMacedonianGlobe from "@/components/GlobalMacedonianGlobe";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <WhatWeDo />
      <Programs />
      <Birthright />
      <Gallery />
      <WhyJoin />
      <GlobalMacedonianGlobe />
      <FinalCTA />
      <Footer />
    </main>
  );
}
