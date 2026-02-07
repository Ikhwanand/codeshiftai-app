import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { FiRefreshCw, FiAlertCircle, FiX } from "react-icons/fi";
import CodeEditor from "./CodeEditor";
import LanguageSelector from "./LanguageSelector";
import { convertCode, convertCodeStream } from "../services/api";

const SAMPLE_CODE = `def fibonacci(n):
    """Calculate the nth Fibonacci number."""
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    else:
        a, b = 0, 1
        for _ in range(2, n + 1):
            a, b = b, a + b
        return b

# Example usage
for i in range(10):
    print(f"F({i}) = {fibonacci(i)}")`;

export default function CodeConverter() {
  const [sourceCode, setSourceCode] = useState(SAMPLE_CODE);
  const [targetCode, setTargetCode] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("python");
  const [targetLanguage, setTargetLanguage] = useState("javascript");
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useStreaming, setUseStreaming] = useState(true);
  const abortRef = useRef<(() => void) | null>(null);

  const handleConvert = async () => {
    if (!sourceCode.trim()) return;

    setIsConverting(true);
    setTargetCode("");
    setError(null);

    // Cancel any ongoing stream
    if (abortRef.current) {
      abortRef.current();
      abortRef.current = null;
    }

    try {
      if (useStreaming) {
        // Use streaming API for real-time output
        let accumulatedCode = "";

        abortRef.current = convertCodeStream(
          {
            source_code: sourceCode,
            source_language: sourceLanguage,
            target_language: targetLanguage,
            preserve_comments: true,
          },
          (chunk) => {
            accumulatedCode += chunk;
            setTargetCode(accumulatedCode);
          },
          () => {
            setIsConverting(false);
            abortRef.current = null;
          },
          (errorMsg) => {
            setError(errorMsg);
            setIsConverting(false);
            abortRef.current = null;
          },
        );
      } else {
        // Use regular API call
        const response = await convertCode({
          source_code: sourceCode,
          source_language: sourceLanguage,
          target_language: targetLanguage,
          preserve_comments: true,
        });

        if (response.success) {
          setTargetCode(response.converted_code);
        } else {
          setError(response.error || "Conversion failed");
        }
        setIsConverting(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsConverting(false);
    }
  };

  const handleCancel = () => {
    if (abortRef.current) {
      abortRef.current();
      abortRef.current = null;
    }
    setIsConverting(false);
  };

  const handleSwapLanguages = () => {
    const tempLang = sourceLanguage;
    setSourceLanguage(targetLanguage);
    setTargetLanguage(tempLang);

    if (targetCode) {
      const tempCode = sourceCode;
      setSourceCode(targetCode);
      setTargetCode(tempCode);
    }
  };

  const handleClear = () => {
    setSourceCode("");
    setTargetCode("");
  };

  return (
    <section id="converter" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Code <span className="text-gradient">Converter</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto mb-4">
            Paste your code below and select your target language. Our AI will
            handle the rest.
          </p>

          {/* Streaming Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-sm text-text-muted">Mode:</span>
            <button
              onClick={() => setUseStreaming(!useStreaming)}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                useStreaming
                  ? "bg-accent/20 text-accent border border-accent/30"
                  : "bg-surface text-text-muted border border-border hover:border-accent/30"
              }`}
            >
              <span className="relative flex h-2 w-2">
                {useStreaming && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                )}
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${useStreaming ? "bg-accent" : "bg-text-muted"}`}
                ></span>
              </span>
              {useStreaming ? "Streaming" : "Standard"}
            </button>
          </div>
        </motion.div>

        {/* Converter Interface */}
        <div className="grid lg:grid-cols-2 gap-6 relative">
          {/* Source Code Panel */}
          <div className="space-y-4">
            <LanguageSelector
              value={sourceLanguage}
              onChange={setSourceLanguage}
              label="Source Language"
              excludeLanguage={targetLanguage}
            />
            <CodeEditor
              value={sourceCode}
              onChange={setSourceCode}
              language={sourceLanguage}
              label="Source Code"
              placeholder="Paste your code here..."
            />
          </div>

          {/* Swap & Convert Button - Center */}
          <div className="lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-20 flex lg:flex-col items-center justify-center gap-4 py-4 lg:py-0">
            <motion.button
              onClick={handleSwapLanguages}
              className="p-3 bg-surface hover:bg-surface-hover border border-border rounded-full transition-colors cursor-pointer"
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              title="Swap languages"
            >
              <FiRefreshCw className="w-5 h-5 text-text-muted" />
            </motion.button>

            <motion.button
              onClick={isConverting ? handleCancel : handleConvert}
              disabled={!isConverting && !sourceCode.trim()}
              className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                isConverting
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-cta hover:bg-cta-hover disabled:bg-cta/50 disabled:cursor-not-allowed text-white glow-green"
              }`}
              whileHover={{
                scale: !isConverting && !sourceCode.trim() ? 1 : 1.05,
              }}
              whileTap={{
                scale: !isConverting && !sourceCode.trim() ? 1 : 0.95,
              }}
            >
              {isConverting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Cancel</span>
                </>
              ) : (
                <>
                  <span className="text-lg">⚡</span>
                  <span>Convert</span>
                  <span className="text-lg">→</span>
                </>
              )}
            </motion.button>

            <motion.button
              onClick={handleClear}
              className="p-3 bg-surface hover:bg-surface-hover border border-border rounded-full transition-colors cursor-pointer text-text-muted hover:text-text"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Clear all"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </motion.button>
          </div>

          {/* Target Code Panel */}
          <div className="space-y-4">
            <LanguageSelector
              value={targetLanguage}
              onChange={setTargetLanguage}
              label="Target Language"
              excludeLanguage={sourceLanguage}
            />
            <CodeEditor
              value={targetCode}
              readOnly
              language={targetLanguage}
              label="Converted Code"
              placeholder="Converted code will appear here..."
              isLoading={isConverting}
            />
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3"
          >
            <FiAlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400 text-sm">{error}</p>
            <button
              onClick={() => setError(null)}
              className="ml-auto p-1 hover:bg-red-500/20 rounded-lg transition-colors"
            >
              <FiX className="w-4 h-4 text-red-400" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
