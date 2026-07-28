import {
  Sparkles,
  Code,
  Brain,
  FileText,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

const suggestions = [
  {
    icon: Brain,
    title: "Explain AI Concepts",
    subtitle: "Understand machine learning and LLMs",
  },
  {
    icon: Code,
    title: "Generate Code",
    subtitle: "Write Python, Java, C++, JavaScript",
  },
  {
    icon: FileText,
    title: "Summarize Documents",
    subtitle: "Analyze reports and PDFs",
  },
  {
    icon: GraduationCap,
    title: "Learn Something",
    subtitle: "Ask questions and study faster",
  },
  {
    icon: Sparkles,
    title: "Creative Writing",
    subtitle: "Stories, blogs and content",
  },
  {
    icon: Lightbulb,
    title: "Brainstorm Ideas",
    subtitle: "Projects, startups and research",
  },
];

export default function ChatWindow() {
  return (
    <div className="flex-1 overflow-y-auto">

      <div className="max-w-5xl mx-auto h-full flex flex-col justify-center px-10">

        {/* Logo */}

        <div className="flex justify-center mb-8">

          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-[#10A37F] to-[#1ED760] flex items-center justify-center shadow-2xl">

            <Sparkles
              size={40}
              className="text-white"
            />

          </div>

        </div>

        {/* Title */}

        <h1 className="text-center text-5xl font-bold mb-4">

          Welcome to Local AI Studio

        </h1>

        <p className="text-center text-gray-400 text-lg mb-14">

          Your private AI assistant powered by Ollama.
          Everything runs locally on your machine.

        </p>

        {/* Suggestions */}

        <div className="grid grid-cols-2 gap-5">

          {suggestions.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                className="bg-[#2B2B2B] hover:bg-[#343541] transition rounded-2xl border border-[#3A3A3A] p-6 text-left"
              >
                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-xl bg-[#10A37F]/20 flex items-center justify-center">

                    <Icon
                      size={22}
                      className="text-[#10A37F]"
                    />

                  </div>

                  <div>

                    <h3 className="font-semibold text-lg">

                      {item.title}

                    </h3>

                    <p className="text-sm text-gray-400 mt-1">

                      {item.subtitle}

                    </p>

                  </div>

                </div>

              </button>
            );
          })}

        </div>

      </div>
    </div>
  );
}