import {
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  SquarePen,
  MessageSquare,
  Settings,
  User,
} from "lucide-react";

const chats = [
  "Python Basics",
  "FastAPI Project",
  "Ollama Setup",
  "AI Engineering",
  "Machine Learning",
  "RAG Chatbot",
];

export default function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <>
      {/* Sidebar */}

      <aside
        className={`${
          isOpen ? "w-72" : "w-0"
        } bg-[#171717] border-r border-[#303030] transition-all duration-300 overflow-hidden flex flex-col`}
      >
        {/* Top */}

        <div className="p-3 flex items-center justify-between">

          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-[#2A2B32] transition"
          >
            <PanelLeftClose size={20} />
          </button>

          <h2 className="font-semibold text-lg">

            Local AI

          </h2>

        </div>

        {/* New Chat */}

        <div className="px-3 mt-2">

          <button className="w-full flex items-center gap-3 rounded-xl border border-[#3A3A3A] hover:bg-[#2A2B32] p-3 transition">

            <SquarePen size={18} />

            <span>New Chat</span>

          </button>

        </div>

        {/* Search */}

        <div className="px-3 mt-4">

          <div className="flex items-center gap-3 bg-[#222222] rounded-xl px-3 py-3">

            <Search size={17} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search chats..."
              className="bg-transparent outline-none text-sm flex-1 placeholder:text-gray-500"
            />

          </div>

        </div>

        {/* Chat Label */}

        <div className="px-5 mt-6 mb-3 text-xs uppercase tracking-wider text-gray-500">

          Chats

        </div>

        {/* Chat List */}

        <div className="flex-1 overflow-y-auto px-2">

          {chats.map((chat, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-[#2A2B32] transition mb-1"
            >
              <MessageSquare
                size={17}
                className="text-gray-400 flex-shrink-0"
              />

              <span className="truncate text-sm">{chat}</span>
            </button>
          ))}

        </div>

        {/* Bottom */}

        <div className="border-t border-[#303030] p-3">

          <button className="w-full flex items-center gap-3 rounded-xl hover:bg-[#2A2B32] transition p-3">

            <Settings
              size={18}
              className="text-gray-400"
            />

            <span>Settings</span>

          </button>

          <button className="w-full flex items-center gap-3 rounded-xl hover:bg-[#2A2B32] transition p-3 mt-1">

            <div className="w-9 h-9 rounded-full bg-[#10A37F] flex items-center justify-center font-semibold">

              T

            </div>

            <div className="flex flex-col text-left">

              <span className="text-sm font-medium">

                Tarunashri

              </span>

              <span className="text-xs text-gray-400">

                Local AI Studio

              </span>

            </div>

          </button>

        </div>

      </aside>

      {/* Open Button */}

      {!isOpen && (
        <button
          onClick={toggleSidebar}
          className="absolute top-4 left-4 z-50 p-2 rounded-lg bg-[#171717] hover:bg-[#2A2B32]"
        >
          <PanelLeftOpen size={20} />
        </button>
      )}
    </>
  );
}