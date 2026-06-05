import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0f0f12] text-white selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Floating Header */}
      <Navbar />

      {/* Core Scrollytelling Visual Experience */}
      <ScrollyCanvas />

      {/* Grid Case Studies */}
      <Projects />

      {/* Contact & Footer */}
      <Footer />
    </main>
  );
}
