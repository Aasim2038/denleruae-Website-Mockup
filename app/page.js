import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import WhatsAppBtn from "../components/WhatsAppBtn"; // <-- Import kiya

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <Features />
      <Products />
      <Testimonials />
      <FAQ />
      <Footer />
      <WhatsAppBtn /> {/* <-- Yaha laga diya sabse end me */}
    </main>
  );
}