import { motion } from "framer-motion";
import {
  FiZap,
  FiLock,
  FiCpu,
  FiGlobe,
  FiCode,
  FiRefreshCw,
} from "react-icons/fi";

const features = [
  {
    icon: FiZap,
    title: "Lightning Fast",
    description:
      "Convert code in seconds with our optimized AI engine. No waiting, instant results.",
    color: "#22C55E",
  },
  {
    icon: FiLock,
    title: "Secure & Private",
    description:
      "Your code never leaves our secure servers. Enterprise-grade encryption.",
    color: "#3B82F6",
  },
  {
    icon: FiCpu,
    title: "AI-Powered",
    description:
      "Advanced machine learning models understand context and maintain code logic.",
    color: "#8B5CF6",
  },
  {
    icon: FiGlobe,
    title: "12+ Languages",
    description:
      "Support for all major programming languages with more being added regularly.",
    color: "#06B6D4",
  },
  {
    icon: FiCode,
    title: "Clean Output",
    description:
      "Generated code follows best practices and language-specific conventions.",
    color: "#F97316",
  },
  {
    icon: FiRefreshCw,
    title: "Bidirectional",
    description:
      "Convert code back and forth between any supported language pair.",
    color: "#EC4899",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Why Choose <span className="text-gradient">CodeShift</span>?
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Built for developers who value their time. Our AI understands your
            code and translates it with precision.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group glass-card rounded-2xl p-6 hover:border-border/80 transition-all duration-300 cursor-pointer"
              whileHover={{ y: -5 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                <feature.icon
                  className="w-6 h-6"
                  style={{ color: feature.color }}
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
