import React from "react";
import { Zap, Volume2, VolumeX, Eye, HelpCircle } from "lucide-react";
import { MOCK_ACCOUNTS } from "../data/mockBills";
import { TRANSLATIONS } from "../data/translations";

export default function Header({
  language,
  setLanguage,
  isSeniorMode,
  setIsSeniorMode,
  isMuted,
  setIsMuted,
  speechRate,
  setSpeechRate,
  currentAccount,
  onSelectAccount,
  onOpenHelp
}) {
  const t = TRANSLATIONS[language]?.app || TRANSLATIONS.hi.app;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-orange-200/80 shadow-xs">
      {/* Top Government & Safety Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-700 text-white text-[11px] px-3 py-1 flex items-center justify-between font-medium">
        <div className="flex items-center gap-1.5 truncate">
          <span className="bg-white/20 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider shrink-0">
            {t.uppclDemo}
          </span>
          <span className="truncate sm:hidden">{t.secureVoice}</span>
          <span className="hidden sm:inline">{t.bbpsAuthorized}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping"></span>
          <span className="hidden sm:inline text-[11px]">{t.secureVoice}</span>
          <span className="sm:hidden text-[10px] font-bold">BBPS</span>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        {/* Row 1: Brand + Language Switcher (Always neat on mobile) */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <h1 className="text-base sm:text-xl font-extrabold tracking-tight text-slate-900 truncate">
                  {t.name} <span className="text-orange-600">{t.hindiName}</span>
                </h1>
                <span className="hidden sm:inline bg-orange-100 text-orange-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                  {t.aiVoiceBadge}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium truncate">
                "{t.tagline}"
              </p>
            </div>
          </div>

          {/* Language Selector visible right on top row on mobile */}
          <div className="inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200 text-[11px] sm:text-xs shrink-0 md:hidden">
            <button
              onClick={() => setLanguage("hi")}
              className={`px-2 py-1 rounded-lg font-medium transition cursor-pointer ${
                language === "hi"
                  ? "bg-white text-orange-700 shadow-xs font-bold"
                  : "text-slate-600"
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => setLanguage("hinglish")}
              className={`px-2 py-1 rounded-lg font-medium transition cursor-pointer ${
                language === "hinglish"
                  ? "bg-white text-orange-700 shadow-xs font-bold"
                  : "text-slate-600"
              }`}
            >
              Hinglish
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-2 py-1 rounded-lg font-medium transition cursor-pointer ${
                language === "en"
                  ? "bg-white text-orange-700 shadow-xs font-bold"
                  : "text-slate-600"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Row 2 (Mobile scrollable pill bar) / Desktop right toolbar */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5 md:pb-0 md:justify-end">
          {/* Desktop Language Selector */}
          <div className="hidden md:inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200 text-xs shrink-0">
            <button
              onClick={() => setLanguage("hi")}
              className={`px-2.5 py-1 rounded-lg font-medium transition cursor-pointer ${
                language === "hi"
                  ? "bg-white text-orange-700 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => setLanguage("hinglish")}
              className={`px-2.5 py-1 rounded-lg font-medium transition cursor-pointer ${
                language === "hinglish"
                  ? "bg-white text-orange-700 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Hinglish
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-2.5 py-1 rounded-lg font-medium transition cursor-pointer ${
                language === "en"
                  ? "bg-white text-orange-700 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              English
            </button>
          </div>

          {/* Senior Citizen / Buzurg Mode Toggle */}
          <button
            onClick={() => setIsSeniorMode(!isSeniorMode)}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold border transition cursor-pointer shrink-0 ${
              isSeniorMode
                ? "bg-amber-100 border-amber-400 text-amber-900 shadow-xs"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-amber-600" />
            <span>{isSeniorMode ? t.seniorModeActive : t.seniorMode}</span>
          </button>

          {/* Speech Rate Control */}
          <button
            onClick={() => {
              if (speechRate === 0.8) setSpeechRate(1.0);
              else if (speechRate === 1.0) setSpeechRate(1.2);
              else setSpeechRate(0.8);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition cursor-pointer shrink-0"
          >
            <span>{t.speed}</span>
            <span className="font-bold text-orange-600">
              {speechRate === 0.8 ? "0.8x" : speechRate === 1.0 ? "1.0x" : "1.2x"}
            </span>
          </button>

          {/* Mute / Unmute Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-1.5 rounded-xl border text-xs transition cursor-pointer shrink-0 ${
              isMuted
                ? "bg-red-50 border-red-200 text-red-600"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
            title={isMuted ? t.soundOff : t.soundOn}
            aria-label="Toggle Sound"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-600" />}
          </button>

          {/* Switch Demo Consumer Account Dropdown */}
          <select
            value={currentAccount.consumerNo}
            onChange={(e) => onSelectAccount(e.target.value)}
            className="text-[11px] sm:text-xs bg-orange-50 border border-orange-200 text-orange-950 font-medium rounded-xl px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer shrink-0"
            aria-label="Select Demo Account"
          >
            {Object.values(MOCK_ACCOUNTS).map((acc) => (
              <option key={acc.consumerNo} value={acc.consumerNo}>
                👤 {acc.name.split(" ")[0]} (₹{acc.currentBill})
              </option>
            ))}
          </select>

          {/* Help Modal trigger */}
          <button
            onClick={onOpenHelp}
            className="flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-orange-600 p-1.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 transition cursor-pointer shrink-0"
            title={t.help}
            aria-label="Help"
          >
            <HelpCircle className="w-4 h-4 text-orange-600" />
          </button>
        </div>
      </div>
    </header>
  );
}
