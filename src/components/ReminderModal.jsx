import React, { useState } from "react";
import { X, Bell, CheckCircle2, MessageSquare, Phone, Calendar, Clock } from "lucide-react";
import { TRANSLATIONS } from "../data/translations";

export default function ReminderModal({
  isOpen,
  onClose,
  bill,
  language,
  onSetReminderConfirm
}) {
  const [channel, setChannel] = useState("whatsapp");
  const [daysBefore, setDaysBefore] = useState("2");
  const [mobileNumber, setMobileNumber] = useState(bill.mobile || "+91 98765 43210");
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const t = TRANSLATIONS[language]?.reminder || TRANSLATIONS.hi.reminder;

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => {
      onSetReminderConfirm({
        channel,
        daysBefore,
        mobileNumber
      });
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-orange-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-white" />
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
            {t.desc} ({bill.dueDate})
          </p>

          {/* Alert Timing Selection */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
              {t.timingTitle}
            </label>
            <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setDaysBefore("2")}
                className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                  daysBefore === "2"
                    ? "bg-orange-50 border-orange-500 text-orange-900 font-bold ring-2 ring-orange-200"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <Clock className="w-4 h-4 mx-auto mb-1 text-orange-600" />
                <span>{t.daysBefore2}</span>
              </button>

              <button
                type="button"
                onClick={() => setDaysBefore("1")}
                className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                  daysBefore === "1"
                    ? "bg-orange-50 border-orange-500 text-orange-900 font-bold ring-2 ring-orange-200"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <Clock className="w-4 h-4 mx-auto mb-1 text-amber-600" />
                <span>{t.daysBefore1}</span>
              </button>

              <button
                type="button"
                onClick={() => setDaysBefore("0")}
                className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                  daysBefore === "0"
                    ? "bg-orange-50 border-orange-500 text-orange-900 font-bold ring-2 ring-orange-200"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <Calendar className="w-4 h-4 mx-auto mb-1 text-red-600" />
                <span>{t.sameDay}</span>
              </button>
            </div>
          </div>

          {/* Delivery Channel */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
              {t.channelTitle}
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setChannel("whatsapp")}
                className={`p-3 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                  channel === "whatsapp"
                    ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold ring-2 ring-emerald-200"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>{t.whatsapp}</span>
              </button>

              <button
                type="button"
                onClick={() => setChannel("sms")}
                className={`p-3 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                  channel === "sms"
                    ? "bg-blue-50 border-blue-500 text-blue-900 font-bold ring-2 ring-blue-200"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>{t.sms}</span>
              </button>
            </div>
          </div>

          {/* Mobile Number Field */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
              {t.mobileNumberLabel}
            </label>
            <input
              type="text"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="w-full px-3 py-2 text-sm font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {isSaved && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{t.successToast}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            {t.btnCancel}
          </button>
          <button
            onClick={handleSave}
            disabled={isSaved}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t.btnSave}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
