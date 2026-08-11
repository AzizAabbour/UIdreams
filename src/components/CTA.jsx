import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[28px] md:rounded-[36px] overflow-hidden min-h-[400px] md:min-h-[480px] flex items-center"
        >
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src="/images/gallery-2.png"
              alt="Premium architectural landscape"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-dark-bg/80" />
          </div>

          {/* Orange gradient glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-accent/5 pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

          {/* Animated shimmer */}
          <div className="absolute inset-0 animate-shimmer pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 text-center w-full px-6 py-16 md:py-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6 leading-[1.1]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Find the place
              <br />
              that feels like home.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-text-secondary text-base md:text-lg mb-10 max-w-md mx-auto"
            >
              Browse our curated collection of architectural masterpieces across 18 countries.
            </motion.p>

            <motion.a
              href="#properties"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 40px rgba(255,106,0,0.35), 0 0 80px rgba(255,106,0,0.12)",
              }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-accent hover:bg-accent-secondary text-white font-semibold px-10 py-4 rounded-2xl transition-colors duration-300 glow-orange-subtle text-sm tracking-wide"
            >
              Explore Properties
              <ArrowRight size={18} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
