import { motion } from "framer-motion";
import Stats from "./Stats";

const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,106,0,0.04)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20 md:mb-28">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-[1.1]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Architecture that feels
              <br />
              <span className="text-accent">like the future.</span>
            </h2>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-lg">
              LUMORA creates and showcases modern homes designed around light,
              space, technology, and comfort. We believe architecture should
              inspire — blending cutting-edge design with timeless elegance to
              craft living spaces that feel extraordinary.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(255,106,0,0.08)_0%,transparent_70%)] rounded-[40px] pointer-events-none" />
            <div className="rounded-[24px] overflow-hidden aspect-[4/3]">
              <img
                src="/images/gallery-1.png"
                alt="Modern luxury interior with floor-to-ceiling windows"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-dark-border pt-16 md:pt-20"
        >
          <Stats />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
