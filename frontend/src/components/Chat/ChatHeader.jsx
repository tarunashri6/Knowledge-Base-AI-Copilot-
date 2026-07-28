import {
  Bot,
  ChevronDown,
  Wifi,
  Cpu,
  Bell,
  Sun,
} from "lucide-react";

export default function ChatHeader() {
  return (
    <header className="h-16 border-b border-[#303030] bg-[#212121] flex items-center justify-between px-6">

      {/* Left */}

      <div className="flex items-center gap-4">

        <button className="flex items-center gap-3 hover:bg-[#2A2B32] px-4 py-2 rounded-xl transition">

          <Bot
            size={20}
            className="text-[#10A37F]"
          />

          <span className="font-semibold">

            Local AI Studio

          </span>

          <ChevronDown
            size={16}
            className="text-gray-400"
          />

        </button>

      </div>

      {/* Right */}

      <div className="flex items-center gap-4">

        {/* Model */}

        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B2B2B]">

          <Cpu
            size={16}
            className="text-green-400"
          />

          <span className="text-sm">

            Llama 3.2

          </span>

        </div>

        {/* Local */}

        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B2B2B]">

          <Wifi
            size={15}
            className="text-green-400"
          />

          <span className="text-sm">

            Local

          </span>

        </div>

        {/* Notifications */}

        <button className="p-2 rounded-lg hover:bg-[#2A2B32] transition">

          <Bell
            size={18}
          />

        </button>

        {/* Theme */}

        <button className="p-2 rounded-lg hover:bg-[#2A2B32] transition">

          <Sun
            size={18}
          />

        </button>

      </div>

    </header>
  );
}