import React, { useState } from "react";
import { X, CheckCircle2, Clock, AlertOctagon, Printer, Share2, MessageSquare, Zap, ShieldCheck } from "lucide-react";
import { formatINR } from "../utils/formatters";
import { TRANSLATIONS } from "../data/translations";

export default function ReceiptModal({
  isOpen,
  onClose,
  bill,
  paymentDetails,
  language
}) {
  const [shareSuccess, setShareSuccess] = useState("");

  if (!isOpen || !paymentDetails) return null;

  const t = TRANSLATIONS[language]?.receipt || TRANSLATIONS.hi.receipt;
  const status = paymentDetails.status || "success";

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const statusText = status === "success" ? "PAID" : status === "pending" ? "PENDING" : "FAILED";
    const message = `*UPPCL Bijli Bill Payment Receipt (Bill Bole)*%0A%0A` +
      `*Consumer:* ${paymentDetails.consumerName}%0A` +
      `*Consumer No:* ${paymentDetails.consumerNo}%0A` +
      `*Amount Paid:* ${formatINR(paymentDetails.amount)}%0A` +
      `*Txn ID:* ${paymentDetails.txnId}%0A` +
      `*Date:* ${paymentDetails.date} at ${paymentDetails.time}%0A` +
      `*Status:* ${statusText}%0A%0A` +
      `_Securely processed via Bill Bole AI Assistant & BBPS_`;

    window.open(`https://api.whatsapp.com/send?text=${message}`, "_blank");
    setShareSuccess(t.whatsappToast);
    setTimeout(() => setShareSuccess(""), 3000);
  };

  const handleSMSShare = () => {
    setShareSuccess(t.smsToast);
    setTimeout(() => setShareSuccess(""), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border-2 border-emerald-300">
        {/* Header */}
        <div className={`text-white p-5 flex items-center justify-between sticky top-0 z-10 print:hidden ${status === "success"
            ? "bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-800"
            : status === "pending"
              ? "bg-gradient-to-r from-amber-700 via-orange-800 to-amber-800"
              : "bg-gradient-to-r from-red-700 via-rose-800 to-red-800"
          }`}>
          <div className="flex items-center gap-2">
            {status === "success" ? (
              <CheckCircle2 className="w-6 h-6 text-emerald-300" />
            ) : status === "pending" ? (
              <Clock className="w-6 h-6 text-amber-300" />
            ) : (
              <AlertOctagon className="w-6 h-6 text-rose-300" />
            )}
            <h3 className="font-bold text-lg">
              {t.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Receipt Paper Container */}
        <div className="p-6 space-y-5 print:p-0" id="printable-receipt">
          {/* Official Government of UP & UPPCL Header */}
          <div className="text-center pb-4 border-b-2 border-dashed border-slate-300">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-2 ${status === "success"
                ? "bg-emerald-100 text-emerald-800"
                : status === "pending"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-red-100 text-red-800"
              }`}>
              <Zap className="w-7 h-7" />
            </div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">
              {t.uppclHeader}
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              {t.discomHeader}
            </p>
            <p className="text-[11px] text-slate-500">
              {t.bbpsReceipt}
            </p>

            {/* Status Stamp */}
            <div className="mt-3">
              {status === "success" && (
                <span className="inline-block border-2 border-emerald-600 bg-emerald-50 text-emerald-700 px-4 py-1 rounded-lg font-black text-sm uppercase tracking-widest rotate-[-2deg]">
                  {t.stampPaid}
                </span>
              )}
              {status === "pending" && (
                <span className="inline-block border-2 border-amber-600 bg-amber-50 text-amber-700 px-4 py-1 rounded-lg font-black text-sm uppercase tracking-widest rotate-[-2deg]">
                  {t.stampPending}
                </span>
              )}
              {status === "failed" && (
                <span className="inline-block border-2 border-red-600 bg-red-50 text-red-700 px-4 py-1 rounded-lg font-black text-sm uppercase tracking-widest rotate-[-2deg]">
                  {t.stampFailed}
                </span>
              )}
            </div>
          </div>

          {/* Amount Paid Highlight */}
          <div className={`rounded-2xl p-4 text-center border ${status === "success"
              ? "bg-emerald-50/80 border-emerald-200"
              : status === "pending"
                ? "bg-amber-50/80 border-amber-200"
                : "bg-red-50/80 border-red-200"
            }`}>
            <span className="text-xs font-bold uppercase tracking-wider block text-slate-600">
              {t.amountPaidLabel}
            </span>
            <span className={`text-3xl sm:text-4xl font-black block my-1 ${status === "success" ? "text-emerald-700" : status === "pending" ? "text-amber-700" : "text-red-700"
              }`}>
              {formatINR(paymentDetails.amount)}
            </span>
            <span className="text-xs text-slate-600 font-medium">
              {t.wordsLabel}
            </span>
          </div>

          {/* Status Specific Notice */}
          {status === "pending" && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium leading-relaxed">
              {t.pendingNotice}
            </div>
          )}
          {status === "failed" && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 font-medium leading-relaxed">
              {t.failedNotice}
            </div>
          )}

          {/* Key Transaction Details Table */}
          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-medium">{t.txnIdLabel}</span>
              <span className="font-mono font-bold text-slate-900 select-all">
                {paymentDetails.txnId}
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-medium">{t.consumerNoLabel}</span>
              <span className="font-mono font-bold text-slate-900">
                {paymentDetails.consumerNo}
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-medium">{t.consumerNameLabel}</span>
              <span className="font-bold text-slate-900">
                {paymentDetails.consumerName}
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-medium">{t.dateTimeLabel}</span>
              <span className="font-semibold text-slate-800">
                {paymentDetails.date}, {paymentDetails.time}
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-medium">{t.modeLabel}</span>
              <span className="font-bold text-slate-800 uppercase">
                UPI / BHIM BBPS
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-medium">{t.cycleLabel}</span>
              <span className="font-semibold text-slate-800">
                {bill.billingCycle}
              </span>
            </div>

            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-500 font-medium">{t.meterLabel}</span>
              <span className="font-mono font-semibold text-slate-800">
                {bill.meterNo}
              </span>
            </div>
          </div>

          {/* QR Code Simulation & Security Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-200">
            {/* SVG QR Code Simulation */}
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-slate-900 p-1.5 rounded-lg flex items-center justify-center shrink-0">
                <div className="w-full h-full bg-white grid grid-cols-4 grid-rows-4 gap-0.5 p-1">
                  <div className="bg-black col-span-2 row-span-2"></div>
                  <div className="bg-black col-span-1"></div>
                  <div className="bg-black"></div>
                  <div className="bg-black"></div>
                  <div className="bg-black col-span-2 row-span-2"></div>
                  <div className="bg-black"></div>
                </div>
              </div>
              <div className="text-[11px] text-slate-500">
                <span className="font-bold text-slate-700 block">{t.qrLabel}</span>
                {t.serverRegistered}
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-2.5 py-1.5 rounded-xl border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold">{t.bbpsVerified}</span>
            </div>
          </div>

          {/* Share Feedback Toast */}
          {shareSuccess && (
            <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-bold text-center animate-in fade-in">
              {shareSuccess}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 print:hidden">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{t.btnPrint}</span>
            </button>

            <button
              onClick={handleWhatsAppShare}
              className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{t.btnWhatsApp}</span>
            </button>

            <button
              onClick={handleSMSShare}
              className="px-3.5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.btnSms}</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
          >
            {t.btnContinue}
          </button>
        </div>
      </div>
    </div>
  );
}
