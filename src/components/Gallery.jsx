import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import { galleryImages } from "../data/properties";

const Gallery = () => {
  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,106,0,0.03)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 md:mb-20"
        >
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Gallery
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-lg">
            A curated collection of architectural excellence.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[300px]">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.1,
              }}
              className={`relative rounded-[20px] overflow-hidden group cursor-pointer ${
                img.span === "large"
                  ? "md:col-span-2 md:row-span-2 md:!h-auto"
                  : img.span === "wide"
                  ? "md:col-span-2 lg:col-span-2"
                  : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/60 transition-all duration-500 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="opacity-0 group-hover:opacity-100 transition-all duration-400 delay-100"
                >
                  <div className="flex items-center gap-2 bg-accent/90 text-white px-5 py-2.5 rounded-full text-sm font-medium backdrop-blur-sm">
                    <Eye size={16} />
                    View Property
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
