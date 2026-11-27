import React from "react";
import { Mic, Volume2, Sparkles, AlertCircle, RefreshCw, MessageSquare } from "lucide-react";
import { QUICK_PROMPTS } from "../data/dialogueFlow";
import { TRANSLATIONS } from "../data/translations";

export default function VoiceHero({
  isListening,
  isSpeaking,
  isProcessing,
  currentTranscript,
  interimTranscript,
  onToggleListen,
  onQuickPrompt,
  onStopSpeaking,
  micPermissionError,
  isSeniorMode,
  language,
  onOpenTranscript,
  hasMessages
}) {
  const t = TRANSLATIONS[language]?.app || TRANSLATIONS.hi.app;

  const getStatusText = () => {
    if (isListening) return t.listening;
    if (isSpeaking) return t.speaking;
    if (isProcessing) return t.thinking;
    return t.readyToListen;
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-white to-slate-50 border-b border-orange-100 py-6 px-4">
      {/* Decorative subtle background elements */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-orange-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* Dialect Support Pill */}
        <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-semibold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-orange-600 animate-spin" style={{ animationDuration: "6s" }} />
          <span>{t.dialectPill}</span>
          <span className="text-[11px] bg-white text-orange-800 px-1.5 py-0.2 rounded-full font-bold">
            {t.freeBadge}
          </span>
        </div>

        {/* Microphone Button with animated rings and waveform */}
        <div className="relative my-2 flex items-center justify-center">
          {/* Animated pulsing rings when listening */}
          {isListening && (
            <div className="absolute w-36 h-36 rounded-full bg-orange-500/20 pulse-mic-listening pointer-events-none" />
          )}

          {/* Secondary glow for speech output */}
          {isSpeaking && (
            <div className="absolute w-36 h-36 rounded-full bg-blue-500/20 animate-ping pointer-events-none" />
          )}

          {/* Main Round Microphone Action Button */}
          <button
            onClick={isSpeaking ? onStopSpeaking : onToggleListen}
            className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center shadow-xl transition-all transform active:scale-95 cursor-pointer ${
              isListening
                ? "bg-gradient-to-tr from-emerald-600 to-green-500 text-white ring-8 ring-green-300/60 scale-105"
                : isSpeaking
                ? "bg-gradient-to-tr from-blue-600 to-cyan-500 text-white ring-8 ring-blue-300/60"
                : isProcessing
                ? "bg-gradient-to-tr from-purple-600 to-indigo-500 text-white ring-6 ring-purple-200"
                : "bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-500 text-white ring-8 ring-orange-200/70 hover:scale-105 hover:ring-orange-300"
            }`}
            aria-label={isListening ? "Stop listening" : isSpeaking ? "Stop speaking" : "Start speaking"}
          >
            {isListening ? (
              <>
                <Mic className="w-10 h-10 sm:w-12 sm:h-12 animate-bounce" />
                <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                  Listening
                </span>
              </>
            ) : isSpeaking ? (
              <>
                <Volume2 className="w-10 h-10 sm:w-12 sm:h-12 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                  Speaking
                </span>
              </>
            ) : isProcessing ? (
              <>
                <RefreshCw className="w-9 h-9 sm:w-11 sm:h-11 animate-spin" />
                <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                  Thinking
                </span>
              </>
            ) : (
              <>
                <Mic className="w-10 h-10 sm:w-12 sm:h-12" />
                <span className="text-[11px] font-extrabold uppercase tracking-wide mt-0.5">
                  {t.tapToSpeak}
                </span>
              </>
            )}
          </button>
        </div>

        {/* Audio Wave Visualizer Bars */}
        <div className="h-8 flex items-center justify-center gap-1.5 my-2">
          {(isListening || isSpeaking) ? (
            <>
              <div className="w-1.5 bg-orange-600 rounded-full animate-wave-1" />
              <div className="w-1.5 bg-amber-500 rounded-full animate-wave-2" />
              <div className="w-1.5 bg-green-500 rounded-full animate-wave-3" />
              <div className="w-1.5 bg-emerald-600 rounded-full animate-wave-4" />
              <div className="w-1.5 bg-orange-500 rounded-full animate-wave-5" />
            </>
          ) : (
            <div className="flex items-center gap-1 text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            </div>
          )}
        </div>

        {/* Dynamic Status Text */}
        <p className={`font-semibold text-slate-800 transition ${isSeniorMode ? "text-lg" : "text-sm sm:text-base"}`}>
          {getStatusText()}
        </p>

        {/* Real-Time Live Transcript Bubble */}
        {(currentTranscript || interimTranscript) && (
          <div className="mt-3 px-4 py-2.5 rounded-2xl bg-white border border-orange-200 shadow-md max-w-lg w-full flex items-start gap-2.5 text-left animate-in fade-in">
            <div className="w-7 h-7 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
              {language === "en" ? "You" : "आप"}
            </div>
            <div className="flex-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                {interimTranscript ? t.liveListening : t.youSaid}
              </span>
              <p className="text-slate-900 font-medium text-sm sm:text-base">
                {currentTranscript || interimTranscript}
              </p>
            </div>
          </div>
        )}

        {/* Microphone Permission Notice if blocked */}
        {micPermissionError && (
          <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm flex items-center gap-2 max-w-lg">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="text-left">
              <span className="font-bold">{t.micPermissionNeeded}: </span>
              {t.micPermissionDesc}
            </div>
          </div>
        )}

        {/* Quick Voice Prompt Chips */}
        <div className="mt-5 w-full">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              {t.quickPromptTitle}
            </span>
            {hasMessages && (
              <button
                onClick={onOpenTranscript}
                className="text-xs text-orange-700 hover:text-orange-900 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{t.viewConversation}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {QUICK_PROMPTS.map((prompt, idx) => {
              const displayLabel = prompt[language] || prompt.hinglish || prompt.label;
              return (
                <button
                  key={idx}
                  onClick={() => onQuickPrompt(displayLabel)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition transform active:scale-95 shadow-xs cursor-pointer ${
                    isSeniorMode
                      ? "bg-white hover:bg-orange-50 border-orange-300 text-slate-900 font-bold py-2"
                      : "bg-white hover:bg-orange-50/80 border-slate-200 hover:border-orange-300 text-slate-800"
                  }`}
                >
                  <span className="text-orange-600 font-bold mr-1">🎙️</span>
                  {displayLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
