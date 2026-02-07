import { motion } from "framer-motion";
import { FiCode, FiGithub, FiStar } from "react-icons/fi";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-4 left-4 right-4 z-50"
    >
      <nav className="glass-card rounded-2xl px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <motion.a
          href="/"
          className="flex items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cta to-accent flex items-center justify-center">
            <FiCode className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-semibold tracking-tight">
            Code<span className="text-cta">Shift</span>
          </span>
        </motion.a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-text-muted hover:text-text transition-colors duration-200 cursor-pointer"
          >
            Features
          </a>
          <a
            href="#languages"
            className="text-text-muted hover:text-text transition-colors duration-200 cursor-pointer"
          >
            Languages
          </a>
          <a
            href="#how-it-works"
            className="text-text-muted hover:text-text transition-colors duration-200 cursor-pointer"
          >
            How it Works
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-text-muted hover:text-text transition-colors duration-200 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiGithub className="w-5 h-5" />
            <FiStar className="w-4 h-4" />
          </motion.a>
          <motion.button
            className="px-5 py-2.5 bg-cta hover:bg-cta-hover text-white font-medium rounded-xl transition-colors duration-200 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </div>
      </nav>
    </motion.header>
  );
}
