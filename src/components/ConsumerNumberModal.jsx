import React, { useState } from "react";
import { X, Hash, AlertCircle } from "lucide-react";
import { groupDigitsForSpeech } from "../data/dialogueFlow";
import { MOCK_ACCOUNTS } from "../data/mockBills";
import { TRANSLATIONS } from "../data/translations";

export default function ConsumerNumberModal({
  isOpen,
  onClose,
  onSubmitNumber,
  initialNumber = "",
  language
}) {
  const [inputVal, setInputVal] = useState(initialNumber);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const t = TRANSLATIONS[language]?.consumerModal || TRANSLATIONS.hi.consumerModal;

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = inputVal.replace(/[^0-9]/g, "");
    if (clean.length < 8) {
      setError(t.errorMinDigits);
      return;
    }
    setError("");
    onSubmitNumber(clean);
  };

  const handleSelectDemo = (no) => {
    setInputVal(no);
    setError("");
    onSubmitNumber(no);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-orange-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-white" />
            <h3 className="font-bold text-lg">
              {t.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600">
            {t.desc}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                {t.accountLabel}
              </label>
              <div className="relative">
                <input
                  type="text"
                  maxLength={12}
                  value={inputVal}
                  onChange={(e) => {
                    setInputVal(e.target.value.replace(/[^0-9]/g, ""));
                    setError("");
                  }}
                  placeholder={t.placeholder}
                  className="w-full pl-3 pr-10 py-3 text-lg font-mono font-bold tracking-widest rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-900"
                />
              </div>
              {inputVal && (
                <p className="text-xs text-orange-700 font-semibold mt-1">
                  {t.speechGrouping} <strong>{groupDigitsForSpeech(inputVal)}</strong>
                </p>
              )}
            </div>

            {error && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm transition shadow-sm cursor-pointer"
            >
              {t.btnVerify}
            </button>
          </form>

          {/* Quick Demo Pickers */}
          <div className="pt-3 border-t border-slate-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              {t.demoTitle}
            </span>
            <div className="space-y-1.5">
              {Object.values(MOCK_ACCOUNTS).map((acc) => (
                <button
                  key={acc.consumerNo}
                  type="button"
                  onClick={() => handleSelectDemo(acc.consumerNo)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-300 text-left flex items-center justify-between text-xs transition cursor-pointer"
                >
                  <div>
                    <span className="font-bold text-slate-800">
                      {language === "hi" ? acc.hindiName || acc.name : acc.name}
                    </span>
                    <span className="text-slate-500 block font-mono">{acc.consumerNo}</span>
                  </div>
                  <span className="font-extrabold text-orange-700 bg-white px-2 py-1 rounded-md border border-slate-200">
                    ₹{acc.currentBill}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
