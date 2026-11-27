import React, { useState, useRef, useEffect } from "react";
import { X, Send, Volume2, Bot, User, Trash2, Sparkles } from "lucide-react";
import { TRANSLATIONS } from "../data/translations";

export default function TranscriptDrawer({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  onReplayAudio,
  onClearHistory,
  language,
  isSeniorMode
}) {
  const [inputText, setInputText] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const t = TRANSLATIONS[language]?.drawer || TRANSLATIONS.hi.drawer;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-l border-slate-200">
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-white">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">
                {t.title}
              </h3>
              <p className="text-[11px] text-slate-400">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onClearHistory}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              title="Clear transcript"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 space-y-2">
              <Sparkles className="w-10 h-10 text-orange-400 animate-pulse" />
              <p className="text-sm font-semibold text-slate-600">
                {t.emptyTitle}
              </p>
              <p className="text-xs text-slate-400">
                {t.emptyDesc}
              </p>
            </div>
          ) : (
            messages.map((msg, index) => {
              const isAssistant = msg.sender === "assistant";

              return (
                <div
                  key={index}
                  className={`flex items-start gap-2.5 ${
                    isAssistant ? "justify-start" : "justify-end"
                  }`}
                >
                  {isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-orange-600 text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl p-3 shadow-xs ${
                      isAssistant
                        ? "bg-white border border-slate-200 text-slate-900 rounded-tl-xs"
                        : "bg-orange-600 text-white rounded-tr-xs"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isAssistant ? "text-orange-700" : "text-orange-100"
                        }`}
                      >
                        {isAssistant ? t.assistantBadge : t.youBadge}
                      </span>
                      <span
                        className={`text-[10px] ${
                          isAssistant ? "text-slate-400" : "text-orange-200"
                        }`}
                      >
                        {msg.time}
                      </span>
                    </div>

                    <p
                      className={`leading-relaxed whitespace-pre-wrap ${
                        isSeniorMode ? "text-sm sm:text-base font-semibold" : "text-xs sm:text-sm font-medium"
                      }`}
                    >
                      {msg.text}
                    </p>

                    {/* Replay audio button for assistant responses */}
                    {isAssistant && (
                      <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-end">
                        <button
                          onClick={() => onReplayAudio(msg.text)}
                          className="flex items-center gap-1 text-[11px] font-bold text-orange-600 hover:text-orange-800 transition p-1 rounded hover:bg-orange-50 cursor-pointer"
                          title="Replay Audio"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{t.btnReplay}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {!isAssistant && (
                    <div className="w-7 h-7 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center shrink-0 mt-1 shadow-xs">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })
          )}
          <div ref={endRef} />
        </div>

        {/* Text Input Fallback Bar */}
        <div className="p-3 bg-white border-t border-slate-200">
          <span className="text-[11px] font-bold text-slate-500 block mb-1.5 px-1">
            {t.fallbackTitle}
          </span>
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white transition cursor-pointer shadow-xs"
              title="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
