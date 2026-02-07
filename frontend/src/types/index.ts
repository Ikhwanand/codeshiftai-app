export interface Language {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface ConversionResult {
  code: string;
  language: string;
  success: boolean;
  error?: string;
}

export interface ConversionRequest {
  sourceCode: string;
  sourceLanguage: string;
  targetLanguage: string;
}

export const SUPPORTED_LANGUAGES: Language[] = [
  { id: "python", name: "Python", icon: "SiPython", color: "#3776AB" },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "SiJavascript",
    color: "#F7DF1E",
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "SiTypescript",
    color: "#3178C6",
  },
  { id: "java", name: "Java", icon: "FaJava", color: "#ED8B00" },
  { id: "csharp", name: "C#", icon: "SiCsharp", color: "#512BD4" },
  { id: "cpp", name: "C++", icon: "SiCplusplus", color: "#00599C" },
  { id: "go", name: "Go", icon: "SiGo", color: "#00ADD8" },
  { id: "rust", name: "Rust", icon: "SiRust", color: "#DEA584" },
  { id: "ruby", name: "Ruby", icon: "SiRuby", color: "#CC342D" },
  { id: "php", name: "PHP", icon: "SiPhp", color: "#777BB4" },
  { id: "swift", name: "Swift", icon: "SiSwift", color: "#F05138" },
  { id: "kotlin", name: "Kotlin", icon: "SiKotlin", color: "#7F52FF" },
];
