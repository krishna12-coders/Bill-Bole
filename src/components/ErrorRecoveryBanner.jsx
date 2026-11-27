import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { TRANSLATIONS } from "../data/translations";

export default function ErrorRecoveryBanner({
  errorType,
  onRetry,
  onDismiss,
  language
}) {
  if (!errorType) return null;

  const t = TRANSLATIONS[language]?.errors || TRANSLATIONS.hi.errors;

  const contentMap = {
    noise: {
      title: t.noiseTitle,
      desc: t.noiseDesc,
      action: t.noiseAction
    },
    unclear: {
      title: t.unclearTitle,
      desc: t.unclearDesc,
      action: t.unclearAction
    },
    silence: {
      title: t.silenceTitle,
      desc: t.silenceDesc,
      action: t.silenceAction
    },
    network: {
      title: t.networkTitle,
      desc: t.networkDesc,
      action: t.networkAction
    },
    invalid_number: {
      title: t.invalidNumberTitle,
      desc: t.invalidNumberDesc,
      action: t.invalidNumberAction
    }
  };

  const item = contentMap[errorType] || contentMap.unclear;

  return (
    <div className="p-4 rounded-2xl bg-amber-50/95 border-2 border-amber-300 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left animate-in fade-in">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center shrink-0 mt-0.5">
          <AlertCircle className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-amber-950 text-sm">
            {item.title}
          </h4>
          <p className="text-xs text-amber-900 mt-0.5 leading-relaxed font-medium">
            {item.desc}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-3 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{item.action}</span>
          </button>
        )}
        <button
          onClick={onDismiss}
          className="text-xs text-amber-800 hover:text-amber-950 font-bold px-2 py-1 rounded cursor-pointer"
        >
          {t.btnDismiss}
        </button>
      </div>
    </div>
  );
}
