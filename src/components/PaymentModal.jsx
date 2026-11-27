import React, { useState } from "react";
import { X, ShieldAlert, CheckCircle2, Clock, AlertOctagon, Smartphone, Building2, Lock, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { formatINR, generateTransactionId, getCurrentIndianDate, getCurrentIndianTime } from "../utils/formatters";
import { soundEffects } from "../utils/speech";
import { TRANSLATIONS } from "../data/translations";

export default function PaymentModal({
  isOpen,
  onClose,
  bill,
  language,
  onPaymentComplete,
  onPaymentPending,
  onPaymentFail
}) {
  const [selectedMethod, setSelectedMethod] = useState("upi_phonepe");
  const [isProcessing, setIsProcessing] = useState(false);
  const [simOutcome, setSimOutcome] = useState("success"); // 'success' | 'pending' | 'failed'
  const [processingStep, setProcessingStep] = useState("");

  if (!isOpen) return null;

  const t = TRANSLATIONS[language]?.payment || TRANSLATIONS.hi.payment;

  const handleStartPayment = () => {
    setIsProcessing(true);
    setProcessingStep(t.processingStep1);

    setTimeout(() => {
      setProcessingStep(t.processingStep2);
    }, 1200);

    setTimeout(() => {
      setProcessingStep(t.processingStep3);
    }, 2400);

    setTimeout(() => {
      setIsProcessing(false);
      const txnId = generateTransactionId();
      const paymentDetails = {
        txnId,
        amount: bill.currentBill,
        date: getCurrentIndianDate(),
        time: getCurrentIndianTime(),
        method: selectedMethod,
        consumerNo: bill.consumerNo,
        consumerName: language === "hi" ? bill.hindiName || bill.name : bill.name,
        discom: bill.discom,
        status: simOutcome
      };

      if (simOutcome === "failed") {
        soundEffects.playAlert();
        onPaymentFail(paymentDetails);
      } else if (simOutcome === "pending") {
        soundEffects.playAlert();
        onPaymentPending(paymentDetails);
      } else {
        soundEffects.playSuccess();
        // Trigger celebratory confetti for success only
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        onPaymentComplete(paymentDetails);
      }
    }, 3600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-emerald-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">
                {t.title}
              </h3>
              <p className="text-xs text-emerald-100">
                {t.subtitle}
              </p>
            </div>
          </div>
          {!isProcessing && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* CRITICAL SECURITY WARNING BANNER */}
          <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-amber-950 text-sm">
                {t.securityRuleTitle}
              </h4>
              <p className="text-xs text-amber-900 mt-1 leading-relaxed font-medium">
                {t.securityRuleDesc}
              </p>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-2">
              <span>{t.consumer}</span>
              <span className="text-slate-900 font-bold">
                {language === "hi" ? bill.hindiName || bill.name : bill.name}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-2">
              <span>{t.consumerId}</span>
              <span className="font-mono font-bold text-slate-800">{bill.maskedConsumerNo}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-3">
              <span>{t.billingPeriod}</span>
              <span className="text-slate-700">{bill.billingCycle}</span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
              <span className="font-bold text-slate-800 text-sm">{t.totalAmount}</span>
              <span className="text-2xl font-black text-emerald-700">
                {formatINR(bill.currentBill)}
              </span>
            </div>
          </div>

          {/* Payment Method Selector */}
          {!isProcessing && (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                {t.paymentModeTitle}
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setSelectedMethod("upi_phonepe")}
                  className={`p-3 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    selectedMethod === "upi_phonepe"
                      ? "bg-purple-50 border-purple-500 text-purple-900 font-bold ring-2 ring-purple-300"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-purple-600" />
                  <span>PhonePe UPI</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod("upi_gpay")}
                  className={`p-3 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    selectedMethod === "upi_gpay"
                      ? "bg-blue-50 border-blue-500 text-blue-900 font-bold ring-2 ring-blue-300"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-blue-600" />
                  <span>Google Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod("upi_paytm")}
                  className={`p-3 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    selectedMethod === "upi_paytm"
                      ? "bg-cyan-50 border-cyan-500 text-cyan-900 font-bold ring-2 ring-cyan-300"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-cyan-600" />
                  <span>Paytm UPI</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMethod("netbanking")}
                  className={`p-3 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    selectedMethod === "netbanking"
                      ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold ring-2 ring-emerald-300"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.netBanking}</span>
                </button>
              </div>

              {/* 3-State Simulator Selector: Success, Pending, Failure */}
              <div className="mt-4 p-3 rounded-2xl bg-slate-100 border border-slate-200 text-xs">
                <span className="font-bold text-slate-700 block mb-2">
                  {t.simulationTitle}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSimOutcome("success")}
                    className={`py-1.5 px-2 rounded-xl font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                      simOutcome === "success"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t.simSuccess}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSimOutcome("pending")}
                    className={`py-1.5 px-2 rounded-xl font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                      simOutcome === "pending"
                        ? "bg-amber-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{t.simPending}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSimOutcome("failed")}
                    className={`py-1.5 px-2 rounded-xl font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                      simOutcome === "failed"
                        ? "bg-red-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <AlertOctagon className="w-3.5 h-3.5" />
                    <span>{t.simFailed}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Processing Indicator */}
          {isProcessing && (
            <div className="py-6 text-center space-y-4">
              <Loader2 className="w-12 h-12 text-emerald-600 animate-spin mx-auto" />
              <div>
                <p className="font-bold text-slate-900 text-base">
                  {processingStep}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {t.processingWarning}
                </p>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-emerald-600 h-2.5 rounded-full animate-pulse w-3/4"></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {!isProcessing && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-100 transition cursor-pointer"
            >
              {t.btnCancel}
            </button>
            <button
              onClick={handleStartPayment}
              className="w-full flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-lg shadow-emerald-600/30 transition transform active:scale-98 cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>
                {t.btnPay.replace("{amount}", formatINR(bill.currentBill))}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
