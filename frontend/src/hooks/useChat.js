import { useState } from "react";
import { sendMessage } from "../services/api";

export default function useChat() {

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);

    const send = async (text) => {

        if (!text.trim()) return;

        const userMessage = {
            id: Date.now(),
            role: "user",
            content: text,
        };

        setMessages((prev) => [...prev, userMessage]);

        setLoading(true);

        try {

            const response = await sendMessage(text);

            const assistantMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content: response,
            };

            setMessages((prev) => [...prev, assistantMessage]);

        } catch (err) {

            console.error(err);

            const errorMessage = {
                id: Date.now() + 1,
                role: "assistant",
                content:
                    "❌ Unable to connect to Local AI.",
            };

            setMessages((prev) => [...prev, errorMessage]);

        }

        setLoading(false);

    };

    const clearChat = () => {

        setMessages([]);

    };

    return {

        messages,

        loading,

        send,

        clearChat,

    };

}