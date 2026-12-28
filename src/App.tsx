import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import KeyFacts from "@/components/KeyFacts";
import Gallery from "@/components/Gallery";
import Description from "@/components/Description";
import Location from "@/components/Location";
import Viewing from "@/components/Viewing";
import Footer from "@/components/Footer";

const App = () => (
  <>
    <a href="#main" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-md bg-accent px-4 py-3 font-semibold text-foreground transition-transform focus:translate-y-0">
      Skip to content
    </a>
    <Navbar />
    <main id="main">
      <Hero />
      <KeyFacts />
      <Gallery />
      <Description />
      <Location />
      <Viewing />
    </main>
    <Footer />
  </>
);

export default App;
