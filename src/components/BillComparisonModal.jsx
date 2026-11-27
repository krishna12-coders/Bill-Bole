import React from "react";
import { X, Volume2, TrendingUp, BarChart3, Lightbulb } from "lucide-react";
import { formatINR } from "../utils/formatters";
import { TRANSLATIONS } from "../data/translations";

export default function BillComparisonModal({
  isOpen,
  onClose,
  bill,
  language,
  onSpeakExplanation,
  isSpeaking
}) {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language]?.billComparison || TRANSLATIONS.hi.billComparison;
  const currentUnits = bill.unitsConsumed;
  const prevUnits = bill.previousUnits;
  const unitDiff = currentUnits - prevUnits;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-orange-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white p-5 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg sm:text-xl">
                {t.title}
              </h3>
              <p className="text-xs text-orange-100">
                {t.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onSpeakExplanation}
              className={`p-2 rounded-xl transition flex items-center gap-1.5 text-xs font-bold cursor-pointer ${
                isSpeaking
                  ? "bg-white text-orange-700 shadow-md animate-pulse"
                  : "bg-white/20 hover:bg-white/30 text-white"
              }`}
              title={t.btnListen}
            >
              <Volume2 className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isSpeaking ? t.btnListening : t.btnListen}
              </span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Audio Explanation Notice */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
              <Volume2 className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-amber-900 text-sm">
                {t.audioNoticeTitle}
              </h4>
              <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                {bill.explanationText[language] || bill.explanationText.hinglish}
              </p>
            </div>
          </div>

          {/* Month-over-Month Comparison Visual Cards */}
          <div>
            <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-orange-600" />
              <span>{t.comparisonHeading}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Previous Month Card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase">
                  <span>{t.prevMonth}</span>
                  <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    {t.prevTag}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-2xl font-black text-slate-700">
                    {formatINR(bill.previousBillAmount)}
                  </span>
                  <span className="text-sm font-bold text-slate-600">
                    {prevUnits} {t.units}
                  </span>
                </div>
                {/* Visual Bar */}
                <div className="w-full bg-slate-200 h-3 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-slate-500 h-full rounded-full"
                    style={{ width: `${(prevUnits / currentUnits) * 100}%` }}
                  />
                </div>
              </div>

              {/* Current Month Card */}
              <div className="p-4 rounded-2xl bg-orange-50 border-2 border-orange-300">
                <div className="flex items-center justify-between text-xs font-bold text-orange-800 uppercase">
                  <span>{t.currMonth}</span>
                  <span className="text-orange-800 bg-orange-200 px-2 py-0.5 rounded font-black">
                    {t.higherTag.replace("{diff}", unitDiff)}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="text-2xl font-black text-orange-700">
                    {formatINR(bill.currentBill)}
                  </span>
                  <span className="text-sm font-bold text-orange-900">
                    {currentUnits} {t.units}
                  </span>
                </div>
                {/* Visual Bar */}
                <div className="w-full bg-orange-200 h-3 rounded-full mt-2 overflow-hidden">
                  <div className="bg-orange-600 h-full rounded-full w-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Itemized Tariff Slabs Breakdown */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <h4 className="font-bold text-slate-800 text-sm mb-3">
              {t.breakdownHeading}
            </h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-600">
                  {t.slab1}
                </span>
                <span className="font-bold text-slate-800">
                  ₹{bill.breakdown.slab1.amount}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-600">
                  {t.slab2}
                </span>
                <span className="font-bold text-slate-800">
                  ₹{bill.breakdown.slab2.amount}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-600">
                  {t.fixedCharges}
                </span>
                <span className="font-bold text-slate-800">
                  ₹{bill.breakdown.fixedCharges}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-600">
                  {t.electricityDuty}
                </span>
                <span className="font-bold text-slate-800">
                  ₹{bill.breakdown.electricityDuty}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-600">
                  {t.meterRentSurcharge}
                </span>
                <span className="font-bold text-slate-800">
                  ₹{bill.breakdown.meterRent + bill.breakdown.regulatorySurcharge}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200">
                <span className="text-slate-600">
                  {t.pastDues}
                </span>
                <span className="font-bold text-slate-800">
                  ₹{bill.breakdown.pastDues}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-black text-slate-900">
                <span>{t.totalPayable}</span>
                <span className="text-orange-600 font-black">
                  {formatINR(bill.currentBill)}
                </span>
              </div>
            </div>
          </div>

          {/* Energy Saving Tips */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-2">
              <Lightbulb className="w-4 h-4 text-emerald-600" />
              <span>{t.tipsTitle}</span>
            </div>
            <ul className="text-xs text-emerald-800 space-y-1.5 list-disc pl-5">
              <li>{t.tip1}</li>
              <li>{t.tip2}</li>
              <li>{t.tip3}</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition cursor-pointer"
          >
            {t.btnClose}
          </button>
        </div>
      </div>
    </div>
  );
}
