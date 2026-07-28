import {
  Bot,
  User,
  Copy,
  Check,
} from "lucide-react";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Message({ role, content }) {

  const [copied, setCopied] = useState(false);

  const copyText = async () => {

    await navigator.clipboard.writeText(content);

    setCopied(true);

    setTimeout(() => {

      setCopied(false);

    }, 1500);

  };

  const isUser = role === "user";

  return (

    <div
      className={`

      w-full

      flex

      gap-4

      py-8

      ${isUser ? "justify-end" : "justify-start"}

    `}
    >

      {!isUser && (

        <div
          className="

          w-10

          h-10

          rounded-xl

          bg-[#10A37F]

          flex

          items-center

          justify-center

          flex-shrink-0

        "
        >

          <Bot size={20} />

        </div>

      )}

      <div
        className={`

        rounded-3xl

        px-6

        py-5

        max-w-3xl

        border

        transition

        relative

        group

        whitespace-pre-wrap

        ${

          isUser

            ? "bg-[#303030] border-[#404040]"

            : "bg-[#262626] border-[#3A3A3A]"

        }

      `}
      >

        <div className="prose prose-invert max-w-none">

          <ReactMarkdown>

            {content}

          </ReactMarkdown>

        </div>

        {!isUser && (

          <button

            onClick={copyText}

            className="

            absolute

            top-3

            right-3

            opacity-0

            group-hover:opacity-100

            transition

            p-2

            rounded-lg

            hover:bg-[#3A3A3A]

          "

          >

            {

              copied

                ?

                <Check size={16} />

                :

                <Copy size={16} />

            }

          </button>

        )}

      </div>

      {isUser && (

        <div
          className="

          w-10

          h-10

          rounded-xl

          bg-[#404040]

          flex

          items-center

          justify-center

          flex-shrink-0

        "
        >

          <User size={20} />

        </div>

      )}

    </div>

  );

}