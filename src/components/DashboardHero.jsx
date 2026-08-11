import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Menu, X, Sparkles, ArrowRight } from "lucide-react";
import { navLinks, properties } from "../data/properties";
import PropertyCard from "./PropertyCard";

const DashboardHero = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <section className="relative min-h-screen pt-6 pb-12 lg:pt-10 lg:pb-16 flex flex-col justify-center bg-grid overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,106,0,0.06)_0%,transparent_70%)] rounded-full pointer-events-none animate-ambient" />
      <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,106,0,0.04)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <div className="max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Outer Premium Dashboard Frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-dark-bg border border-white/10 rounded-[28px] lg:rounded-[36px] overflow-hidden shadow-[0_0_50px_rgba(255,106,0,0.06)] p-6 sm:p-8 lg:p-10"
        >
          
          {/* Subtle Orange Outline Glow */}
          <div className="absolute inset-0 border border-accent/20 rounded-[28px] lg:rounded-[36px] pointer-events-none opacity-40" />

          {/* 1. Integrated Navbar */}
          <header className="flex items-center justify-between pb-8 lg:pb-12 border-b border-white/5">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group">
              <Sparkles
                size={22}
                className="text-accent transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,106,0,0.6)]"
                aria-hidden="true"
              />
              <span className="text-xl font-bold tracking-wider" style={{ fontFamily: "var(--font-heading)" }}>
                LUMORA
              </span>
            </a>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-300 relative group tracking-wide"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full rounded-full" />
                </a>
              ))}
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3">
              <button
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full border border-white/10 hover:border-white/20 transition-colors duration-300"
                aria-label="Notifications"
              >
                <Bell size={15} className="text-text-secondary" />
              </button>
              
              <button
                className="hidden sm:block w-9 h-9 rounded-full bg-gradient-to-br from-accent to-accent-secondary overflow-hidden shrink-0"
                aria-label="Profile"
              >
                <div className="w-full h-full flex items-center justify-center text-white text-xs font-semibold">
                  L
                </div>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full border border-white/10"
                aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              >
                {isMobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </header>

          {/* 2. Hero Middle Area (Text + Cutout Image) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-8 lg:py-12 items-center">
            
            {/* Left Column (Content) */}
            <div className="lg:col-span-5 flex flex-col items-start z-10">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-[clamp(2.2rem,5vw,4.5rem)] font-extrabold leading-[1.0] tracking-tight mb-6 uppercase text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Homes Made <br />
                For Today
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-text-secondary text-sm sm:text-base leading-relaxed max-w-sm mb-8"
              >
                Modern living spaces designed with light, openness, and comfort in mind.
              </motion.p>

              <motion.a
                href="#properties"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 0 25px rgba(255,106,0,0.35)",
                }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 bg-accent hover:bg-accent-secondary text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 text-xs sm:text-sm tracking-wide"
              >
                Explore Homes
                <ArrowRight size={16} />
              </motion.a>
            </div>

            {/* Right Column (Hero Image with Cutout) */}
            <div className="lg:col-span-7 w-full relative">
              {/* Glow Accent behind Image */}
              <div className="absolute -inset-6 bg-[radial-gradient(ellipse_at_center,rgba(255,106,0,0.08)_0%,transparent_70%)] rounded-[40px] pointer-events-none" />

              {/* Curved Cutout Image Wrapper */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="relative overflow-hidden aspect-[16/10] sm:aspect-[16/9] w-full rounded-[24px] lg:rounded-[32px] group"
                style={{
                  clipPath: "url(#hero-cutout)",
                }}
              >
                <img
                  src="/images/hero-house.png"
                  alt="Futuristic architectural masterpiece at dusk"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                {/* Inner Happy Clients Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 glass rounded-2xl px-4 py-2.5 flex items-center gap-3 animate-float"
                >
                  <div className="flex -space-x-2">
                    {["bg-orange-500", "bg-blue-500", "bg-purple-500"].map((bg, i) => (
                      <div
                        key={i}
                        className={`w-6 h-6 rounded-full ${bg} border-2 border-dark-card flex items-center justify-center text-[8px] font-bold text-white`}
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-white font-extrabold text-xs sm:text-sm leading-none">100K+</p>
                    <p className="text-[9px] sm:text-[10px] text-text-secondary mt-0.5 leading-none">Happy clients</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* 3. Bottom Row: 3 Horizontal Property Cards */}
          <div className="border-t border-white/5 pt-8 lg:pt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {properties.map((property, idx) => (
                <PropertyCard key={property.id} property={property} index={idx} />
              ))}
            </div>
          </div>

        </motion.div>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden flex justify-end"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileOpen(false)} />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-[280px] h-full glass-strong p-8 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-8 mt-16">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setIsMobileOpen(false)}
                    className="text-lg font-medium text-text-secondary hover:text-accent transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-auto">
                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10">
                  <Bell size={16} className="text-text-secondary" />
                </button>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center text-white font-semibold">
                  L
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default DashboardHero;
