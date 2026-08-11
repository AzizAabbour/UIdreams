import DashboardHero from "./components/DashboardHero";
import Gallery from "./components/Gallery";
import About from "./components/About";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white overflow-x-hidden">
      {/* SVG Clip Path definitions for custom shapes */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <clipPath id="hero-cutout" clipPathUnits="objectBoundingBox">
            {/* Creates the elegant concave corner cutout at the top-left of the image */}
            <path d="M 0,0.35 C 0.18,0.35 0.32,0.22 0.32,0 L 1,0 L 1,1 L 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <main>
        <DashboardHero />
        <Gallery />
        <About />
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
