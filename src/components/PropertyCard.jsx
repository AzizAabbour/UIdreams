import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

const PropertyCard = ({ property, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.1,
      }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group flex items-center gap-4 bg-dark-card/60 backdrop-blur-md rounded-[20px] border border-white/5 hover:border-accent/30 p-3.5 transition-all duration-400 hover:shadow-[0_0_30px_rgba(255,106,0,0.06)]"
    >
      {/* Left: Image */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-[16px] overflow-hidden shrink-0">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Right: Info */}
      <div className="flex-1 min-w-0 pr-6 relative">
        <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-accent transition-colors duration-300 truncate" style={{ fontFamily: "var(--font-heading)" }}>
          {property.name}
        </h3>
        
        <p className="text-[11px] sm:text-xs text-text-secondary mt-1">
          Price: <span className="text-white font-semibold">{property.price}</span>
        </p>

        {/* Stars */}
        <div className="flex items-center gap-0.5 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={11}
              className="text-accent fill-accent group-hover:drop-shadow-[0_0_3px_rgba(255,106,0,0.4)] transition-all duration-300"
            />
          ))}
        </div>

        {/* Diagonal Arrow Icon Top-Right */}
        <div className="absolute top-0 right-0 w-7 h-7 rounded-full bg-white/5 group-hover:bg-accent/10 border border-white/5 group-hover:border-accent/20 flex items-center justify-center text-text-secondary group-hover:text-accent transition-all duration-300">
          <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
