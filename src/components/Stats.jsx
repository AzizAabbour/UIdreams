import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "../data/properties";

const AnimatedCounter = ({ value, inView }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = numericValue;
    const duration = 2000;
    const stepTime = Math.max(Math.floor(duration / end), 10);
    const increment = Math.max(1, Math.floor(end / (duration / 16)));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, numericValue]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
            delay: index * 0.1,
          }}
          className="text-center md:text-left"
        >
          <p
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent mb-2 glow-orange-text"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            <AnimatedCounter value={stat.value} inView={inView} />
          </p>
          <p className="text-text-secondary text-sm md:text-base">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default Stats;
