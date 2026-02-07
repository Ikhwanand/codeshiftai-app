import { motion } from "framer-motion";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiGo,
  SiRust,
  SiRuby,
  SiPhp,
  SiSwift,
  SiKotlin,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { FaJava } from "react-icons/fa";
import { SUPPORTED_LANGUAGES } from "../types";

const iconMap: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  SiPython,
  SiJavascript,
  SiTypescript,
  FaJava,
  TbBrandCSharp,
  SiCplusplus,
  SiGo,
  SiRust,
  SiRuby,
  SiPhp,
  SiSwift,
  SiKotlin,
};

export default function LanguageShowcase() {
  return (
    <section id="languages" className="py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Supported <span className="text-gradient">Languages</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Convert between any of these programming languages with high
            accuracy.
          </p>
        </motion.div>

        {/* Language Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4"
        >
          {SUPPORTED_LANGUAGES.map((lang, index) => {
            const IconComponent = iconMap[lang.icon];

            return (
              <motion.div
                key={lang.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group flex flex-col items-center gap-3 p-6 glass-card rounded-2xl cursor-pointer transition-all duration-200"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${lang.color}15`,
                    boxShadow: `0 0 0 0 ${lang.color}40`,
                  }}
                >
                  {IconComponent && (
                    <IconComponent
                      className="w-7 h-7 transition-transform duration-300"
                      style={{ color: lang.color }}
                    />
                  )}
                </div>
                <span className="text-sm font-medium text-text-muted group-hover:text-text transition-colors">
                  {lang.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Coming Soon Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-text-muted mt-8"
        >
          More languages coming soon! 🚀
        </motion.p>
      </div>
    </section>
  );
}
