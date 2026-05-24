"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const responses = [
  {
    keywords: ["ai", "tool", "agent", "chatbot"],
    reply:
      "Interesting. AI products are my zone. Leave your contact details and project context.",
  },
  {
    keywords: ["automation", "workflow", "system"],
    reply:
      "Automation sounds promising. Tell me what process you're trying to improve.",
  },
  {
    keywords: ["website", "web", "app", "portfolio"],
    reply:
      "A digital product. Nice. Share your vision, features, and timeline.",
  },
  {
    keywords: ["collab", "collaboration", "partner"],
    reply:
      "Sounds interesting. Tell me how you'd like to collaborate.",
  },
];

function getAIResponse(message: string) {
  const lower = message.toLowerCase();

  for (const item of responses) {
    if (item.keywords.some((word) => lower.includes(word))) {
      return item.reply;
    }
  }

  return "Interesting. Share more details and your contact info.";
}

export default function ContactSection() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "ai",
      text: "Hello, I'm Shivasai's AI assistant.\nDescribe your idea and I'll route it.",
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    const userMsg = {
      role: "user",
      text: message,
    };

    const aiMsg = {
      role: "ai",
      text: getAIResponse(message),
    };

    setChat((prev) => [...prev, userMsg, aiMsg]);
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#16202A] px-6 md:px-20 py-28 flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-black/30 backdrop-blur-2xl overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <span className="w-3 h-3 rounded-full bg-[#A5C8D6] animate-pulse" />
              <p className="text-sm tracking-[0.3em] text-[#D9E4E0] uppercase">
                The Fastest Way to Reach Shivasai
              </p>
            </div>

            <span className="text-xs tracking-[0.35em] text-[#A5C8D6] uppercase">
              Live
            </span>
          </div>

          {/* CHAT */}
          <div className="px-8 py-10 space-y-6 min-h-[400px]">
            {chat.map((msg, index) => (
              <div key={index}>
                <p className="text-[#A5C8D6] mb-3 text-base font-medium uppercase">
                  {msg.role === "user" ? "User" : "AI"}
                </p>

                <div
                  className={`rounded-3xl px-6 py-5 text-lg whitespace-pre-line border ${
                    msg.role === "user"
                      ? "bg-[#A5C8D6]/10 border-[#A5C8D6]/20 text-[#F0F4F8]"
                      : "bg-white/5 border-white/10 text-[#F0F4F8]"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* INPUT */}
          <div className="border-t border-white/10 px-8 py-8">
            <p className="text-[#D9E4E0]/70 mb-5 text-lg">
              Describe your idea.
            </p>

            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 rounded-2xl bg-white/5 border border-white/10 px-6 py-5 text-[#F0F4F8] outline-none placeholder:text-[#D9E4E0]/40 focus:border-[#A5C8D6]/50 transition"
              />

              <button
                onClick={handleSend}
                className="w-16 h-16 rounded-2xl bg-[#A5C8D6] text-[#1B2631] text-2xl font-bold hover:scale-105 transition"
              >
                ↑
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-[#D9E4E0]/60">
              <span>AI Systems</span>
              <span>•</span>
              <span>Product Ideas</span>
              <span>•</span>
              <span>Collaborations</span>
              <span>•</span>
              <span>Automation</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-8 text-[#A5C8D6]">
              <a href="mailto:yourmail@example.com">Email</a>
              <a href="#">LinkedIn</a>
              <a href="#">GitHub</a>
              <a href="#">Instagram</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}