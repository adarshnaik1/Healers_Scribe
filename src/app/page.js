

import { FlipWords } from "@/components/ui/flip-words";
import { FaBrain } from "react-icons/fa";
import { MdDashboard, MdAutoAwesome } from "react-icons/md";
import { BsGearWideConnected } from "react-icons/bs";

export default function Home() {
  const words = ["hidden wisdom", "patterns", "word clouds", "ideas"];

  return (
    <div className="flex min-h-screen flex-col bg-[#e8c4a8] font-sans dark:bg-[#2C1810]">
      {/* Hero Section */}
      <main className="flex min-h-screen w-full flex-col items-center justify-start bg-[#e8c4a8] px-4 dark:bg-[#2C1810] sm:px-6 lg:px-8">
        <div className="mt-32 flex max-w-4xl flex-col items-center text-center">
          <div className="text-5xl sm:text-7xl font-bold text-[#3C2F22] dark:text-white">
            Discover
            <FlipWords words={words} />
            <br />
            Medical Knowledge
          </div>
          <p className="mt-6 text-xl leading-8 text-[#3C2F22] dark:text-[#E5E5E5]">
            Unlock centuries of healing wisdom with AI-powered analysis
          </p>
          <div className="mt-10 flex items-center gap-6">
            <a
              className="flex h-12 items-center justify-center rounded-md bg-[#8B5E34] px-8 text-white transition-colors hover:bg-[#9E6B3C]"
              href="#demo"
            >
              Try Demo
            </a>
            <a
              className="flex h-12 items-center justify-center rounded-md border-2 border-solid border-[#8B5E34] px-8 text-white transition-colors hover:bg-[#8B5E34]"
              href="#features"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="mt-32 grid max-w-4xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-2">
          <div className="rounded-xl border-2 border-[#8B5E34] bg-[#3C2F22] p-6 transition-all hover:scale-105">
            <div className="mb-4 flex items-center gap-3">
              <FaBrain className="h-8 w-8 text-[#8B5E34]" />
              <h3 className="text-xl font-semibold text-white">AI/NLP Analysis</h3>
            </div>
            <p className="mt-2 text-[#E5E5E5]">
              Advanced text processing, named entity recognition, and sentiment analysis for medical texts
            </p>
          </div>
          <div className="rounded-xl border-2 border-[#8B5E34] bg-[#3C2F22] p-6 transition-all hover:scale-105">
            <div className="mb-4 flex items-center gap-3">
              <MdDashboard className="h-8 w-8 text-[#8B5E34]" />
              <h3 className="text-xl font-semibold text-white">Knowledge Dashboard</h3>
            </div>
            <p className="mt-2 text-[#E5E5E5]">
              Interactive visualizations of treatment efficacy, symptom patterns, and historical insights
            </p>
          </div>
          <div className="rounded-xl border-2 border-[#8B5E34] bg-[#3C2F22] p-6 transition-all hover:scale-105">
            <div className="mb-4 flex items-center gap-3">
              <MdAutoAwesome className="h-8 w-8 text-[#8B5E34]" />
              <h3 className="text-xl font-semibold text-white">Automated Reports</h3>
            </div>
            <p className="mt-2 text-[#E5E5E5]">
              Generate structured data and comprehensive summaries from unstructured medical texts
            </p>
          </div>
          <div className="rounded-xl border-2 border-[#8B5E34] bg-[#3C2F22] p-6 transition-all hover:scale-105">
            <div className="mb-4 flex items-center gap-3">
              <BsGearWideConnected className="h-8 w-8 text-[#8B5E34]" />
              <h3 className="text-xl font-semibold text-white">Advanced Features</h3>
            </div>
            <p className="mt-2 text-[#E5E5E5]">
              Multi-lingual support, confidence scoring, and conversational interface
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 mb-16 flex flex-col items-center">
          <h2 className="text-2xl font-semibold text-white">
            Ready to unlock ancient medical wisdom?
          </h2>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <a
              className="flex h-12 w-full items-center justify-center rounded-md bg-[#8B5E34] px-8 text-white transition-colors hover:bg-[#9E6B3C] sm:w-auto"
              href="#contact"
            >
              Contact Us
            </a>
            <a
              className="flex h-12 w-full items-center justify-center rounded-md border-2 border-solid border-[#8B5E34] px-8 text-white transition-colors hover:bg-[#8B5E34] sm:w-auto"
              href="#documentation"
            >
              View Documentation
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
