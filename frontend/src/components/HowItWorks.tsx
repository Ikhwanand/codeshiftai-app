import { motion } from "framer-motion";
import { FiCode, FiCpu, FiCheck, FiArrowRight } from "react-icons/fi";

const steps = [
  {
    number: "01",
    icon: FiCode,
    title: "Paste Your Code",
    description:
      "Simply paste your source code into the editor and select the current programming language.",
    color: "#3B82F6",
  },
  {
    number: "02",
    icon: FiCpu,
    title: "AI Analyzes",
    description:
      "Our AI engine analyzes your code structure, logic, and patterns to understand the intent.",
    color: "#8B5CF6",
  },
  {
    number: "03",
    icon: FiCheck,
    title: "Get Results",
    description:
      "Receive clean, well-formatted code in your target language, ready to use.",
    color: "#22C55E",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Converting code has never been easier. Just three simple steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22C55E] opacity-30" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="relative"
              >
                {/* Card */}
                <motion.div
                  className="glass-card rounded-2xl p-8 text-center relative overflow-hidden"
                  whileHover={{ y: -5 }}
                >
                  {/* Background Glow */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      background: `radial-gradient(circle at center, ${step.color} 0%, transparent 70%)`,
                    }}
                  />

                  {/* Step Number */}
                  <div
                    className="absolute top-4 right-4 text-6xl font-bold opacity-10"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div
                    className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    style={{ backgroundColor: `${step.color}20` }}
                  >
                    <step.icon
                      className="w-8 h-8"
                      style={{ color: step.color }}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="relative z-10 text-xl font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="relative z-10 text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>

                {/* Arrow (between cards on mobile/tablet) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <FiArrowRight className="w-6 h-6 text-text-muted rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
