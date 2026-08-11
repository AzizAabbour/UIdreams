import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { footerLinks } from "../data/properties";

const Footer = () => {
  const socialIcons = [
    { name: "Twitter", icon: "𝕏" },
    { name: "Instagram", icon: "📷" },
    { name: "LinkedIn", icon: "in" },
    { name: "YouTube", icon: "▶" },
  ];

  return (
    <footer id="contact" className="relative border-t border-dark-border bg-dark-bg">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.a
              href="#home"
              className="flex items-center gap-2 mb-5 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles
                size={20}
                className="text-accent"
                aria-hidden="true"
              />
              <span
                className="text-xl font-bold tracking-wider"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                LUMORA
              </span>
            </motion.a>
            <p className="text-text-secondary text-sm leading-relaxed max-w-sm mb-8">
              Creating and showcasing modern architectural homes designed
              around light, space, technology, and comfort. Redefining luxury
              living for the modern age.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialIcons.map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full border border-dark-border hover:border-accent flex items-center justify-center text-text-secondary hover:text-accent transition-all duration-300 text-sm"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-white font-semibold text-sm uppercase tracking-wider mb-5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 4 }}
                      className="text-text-secondary hover:text-accent text-sm transition-colors duration-300 inline-flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            © {new Date().getFullYear()} LUMORA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-text-muted hover:text-text-secondary text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-text-muted hover:text-text-secondary text-xs transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
