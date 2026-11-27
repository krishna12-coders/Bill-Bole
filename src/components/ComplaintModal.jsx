import React, { useState } from "react";
import { X, AlertTriangle, CheckCircle2, FileText, PhoneCall } from "lucide-react";
import { generateComplaintId } from "../utils/formatters";
import { COMPLAINT_CATEGORIES } from "../data/dialogueFlow";
import { TRANSLATIONS } from "../data/translations";

export default function ComplaintModal({
  isOpen,
  onClose,
  bill,
  language,
  onComplaintSubmitted
}) {
  const [category, setCategory] = useState("high_bill");
  const [description, setDescription] = useState("");
  const [ticketId, setTicketId] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const t = TRANSLATIONS[language]?.complaint || TRANSLATIONS.hi.complaint;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newId = generateComplaintId();
    setTicketId(newId);
    setIsSubmitted(true);

    onComplaintSubmitted({
      ticketId: newId,
      category,
      consumerNo: bill.consumerNo,
      discom: bill.discom
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 border-red-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-700 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-300" />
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
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-slate-600">
                {t.portalDesc}
              </p>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  {t.catTitle}
                </label>
                <div className="space-y-1.5">
                  {COMPLAINT_CATEGORIES.map((cat) => (
                    <label
                      key={cat.id}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition ${
                        category === cat.id
                          ? "bg-red-50 border-red-500 text-red-950 font-bold ring-1 ring-red-400"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <input
                        type="radio"
                        name="complaintCategory"
                        value={cat.id}
                        checked={category === cat.id}
                        onChange={() => setCategory(cat.id)}
                        className="text-red-600 focus:ring-red-500"
                      />
                      <span>{cat[language] || cat.hinglish || cat.en}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  {t.detailsLabel}
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t.detailsPlaceholder}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                <span>Consumer: <strong>{language === "hi" ? bill.hindiName || bill.name : bill.name}</strong></span>
                <span className="font-mono">({bill.maskedConsumerNo})</span>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.btnSubmit}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="py-4 text-center space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900">
                  {t.successHeading}
                </h4>
                <div className="mt-2 p-3 rounded-2xl bg-slate-100 border border-slate-300 inline-block">
                  <span className="text-[11px] font-bold text-slate-500 uppercase block">
                    {t.trackingLabel}
                  </span>
                  <span className="text-lg font-mono font-black text-red-700 select-all">
                    {ticketId}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 text-left space-y-1">
                <p className="font-bold">{t.slaNotice}</p>
                <p>{t.inspectionNotice}</p>
                <p className="flex items-center gap-1 mt-1 text-slate-700">
                  <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
                  <span>{t.helplineText}</span>
                </p>
              </div>

              <button
                onClick={onClose}
                className="w-full px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
              >
                {t.btnReturn}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
