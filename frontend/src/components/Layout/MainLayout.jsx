import { useState } from "react";

import Sidebar from "../Sidebar/Sidebar";
import ChatHeader from "../Chat/ChatHeader";
import ChatWindow from "../Chat/ChatWindow";
import ChatInput from "../Chat/ChatInput";
import Message from "../Chat/Message";

import useChat from "../../hooks/useChat";

export default function MainLayout() {

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const {

    messages,

    loading,

    send,

  } = useChat();

  return (

    <div className="h-screen flex overflow-hidden bg-[#212121] text-white">

      <Sidebar

        isOpen={sidebarOpen}

        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}

      />

      <div className="flex flex-col flex-1">

        <ChatHeader

          sidebarOpen={sidebarOpen}

          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}

        />

        <div className="flex-1 overflow-y-auto">

          {

            messages.length === 0

            ?

            <ChatWindow />

            :

            <div className="max-w-4xl mx-auto px-6 py-10">

              {

                messages.map((message)=>(

                  <Message

                    key={message.id}

                    role={message.role}

                    content={message.content}

                  />

                ))

              }

              {

                loading &&

                <div className="flex gap-4 py-8">

                  <div className="w-10 h-10 rounded-xl bg-[#10A37F] flex items-center justify-center">

                    🤖

                  </div>

                  <div className="bg-[#2B2B2B] rounded-3xl px-6 py-5 border border-[#3A3A3A]">

                    Thinking...

                  </div>

                </div>

              }

            </div>

          }

        </div>

        <ChatInput

          onSend={send}

        />

      </div>

    </div>

  );

}