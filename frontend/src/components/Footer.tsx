import { motion } from "framer-motion";
import { FiGithub, FiTwitter, FiHeart, FiCode } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 px-4 border-t border-border/50">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-background-light/50 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.a
              href="/"
              className="inline-flex items-center gap-3 mb-4 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cta to-accent flex items-center justify-center">
                <FiCode className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold">
                Code<span className="text-cta">Shift</span>
              </span>
            </motion.a>
            <p className="text-text-muted max-w-sm mb-6">
              AI-powered code converter that lets you transform your code
              between programming languages instantly.
            </p>
            <div className="flex items-center gap-4">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface hover:bg-surface-hover flex items-center justify-center text-text-muted hover:text-text transition-colors cursor-pointer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiGithub className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-surface hover:bg-surface-hover flex items-center justify-center text-text-muted hover:text-text transition-colors cursor-pointer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiTwitter className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Links - Product */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#features"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#languages"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  Languages
                </a>
              </li>
              <li>
                <a
                  href="#converter"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  Converter
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  API
                </a>
              </li>
            </ul>
          </div>

          {/* Links - Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-text-muted hover:text-text transition-colors cursor-pointer"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © {currentYear} CodeShift. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-text-muted text-sm">
            Made with <FiHeart className="w-4 h-4 text-error" /> by developers,
            for developers
          </p>
        </div>
      </div>
    </footer>
  );
}
