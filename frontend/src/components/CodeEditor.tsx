import { motion } from "framer-motion";
import { FiCopy, FiCheck, FiMaximize2, FiDownload } from "react-icons/fi";
import { useState } from "react";

interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  language: string;
  label: string;
  placeholder?: string;
  isLoading?: boolean;
}

export default function CodeEditor({
  value,
  onChange,
  readOnly = false,
  language,
  label,
  placeholder = "Paste your code here...",
  isLoading = false,
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extensions: Record<string, string> = {
      python: "py",
      javascript: "js",
      typescript: "ts",
      java: "java",
      csharp: "cs",
      cpp: "cpp",
      go: "go",
      rust: "rs",
      ruby: "rb",
      php: "php",
      swift: "swift",
      kotlin: "kt",
    };

    const ext = extensions[language] || "txt";
    const blob = new Blob([value], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `converted-code.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const lineCount = value.split("\n").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex flex-col glass-card rounded-2xl overflow-hidden ${
        isExpanded ? "fixed inset-4 z-50" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface/50">
        <div className="flex items-center gap-3">
          {/* Window Controls */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-error/80" />
            <div className="w-3 h-3 rounded-full bg-warning/80" />
            <div className="w-3 h-3 rounded-full bg-cta/80" />
          </div>
          <span className="text-sm font-medium text-text-muted">{label}</span>
          <span className="px-2 py-0.5 text-xs font-mono bg-surface rounded text-text-muted">
            {language}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {value && (
            <>
              <motion.button
                onClick={handleCopy}
                className="p-2 text-text-muted hover:text-text hover:bg-surface-hover rounded-lg transition-colors cursor-pointer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Copy code"
              >
                {copied ? (
                  <FiCheck className="w-4 h-4 text-cta" />
                ) : (
                  <FiCopy className="w-4 h-4" />
                )}
              </motion.button>
              {readOnly && (
                <motion.button
                  onClick={handleDownload}
                  className="p-2 text-text-muted hover:text-text hover:bg-surface-hover rounded-lg transition-colors cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Download code"
                >
                  <FiDownload className="w-4 h-4" />
                </motion.button>
              )}
            </>
          )}
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-text-muted hover:text-text hover:bg-surface-hover rounded-lg transition-colors cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={isExpanded ? "Minimize" : "Expand"}
          >
            <FiMaximize2 className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="relative flex-1 min-h-[300px]">
        {isLoading && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-cta/20 border-t-cta rounded-full animate-spin" />
              <span className="text-text-muted">Converting code...</span>
            </div>
          </div>
        )}

        <div className="flex h-full">
          {/* Line Numbers */}
          <div className="hidden sm:flex flex-col items-end py-4 px-3 bg-background/30 text-text-muted text-sm font-mono select-none border-r border-border/50">
            {Array.from({ length: Math.max(lineCount, 10) }, (_, i) => (
              <div key={i + 1} className="leading-6 opacity-50">
                {i + 1}
              </div>
            ))}
          </div>

          {/* Code Area */}
          <textarea
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            readOnly={readOnly}
            placeholder={placeholder}
            className={`flex-1 p-4 bg-transparent text-text font-mono text-sm leading-6 resize-none focus:outline-none placeholder:text-text-muted/50 ${
              readOnly ? "cursor-default" : ""
            }`}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
          />
        </div>
      </div>

      {/* Footer Stats */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border/50 text-xs text-text-muted bg-surface/30">
        <span>{lineCount} lines</span>
        <span>{value.length} characters</span>
      </div>
    </motion.div>
  );
}
