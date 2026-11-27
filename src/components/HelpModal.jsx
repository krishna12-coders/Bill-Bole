import React from "react";
import { X, HelpCircle, Mic, ShieldAlert, Sparkles, Globe } from "lucide-react";
import { TRANSLATIONS } from "../data/translations";

export default function HelpModal({ isOpen, onClose, language }) {
  if (!isOpen) return null;

  const t = TRANSLATIONS[language]?.helpModal || TRANSLATIONS.hi.helpModal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-orange-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-5 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-white" />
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

        <div className="p-6 space-y-5 text-sm text-slate-700">
          {/* Welcome & Motto */}
          <div className="text-center pb-3 border-b border-slate-200">
            <h4 className="text-base font-extrabold text-slate-900">
              {t.tagline}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              {t.desc}
            </p>
          </div>

          {/* Voice Commands Guide */}
          <div>
            <h5 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5 text-xs uppercase tracking-wider text-orange-700">
              <Mic className="w-4 h-4" />
              <span>{t.commandsTitle}</span>
            </h5>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-slate-900">{t.cmd1Title}</p>
                <p className="text-slate-600">{t.cmd1Desc}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-slate-900">{t.cmd2Title}</p>
                <p className="text-slate-600">{t.cmd2Desc}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-slate-900">{t.cmd3Title}</p>
                <p className="text-slate-600">{t.cmd3Desc}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-slate-900">{t.cmd4Title}</p>
                <p className="text-slate-600">{t.cmd4Desc}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-bold text-slate-900">{t.cmd5Title}</p>
                <p className="text-slate-600">{t.cmd5Desc}</p>
              </div>
              <div className="p-2.5 rounded-xl bg-orange-50/70 border border-orange-200">
                <p className="font-bold text-orange-950 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-orange-600" />
                  <span>{t.cmd6Title}</span>
                </p>
                <p className="text-orange-900">{t.cmd6Desc}</p>
              </div>
            </div>
          </div>

          {/* Dialect Support Info */}
          <div className="p-3.5 rounded-2xl bg-orange-50 border border-orange-200 flex items-start gap-2.5">
            <Sparkles className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-bold text-orange-950 block">{t.dialectTitle}</span>
              <p className="text-orange-900 mt-0.5 leading-relaxed">
                {t.dialectDesc}
              </p>
            </div>
          </div>

          {/* Security Alert */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-bold text-amber-950 block">{t.securityTitle}</span>
              <p className="text-amber-900 mt-0.5 leading-relaxed">
                {t.securityDesc}
              </p>
            </div>
          </div>

          {/* Helpline info */}
          <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 flex items-center justify-between">
            <span>{t.helpline}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition cursor-pointer"
          >
            {t.btnClose}
          </button>
        </div>
      </div>
    </div>
  );
}
