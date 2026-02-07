import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { FiChevronDown, FiCheck } from "react-icons/fi";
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
import { FaJava } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import type { Language } from "../types";
import { SUPPORTED_LANGUAGES } from "../types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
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

interface LanguageSelectorProps {
  value: string;
  onChange: (languageId: string) => void;
  label: string;
  excludeLanguage?: string;
}

export default function LanguageSelector({
  value,
  onChange,
  label,
  excludeLanguage,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const availableLanguages = SUPPORTED_LANGUAGES.filter(
    (lang) => lang.id !== excludeLanguage,
  );

  const selectedLanguage = SUPPORTED_LANGUAGES.find(
    (lang) => lang.id === value,
  );
  const IconComponent = selectedLanguage
    ? iconMap[selectedLanguage.icon]
    : null;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (languageId: string) => {
    onChange(languageId);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-text-muted mb-2">
        {label}
      </label>
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-surface hover:bg-surface-hover border border-border rounded-xl transition-colors duration-200 cursor-pointer"
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-3">
          {IconComponent && (
            <IconComponent
              className="w-5 h-5"
              style={{ color: selectedLanguage?.color }}
            />
          )}
          <span className="font-medium">
            {selectedLanguage?.name || "Select language"}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FiChevronDown className="w-5 h-5 text-text-muted" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 w-full mt-2 py-2 bg-surface border border-border rounded-xl shadow-lg max-h-64 overflow-y-auto"
          >
            {availableLanguages.map((lang) => {
              const LangIcon = iconMap[lang.icon];
              const isSelected = lang.id === value;

              return (
                <motion.button
                  key={lang.id}
                  type="button"
                  onClick={() => handleSelect(lang.id)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 cursor-pointer transition-colors duration-150 ${
                    isSelected ? "bg-cta/10 text-cta" : "hover:bg-surface-hover"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-center gap-3">
                    {LangIcon && (
                      <LangIcon
                        className="w-5 h-5"
                        style={{ color: lang.color }}
                      />
                    )}
                    <span className={isSelected ? "font-medium" : ""}>
                      {lang.name}
                    </span>
                  </div>
                  {isSelected && <FiCheck className="w-4 h-4" />}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
