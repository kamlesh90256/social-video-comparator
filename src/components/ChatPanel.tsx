import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles } from "lucide-react";
import { ChatMessage } from "../types";

interface ChatPanelProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isSending: boolean;
}

export default function ChatPanel({ messages, onSendMessage, isSending }: ChatPanelProps) {
  const [inputText, setInputText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isSending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isSending) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  const suggestionPills = [
    "Summarize key retention differences",
    "Analyze YouTube massive spike around 0:12",
    "Why does Reels engagement stay higher?",
    "Highlight core citation transcript quotes"
  ];

  return (
    <div className="flex-1 glass-panel rounded-2xl inner-stroke flex flex-col overflow-hidden ai-border h-full">
      {/* Header */}
      <div className="p-4 border-b border-outline-variant/10 flex items-center justify-between bg-surface-container-high/30">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-secondary" />
          <span className="text-xs font-bold uppercase tracking-widest font-mono text-on-surface">
            RAG Assistant
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-on-surface-variant font-mono bg-surface-container-high px-2 py-0.5 rounded text-secondary uppercase font-semibold">Active Engine</span>
          <span className="w-2.5 h-2.5 bg-secondary rounded-full status-glow-cyan animate-pulse"></span>
        </div>
      </div>

      {/* Suggested prompts list */}
      <div className="px-4 py-2 bg-surface-container-lowest/50 border-b border-outline-variant/5 flex gap-2 overflow-x-auto no-scrollbar items-center">
        <Sparkles className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
        {suggestionPills.map((pill, idx) => (
          <button
            key={idx}
            disabled={isSending}
            onClick={() => onSendMessage(pill)}
            className="text-[10px] font-mono text-secondary hover:text-on-surface bg-secondary/5 hover:bg-secondary/15 border border-secondary/15 rounded-full px-3 py-1 flex-shrink-0 transition-all cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <div 
              key={msg.id} 
              className={`flex flex-col gap-1.5 ${isAi ? "items-start" : "items-end"}`}
            >
              <div className="flex items-center gap-2">
                {isAi ? (
                  <>
                    <span className="font-mono text-[9px] text-secondary font-bold">AI_ENGINE</span>
                    <span className="text-[8px] text-on-surface-variant font-mono">{msg.timestamp}</span>
                  </>
                ) : (
                  <>
                    <span className="text-[8px] text-on-surface-variant font-mono">{msg.timestamp}</span>
                    <span className="font-mono text-[9px] text-primary font-bold">USER_DEV</span>
                  </>
                )}
              </div>

              <div 
                className={`p-3.5 max-w-[88%] text-xs leading-relaxed transition-all shadow-md ${
                  isAi
                    ? "bg-surface-container-high rounded-2xl rounded-tl-sm border border-outline-variant/15 text-on-surface"
                    : "bg-primary/10 rounded-2xl rounded-tr-sm border border-primary/25 text-on-surface"
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {isSending && (
          <div className="flex flex-col gap-1.5 items-start">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] text-secondary font-bold">AI_ENGINE</span>
              <span className="text-[8px] text-on-surface-variant font-mono">analyzing...</span>
            </div>
            <div className="bg-surface-container-high rounded-2xl rounded-tl-sm border border-secondary/20 p-3.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-bounce"></span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input container */}
      <form onSubmit={handleSubmit} className="p-4 bg-surface-container-highest/30 border-t border-outline-variant/10">
        <div className="relative flex items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask about the comparison..."
            disabled={isSending}
            className="w-full bg-surface-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-secondary focus:border-secondary focus:outline-none pr-12 text-on-surface placeholder-on-surface-variant/40 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isSending}
            className="absolute right-2 text-secondary hover:scale-115 disabled:opacity-50 disabled:scale-100 transition-all p-1.5 rounded-lg cursor-pointer flex items-center justify-center inline-block"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
