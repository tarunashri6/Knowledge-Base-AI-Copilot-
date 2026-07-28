import { useState } from "react";
import {
  ArrowUp,
  Paperclip,
  Mic,
} from "lucide-react";

export default function ChatInput({ onSend }) {

  const [message, setMessage] = useState("");

  const handleSend = () => {

    if (!message.trim()) return;

    onSend(message);

    setMessage("");
  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {

      e.preventDefault();

      handleSend();

    }

  };

  return (

    <div className="border-t border-[#303030] bg-[#212121] p-5">

      <div className="max-w-5xl mx-auto">

        <div className="rounded-3xl border border-[#3A3A3A] bg-[#2B2B2B] px-5 py-4">

          <textarea

            rows={1}

            value={message}

            onChange={(e) => setMessage(e.target.value)}

            onKeyDown={handleKeyDown}

            placeholder="Message Local AI Studio..."

            className="w-full bg-transparent outline-none resize-none text-white placeholder:text-gray-500"

          />

          <div className="flex items-center justify-between mt-4">

            {/* Left */}

            <div className="flex gap-3">

              <button className="p-2 rounded-xl hover:bg-[#404040] transition">

                <Paperclip size={18} />

              </button>

              <button className="p-2 rounded-xl hover:bg-[#404040] transition">

                <Mic size={18} />

              </button>

            </div>

            {/* Right */}

            <button

              onClick={handleSend}

              disabled={!message.trim()}

              className={`

              w-10

              h-10

              rounded-full

              flex

              items-center

              justify-center

              transition

              ${
                message.trim()

                  ? "bg-[#10A37F] hover:bg-[#13C296] text-white"

                  : "bg-[#404040] text-gray-500 cursor-not-allowed"

              }

            `}

            >

              <ArrowUp size={18} />

            </button>

          </div>

        </div>

        <p className="text-center text-xs text-gray-500 mt-3">

          Local AI Studio may generate inaccurate information.

        </p>

      </div>

    </div>

  );

}