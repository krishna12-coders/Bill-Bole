import React from "react";
import { Zap, Calendar, User, FileText, ChevronRight, CheckCircle2, AlertTriangle, ShieldCheck, Clock, HelpCircle, Receipt } from "lucide-react";
import { formatINR, maskConsumerNumber } from "../utils/formatters";
import { TRANSLATIONS } from "../data/translations";

export default function BillCard({
  bill,
  isSeniorMode,
  language,
  onExplainBill,
  onPayBill,
  onViewReceipt,
  onSetReminder,
  onOpenComplaint,
  onChangeConsumerNo
}) {
  const isPaid = bill.isPaid;
  const isPending = bill.isPending;
  const t = TRANSLATIONS[language]?.billCard || TRANSLATIONS.hi.billCard;

  const usageDiff = bill.unitsConsumed - bill.previousUnits;
  const usageText = t.usageText
    .replace("{units}", bill.unitsConsumed)
    .replace("{diff}", usageDiff);

  return (
    <div className="bg-white rounded-3xl border-2 border-orange-200/90 shadow-xl overflow-hidden transition-all">
      {/* Header Banner - UPPCL & BBPS official branding */}
      <div className="bg-gradient-to-r from-slate-900 via-orange-950 to-slate-900 text-white p-3.5 sm:p-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-500/20 border border-orange-400/40 flex items-center justify-center text-orange-400 shrink-0">
            <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm sm:text-lg font-bold tracking-tight text-white truncate">
                UPPCL
                <span className="hidden sm:inline"> — {bill.discom}</span>
              </h2>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                {t.verifiedBbps}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-orange-200/80 truncate">
              {bill.subDivision}
            </p>
          </div>
        </div>

        {/* Paid / Unpaid / Pending Status Badge */}
        <div className="shrink-0">
          {isPaid ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-sm font-bold bg-emerald-500 text-white shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{t.statusPaid}</span>
            </span>
          ) : isPending ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-sm font-bold bg-amber-500 text-slate-950 shadow-sm animate-pulse">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{t.statusPending}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-sm font-bold bg-amber-500 text-slate-950 shadow-sm animate-pulse">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{t.statusUnpaid}</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Bill Details Section */}
      <div className="p-4 sm:p-6">
        {/* Prominent Amount & Due Date Highlight (First thing seen on mobile!) */}
        <div className="mb-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50/90 via-orange-50/60 to-amber-50/90 border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
          <div className="text-center sm:text-left w-full sm:w-auto">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-600">
              {t.totalAmountLabel}
            </span>
            <div className="flex items-baseline justify-center sm:justify-start gap-2 mt-0.5">
              <span
                className={`font-black tracking-tight ${
                  isPaid ? "text-emerald-700" : "text-slate-950"
                } ${isSeniorMode ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}
              >
                {formatINR(bill.currentBill)}
              </span>
              {isPaid && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {t.paidTag}
                </span>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 font-medium">
              {usageText}
            </p>
          </div>

          <div className="bg-white px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl border border-orange-200 shadow-xs text-center sm:text-right w-full sm:w-auto sm:min-w-[190px]">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              {t.dueDateLabel}
            </span>
            <p className={`font-black text-orange-700 mt-0.5 ${isSeniorMode ? "text-lg sm:text-xl" : "text-base sm:text-lg"}`}>
              {bill.dueDate}
            </p>
            {!isPaid && (
              <span className="inline-block mt-1 text-[10px] sm:text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                {t.penaltyNotice}
              </span>
            )}
          </div>
        </div>

        {/* Compact Consumer Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pb-4 border-b border-slate-100">
          {/* Consumer Info */}
          <div className="flex items-start gap-2 col-span-2 md:col-span-1">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 mt-0.5">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                {t.consumerNameLabel}
              </span>
              <p className={`font-bold text-slate-900 truncate ${isSeniorMode ? "text-base" : "text-sm"}`}>
                {language === "hi" ? bill.hindiName || bill.name : bill.name}
              </p>
              <span className="text-[11px] text-slate-500 block truncate">
                {bill.address}
              </span>
            </div>
          </div>

          {/* Consumer Number with Change Action */}
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0 mt-0.5">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block truncate">
                {t.consumerIdLabel}
              </span>
              <p className="font-mono font-bold text-slate-800 tracking-wider text-xs sm:text-sm">
                {maskConsumerNumber(bill.consumerNo)}
              </p>
              <button
                onClick={onChangeConsumerNo}
                className="text-[11px] font-semibold text-orange-600 hover:text-orange-800 hover:underline mt-0.5 cursor-pointer"
              >
                {t.changeNo}
              </button>
            </div>
          </div>

          {/* Billing Cycle */}
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block truncate">
                {t.billingPeriodLabel}
              </span>
              <p className="font-semibold text-slate-800 text-xs sm:text-sm">
                {bill.billingCycle}
              </p>
              <span className="text-[11px] text-slate-500 block truncate">
                {bill.meterNo} ({bill.sanctionedLoad})
              </span>
            </div>
          </div>
        </div>

        {/* Primary Action Buttons Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-4">
          <button
            onClick={onExplainBill}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-2xl bg-orange-100/80 hover:bg-orange-200/90 text-orange-950 font-bold border border-orange-300 transition shadow-xs cursor-pointer group"
          >
            <HelpCircle className="w-5 h-5 text-orange-700 shrink-0" />
            <span className={isSeniorMode ? "text-base" : "text-sm sm:text-base"}>
              {t.btnExplain}
            </span>
          </button>

          {!isPaid ? (
            <button
              onClick={onPayBill}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-extrabold shadow-lg shadow-emerald-600/30 transition transform active:scale-98 cursor-pointer"
            >
              <Zap className="w-5 h-5 fill-current shrink-0" />
              <span className={isSeniorMode ? "text-lg" : "text-base"}>
                {t.btnPayNow.replace("{amount}", formatINR(bill.currentBill))}
              </span>
              <ChevronRight className="w-5 h-5 shrink-0" />
            </button>
          ) : (
            <button
              onClick={onViewReceipt}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold shadow-lg shadow-blue-600/30 transition transform active:scale-98 cursor-pointer"
            >
              <Receipt className="w-5 h-5 shrink-0" />
              <span className={isSeniorMode ? "text-lg" : "text-base"}>
                {t.btnViewReceipt}
              </span>
            </button>
          )}
        </div>

        {/* Secondary Quick Links */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-medium">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onSetReminder}
              className="hover:text-orange-700 font-semibold flex items-center gap-1 py-1 px-1.5 rounded hover:bg-slate-50 transition cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 text-orange-600" />
              <span>{t.btnReminder}</span>
            </button>

            <span className="text-slate-300">•</span>

            <button
              onClick={onOpenComplaint}
              className="hover:text-red-700 font-semibold flex items-center gap-1 py-1 px-1.5 rounded hover:bg-slate-50 transition cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.btnComplaint}</span>
            </button>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200 w-full sm:w-auto justify-center sm:justify-start">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>{t.securityBanner}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
