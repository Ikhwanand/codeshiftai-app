import {
  Header,
  Hero,
  Features,
  CodeConverter,
  LanguageShowcase,
  HowItWorks,
  Footer,
} from "./components";

function App() {
  return (
    <div className="min-h-screen bg-background text-text overflow-x-hidden">
      {/* Fixed Header */}
      <Header />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Code Converter - Main Feature */}
        <CodeConverter />

        {/* Features Section */}
        <Features />

        {/* Supported Languages */}
        <LanguageShowcase />

        {/* How It Works */}
        <HowItWorks />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
