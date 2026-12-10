import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquare, Send } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useQuery } from "@tanstack/react-query";
import type { GlobalSettings } from "@shared/schema";

interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
}

const INITIAL_MESSAGES: Message[] = [
  { id: 1, from: "bot", text: "Welcome to Helaleh Real Estate. How can we assist you today?" },
];

export default function FloatingWidgets() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data } = useQuery<GlobalSettings>({ queryKey: ["/api/global-settings"] });
  const whatsapp = data?.whatsappNumber || "+971 50 203 8457";

  useEffect(() => {
    if (chatOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatOpen]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: Message = { id: Date.now(), from: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      const botReply: Message = {
        id: Date.now() + 1,
        from: "bot",
        text: "Thank you for reaching out. A member of our Private Office will be in touch shortly.",
      };
      setMessages((prev) => [...prev, botReply]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4" data-testid="floating-widgets">
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-80 bg-[#111111] rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/50 flex flex-col"
            style={{ height: 420 }}
            data-testid="chat-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-[#0e0e0e]">
              <div className="flex items-center gap-3">
                <img src="/helaleh-avatar.jpg" alt="Helaleh" className="w-8 h-8 rounded-full object-cover ring-1 ring-[#D4AF37]/60" />
                <div>
                  <p className="text-white text-sm font-medium leading-none">Helaleh Assistant</p>
                  <p className="text-[#D4AF37] text-[10px] tracking-wide mt-0.5">Private Office</p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-white/40 hover:text-white transition-colors"
                data-testid="button-close-chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.from === "user"
                        ? "bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] font-medium rounded-br-sm"
                        : "bg-white/[0.07] text-white/80 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/[0.08] bg-[#0e0e0e] flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="flex-1 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#D4AF37]/50 transition-colors"
                data-testid="input-chat-message"
              />
              <button
                onClick={handleSend}
                className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform"
                data-testid="button-send-chat"
              >
                <Send size={14} className="text-[#1A1A1A]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setChatOpen(!chatOpen)}
        className="relative w-14 h-14 rounded-full p-[2px] bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] shadow-lg shadow-[#D4AF37]/20"
        data-testid="button-chat"
        aria-label="Chat with Helaleh"
      >
        <img src="/helaleh-avatar.jpg" alt="" className="w-full h-full rounded-full object-cover" />
        <span className="absolute -top-0.5 -left-0.5 w-5 h-5 rounded-full bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] flex items-center justify-center ring-2 ring-[#0a0a0a]">
          <MessageSquare size={10} className="text-[#1A1A1A]" />
        </span>
      </motion.button>

      <motion.a
        href={`https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/20"
        data-testid="button-whatsapp"
      >
        <SiWhatsapp size={24} className="text-white" />
      </motion.a>
    </div>
  );
}
