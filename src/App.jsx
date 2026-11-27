import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import VoiceHero from "./components/VoiceHero";
import BillCard from "./components/BillCard";
import BillComparisonModal from "./components/BillComparisonModal";
import PaymentModal from "./components/PaymentModal";
import ReceiptModal from "./components/ReceiptModal";
import ReminderModal from "./components/ReminderModal";
import ComplaintModal from "./components/ComplaintModal";
import ConsumerNumberModal from "./components/ConsumerNumberModal";
import HelpModal from "./components/HelpModal";
import TranscriptDrawer from "./components/TranscriptDrawer";
import ErrorRecoveryBanner from "./components/ErrorRecoveryBanner";

import { MOCK_ACCOUNTS, DEFAULT_CONSUMER_ID } from "./data/mockBills";
import {
  classifyIntent,
  detectLanguage,
  RESPONSES,
  groupDigitsForSpeech,
  parseSpokenDigits
} from "./data/dialogueFlow";
import { TRANSLATIONS } from "./data/translations";
import {
  speechSynthesizer,
  createSpeechRecognizer,
  soundEffects
} from "./utils/speech";
import { getCurrentIndianTime } from "./utils/formatters";
import { ShieldCheck } from "lucide-react";

export default function App() {
  // 1. Language State with localStorage Persistence (Section 4 Requirement)
  const [language, setLanguageState] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("bill_bole_lang");
      if (saved && (saved === "hi" || saved === "hinglish" || saved === "en")) {
        return saved;
      }
    }
    return "hi";
  });

  const setLanguage = (newLang) => {
    setLanguageState(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("bill_bole_lang", newLang);
    }
  };

  // App Accounts & Consumer Data
  const [accounts, setAccounts] = useState(MOCK_ACCOUNTS);
  const [selectedConsumerId, setSelectedConsumerId] = useState(DEFAULT_CONSUMER_ID);
  const currentAccount = accounts[selectedConsumerId] || accounts[DEFAULT_CONSUMER_ID];

  // Accessibility Controls
  const [isSeniorMode, setIsSeniorMode] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speechRate, setSpeechRate] = useState(0.95);

  // Voice Interaction State
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [micPermissionError, setMicPermissionError] = useState(false);
  const [errorBanner, setErrorBanner] = useState(null); // 'noise' | 'unclear' | 'silence' | 'network' | 'invalid_number'

  // Conversation & Flow State
  const [step, setStep] = useState("welcome");
  const [tempConsumerNo, setTempConsumerNo] = useState("");
  const [messages, setMessages] = useState(() => [
    {
      sender: "assistant",
      text: RESPONSES.welcome.hi,
      time: getCurrentIndianTime(),
      audioReplayText: RESPONSES.welcome.hi
    }
  ]);

  // Modals
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const [isComplaintOpen, setIsComplaintOpen] = useState(false);
  const [isConsumerModalOpen, setIsConsumerModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);

  // Active receipt details
  const [currentReceiptDetails, setCurrentReceiptDetails] = useState(null);

  // Recognition ref
  const recognizerRef = useRef(null);
  const silenceTimerRef = useRef(null);

  const t = TRANSLATIONS[language]?.app || TRANSLATIONS.hi.app;
  const fc = TRANSLATIONS[language]?.featureCards || TRANSLATIONS.hi.featureCards;

  // Sync mute and rate with speech engine
  useEffect(() => {
    speechSynthesizer.setMuted(isMuted);
  }, [isMuted]);

  useEffect(() => {
    speechSynthesizer.setRate(speechRate);
  }, [speechRate]);

  // Add Assistant Response Helper
  const addAssistantMessage = (text, lang = language) => {
    // Prevent Bill Bole from hearing its own TTS voice through the mic
    if (isListening) {
      stopListening();
    }

    const newMsg = {
      sender: "assistant",
      text,
      time: getCurrentIndianTime(),
      audioReplayText: text
    };
    setMessages((prev) => [...prev, newMsg]);

    // Speak aloud using SpeechSynthesis
    setIsSpeaking(true);
    speechSynthesizer.speak(text, {
      lang,
      rate: speechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false)
    });
  };

  // Add User Message Helper
  const addUserMessage = (text) => {
    const newMsg = {
      sender: "user",
      text,
      time: getCurrentIndianTime()
    };
    setMessages((prev) => [...prev, newMsg]);
    setCurrentTranscript(text);
    setInterimTranscript("");
  };

  // Initial Welcome Audio Prompt on Load
  useEffect(() => {
    const welcomeText = RESPONSES.welcome[language] || RESPONSES.welcome.hi;
    const timer = setTimeout(() => {
      speechSynthesizer.speak(welcomeText, {
        lang: language,
        rate: speechRate,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false)
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [language, speechRate]);

  // Reset Silence Timer
  const resetSilenceTimer = () => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = setTimeout(() => {
      if (isListening) {
        stopListening();
        setErrorBanner("silence");
        const silenceMsg = RESPONSES.silenceReminder[language] || RESPONSES.silenceReminder.hinglish;
        addAssistantMessage(silenceMsg);
      }
    }, 9000);
  };

  // Start Speech Recognition
  const startListening = () => {
    setErrorBanner(null);
    setMicPermissionError(false);

    // Stop speaking if assistant is currently talking
    if (isSpeaking) {
      speechSynthesizer.stop();
      setIsSpeaking(false);
    }

    const recognizer = createSpeechRecognizer({
      lang: language === "en" ? "en-IN" : "hi-IN",
      onStart: () => {
        setIsListening(true);
        setInterimTranscript("");
        resetSilenceTimer();
      },
      onInterim: (text) => {
        setInterimTranscript(text);
        resetSilenceTimer();
      },
      onResult: (finalText) => {
        setIsListening(false);
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        handleUserSpeechInput(finalText);
      },
      onError: (err) => {
        setIsListening(false);
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        if (err === "not-allowed" || err === "service-not-allowed") {
          setMicPermissionError(true);
        } else if (err === "no-speech") {
          setErrorBanner("silence");
        } else {
          setErrorBanner("noise");
        }
      },
      onEnd: () => {
        setIsListening(false);
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      }
    });

    if (!recognizer) {
      setMicPermissionError(true);
      return;
    }

    recognizerRef.current = recognizer;
    try {
      recognizer.start();
    } catch (e) {
      console.warn("Recognizer start failed:", e);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognizerRef.current) {
      try {
        recognizerRef.current.stop();
      } catch {}
    }
    setIsListening(false);
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleStopSpeaking = () => {
    speechSynthesizer.stop();
    setIsSpeaking(false);
  };

  // Core Dialogue Management: Process user speech or text input
  const handleUserSpeechInput = (rawText) => {
    if (!rawText || !rawText.trim()) {
      setErrorBanner("unclear");
      return;
    }

    // Auto-detect language if natural
    const detected = detectLanguage(rawText);
    const activeLang = language === "en" ? "en" : detected;

    addUserMessage(rawText);
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      processDialogueLogic(rawText, activeLang);
    }, 400);
  };

  const processDialogueLogic = (rawText, lang) => {
    const classification = classifyIntent(rawText);
    const intent = classification.intent;

    // 1. Language Change via Voice (Section 4 Requirement!)
    if (intent === "CHANGE_LANGUAGE" && classification.lang) {
      const newLang = classification.lang;
      setLanguage(newLang);
      const confMsg = RESPONSES.languageSwitched[newLang] || RESPONSES.languageSwitched.hi;
      addAssistantMessage(confMsg, newLang);
      return;
    }

    // 2. Safety Intent: Mention of PIN / Password
    if (intent === "MENTIONED_PIN") {
      const pinMsg = RESPONSES.pinWarning[lang] || RESPONSES.pinWarning.hi;
      addAssistantMessage(pinMsg, lang);
      return;
    }

    // 3. If currently waiting for consumer number confirmation
    if (step === "confirming_consumer_no") {
      if (intent === "CONFIRM_YES") {
        const targetNo = tempConsumerNo || DEFAULT_CONSUMER_ID;
        const matched = accounts[targetNo] || accounts[DEFAULT_CONSUMER_ID];
        setSelectedConsumerId(matched.consumerNo);
        setStep("bill_retrieved");

        const msgObj = RESPONSES.billRetrieved(matched);
        const reply = msgObj[lang] || msgObj.hinglish;
        addAssistantMessage(reply, lang);
        return;
      } else if (intent === "CONFIRM_NO") {
        setStep("awaiting_consumer_no");
        const retryMsg = {
          hi: "कोई बात नहीं। कृपया अपना सही 10 अंकों का कंज्यूमर नंबर दोबारा बताएं।",
          hinglish: "Koi baat nahi. Kripya apna sahi 10-digit consumer number dobara batayein.",
          en: "No problem. Please state your correct 10-digit consumer number again."
        };
        addAssistantMessage(retryMsg[lang] || retryMsg.hinglish, lang);
        return;
      }
    }

    // 4. If user provides a consumer number
    if (intent === "PROVIDE_CONSUMER_NO" || classification.number) {
      const num = classification.number || parseSpokenDigits(rawText);
      const cleanNum = num.replace(/[^0-9]/g, "");

      if (cleanNum.length >= 8) {
        setTempConsumerNo(cleanNum);
        setStep("confirming_consumer_no");
        const grouped = groupDigitsForSpeech(cleanNum);
        const msgObj = RESPONSES.confirmConsumerNumber(grouped);
        const reply = msgObj[lang] || msgObj.hinglish;
        addAssistantMessage(reply, lang);
        return;
      } else {
        setErrorBanner("invalid_number");
        const errMsg = RESPONSES.invalidNumber[lang] || RESPONSES.invalidNumber.hi;
        addAssistantMessage(errMsg, lang);
        return;
      }
    }

    // 5. Step 2: User asks "Haan, mera bill check karo" OR confirms "Haan" in welcome step
    if (intent === "CHECK_BILL" || (step === "welcome" && intent === "CONFIRM_YES")) {
      if (step === "welcome") {
        setStep("awaiting_consumer_no");
        const askMsg = RESPONSES.askConsumerNumber[lang] || RESPONSES.askConsumerNumber.hi;
        addAssistantMessage(askMsg, lang);
        return;
      } else {
        setStep("bill_retrieved");
        const msgObj = RESPONSES.billRetrieved(currentAccount);
        const reply = msgObj[lang] || msgObj.hinglish;
        addAssistantMessage(reply, lang);
        return;
      }
    }

    // 6. Step 4: User asks "Mera bill itna zyada kyun aaya?"
    if (intent === "EXPLAIN_BILL") {
      setIsComparisonOpen(true);
      const msgObj = RESPONSES.explainBill();
      const reply = msgObj[lang] || msgObj.hinglish;
      addAssistantMessage(reply, lang);
      return;
    }

    // 7. Step 5: User says "Mujhe bill pay karna hai"
    if (intent === "PAY_BILL") {
      if (currentAccount.isPaid) {
        const msgObj = RESPONSES.alreadyPaid(currentAccount.paymentDetails?.txnId);
        const reply = msgObj[lang] || msgObj.hinglish;
        addAssistantMessage(reply, lang);
        setCurrentReceiptDetails(currentAccount.paymentDetails);
        setIsReceiptOpen(true);
        return;
      }

      setStep("confirming_payment");
      const msgObj = RESPONSES.confirmPayment(currentAccount);
      const reply = msgObj[lang] || msgObj.hinglish;
      addAssistantMessage(reply, lang);
      return;
    }

    // If in confirming payment step and user says yes or no
    if (step === "confirming_payment") {
      if (intent === "CONFIRM_YES") {
        setIsPaymentOpen(true);
        return;
      }
      if (intent === "CONFIRM_NO") {
        setStep("bill_retrieved");
        const cancelMsg = {
          hi: "ठीक है, पेमेंट रद्द कर दिया गया है। आप चाहें तो बिल का हिसाब देख सकते हैं।",
          hinglish: "Theek hai, payment cancel kar diya gaya hai. Aap chahein toh bill details dekh sakte hain.",
          en: "Okay, payment has been cancelled. You can review your bill details anytime."
        };
        addAssistantMessage(cancelMsg[lang] || cancelMsg.hinglish, lang);
        return;
      }
    }

    // 8. Step 7: Follow-up queries:
    // 8a. Previous month bill ("Pichhle mahine ka bill dikhao")
    if (intent === "ASK_PREVIOUS_BILL") {
      const msgObj = RESPONSES.previousBill(currentAccount);
      const reply = msgObj[lang] || msgObj.hinglish;
      addAssistantMessage(reply, lang);
      return;
    }

    // 8b. Due Date ("Meri next due date kab hai?")
    if (intent === "ASK_DUE_DATE") {
      const msgObj = RESPONSES.nextDueDate(currentAccount);
      const reply = msgObj[lang] || msgObj.hinglish;
      addAssistantMessage(reply, lang);
      return;
    }

    // 8c. Set Reminder ("Payment reminder laga do")
    if (intent === "SET_REMINDER") {
      setIsReminderOpen(true);
      const remMsg = RESPONSES.setReminder[lang] || RESPONSES.setReminder.hi;
      addAssistantMessage(remMsg, lang);
      return;
    }

    // 8d. Register Complaint ("Mujhe bill ki complaint karni hai")
    if (intent === "REGISTER_COMPLAINT") {
      setIsComplaintOpen(true);
      const compMsg = {
        hi: "मैंने शिकायत दर्ज करने का फॉर्म खोल दिया है। अपनी समस्या बताएं, हम तुरंत UPPCL में टिकट दर्ज करेंगे।",
        hinglish: "Maine grievance portal open kar diya hai. Kripya apni pareshani batayein.",
        en: "I have opened the grievance desk. Please specify the issue to register a ticket with UPPCL."
      };
      addAssistantMessage(compMsg[lang] || compMsg.hi, lang);
      return;
    }

    // 8e. Help
    if (intent === "HELP") {
      setIsHelpOpen(true);
      return;
    }

    // Unclear or unknown intent
    setErrorBanner("unclear");
    const fallbackMsg = RESPONSES.unclearSpeech[lang] || RESPONSES.unclearSpeech.hi;
    addAssistantMessage(fallbackMsg, lang);
  };

  // Quick Prompt Trigger (Simulates voice command with audio)
  const handleQuickPrompt = (promptText) => {
    soundEffects.playMicStart();
    handleUserSpeechInput(promptText);
  };

  // Payment Success Handler (Step 6)
  const handlePaymentComplete = (paymentDetails) => {
    setIsPaymentOpen(false);

    // Update account state to PAID
    setAccounts((prev) => ({
      ...prev,
      [selectedConsumerId]: {
        ...prev[selectedConsumerId],
        isPaid: true,
        isPending: false,
        paymentDetails
      }
    }));

    setStep("payment_success");
    setCurrentReceiptDetails(paymentDetails);

    const msgObj = RESPONSES.paymentSuccess();
    const reply = msgObj[language] || msgObj.hinglish;
    addAssistantMessage(reply, language);

    // Open Digital Receipt modal
    setTimeout(() => {
      setIsReceiptOpen(true);
    }, 1500);
  };

  // Payment Pending Handler (Step 6)
  const handlePaymentPending = (paymentDetails) => {
    setIsPaymentOpen(false);

    setAccounts((prev) => ({
      ...prev,
      [selectedConsumerId]: {
        ...prev[selectedConsumerId],
        isPaid: false,
        isPending: true,
        paymentDetails
      }
    }));

    setStep("payment_pending");
    setCurrentReceiptDetails(paymentDetails);

    const msgObj = RESPONSES.paymentPending();
    const reply = msgObj[language] || msgObj.hinglish;
    addAssistantMessage(reply, language);

    setTimeout(() => {
      setIsReceiptOpen(true);
    }, 1500);
  };

  // Payment Failure Handler (Step 6)
  const handlePaymentFail = (paymentDetails) => {
    setIsPaymentOpen(false);
    setCurrentReceiptDetails(paymentDetails);

    const failMsg = RESPONSES.paymentFailed[language] || RESPONSES.paymentFailed.hi;
    addAssistantMessage(failMsg, language);

    setTimeout(() => {
      setIsReceiptOpen(true);
    }, 1500);
  };

  // Reminder Set Confirmation
  const handleReminderConfirm = () => {
    const text = RESPONSES.setReminder[language] || RESPONSES.setReminder.hi;
    addAssistantMessage(text, language);
  };

  // Complaint Submitted Handler
  const handleComplaintSubmitted = (data) => {
    const msgObj = RESPONSES.complaintRegistered(data.ticketId);
    const reply = msgObj[language] || msgObj.hi;
    addAssistantMessage(reply, language);
  };

  // Manual or Spoken Consumer Number submission
  const handleConsumerNumberSubmit = (newNumber) => {
    setIsConsumerModalOpen(false);
    const clean = newNumber.replace(/[^0-9]/g, "");

    if (accounts[clean]) {
      setSelectedConsumerId(clean);
      setStep("bill_retrieved");
      const matched = accounts[clean];
      const msgObj = RESPONSES.billRetrieved(matched);
      addAssistantMessage(msgObj[language] || msgObj.hinglish, language);
    } else {
      // Mock new account registration with default UPPCL structure
      const newAcc = {
        ...currentAccount,
        consumerNo: clean,
        maskedConsumerNo: clean.slice(0, 4) + "••••" + clean.slice(-2),
        name: language === "hi" ? "उपभोक्ता (New Consumer)" : "New Consumer",
        currentBill: 1250,
        isPaid: false
      };
      setAccounts((prev) => ({ ...prev, [clean]: newAcc }));
      setSelectedConsumerId(clean);
      setStep("bill_retrieved");
      const msgObj = RESPONSES.billRetrieved(newAcc);
      addAssistantMessage(msgObj[language] || msgObj.hinglish, language);
    }
  };

  // Audio Replay from Conversation History
  const handleReplayAudio = (text) => {
    speechSynthesizer.speak(text, {
      lang: language,
      rate: speechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false)
    });
  };

  // Account switch from top dropdown
  const handleSelectAccount = (accNo) => {
    setSelectedConsumerId(accNo);
    const target = accounts[accNo];
    if (target) {
      const msgObj = RESPONSES.billRetrieved(target);
      addAssistantMessage(msgObj[language] || msgObj.hinglish, language);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-slate-100/90 text-slate-900 ${
        isSeniorMode ? "text-base" : "text-sm"
      }`}
    >
      {/* Top Application Header with Accessibility & Language Controls */}
      <Header
        language={language}
        setLanguage={setLanguage}
        isSeniorMode={isSeniorMode}
        setIsSeniorMode={setIsSeniorMode}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        speechRate={speechRate}
        setSpeechRate={setSpeechRate}
        currentAccount={currentAccount}
        onSelectAccount={handleSelectAccount}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-3 sm:p-6 space-y-4 sm:space-y-6">
        {/* Error / Recovery Banner for Noise, Silence, or Network */}
        <ErrorRecoveryBanner
          errorType={errorBanner}
          onRetry={startListening}
          onDismiss={() => setErrorBanner(null)}
          language={language}
        />

        {/* Center Voice Interaction Hero Section */}
        <VoiceHero
          isListening={isListening}
          isSpeaking={isSpeaking}
          isProcessing={isProcessing}
          currentTranscript={currentTranscript}
          interimTranscript={interimTranscript}
          onToggleListen={toggleListening}
          onQuickPrompt={handleQuickPrompt}
          onStopSpeaking={handleStopSpeaking}
          micPermissionError={micPermissionError}
          isSeniorMode={isSeniorMode}
          language={language}
          onOpenTranscript={() => setIsTranscriptOpen(true)}
          hasMessages={messages.length > 0}
        />

        {/* Electricity Bill Information Card */}
        <BillCard
          bill={currentAccount}
          isSeniorMode={isSeniorMode}
          language={language}
          onExplainBill={() => {
            setIsComparisonOpen(true);
            const msgObj = RESPONSES.explainBill();
            addAssistantMessage(msgObj[language] || msgObj.hinglish, language);
          }}
          onPayBill={() => {
            if (currentAccount.isPaid) {
              setCurrentReceiptDetails(currentAccount.paymentDetails);
              setIsReceiptOpen(true);
            } else {
              setStep("confirming_payment");
              const msgObj = RESPONSES.confirmPayment(currentAccount);
              addAssistantMessage(msgObj[language] || msgObj.hinglish, language);
              setIsPaymentOpen(true);
            }
          }}
          onViewReceipt={() => {
            setCurrentReceiptDetails(currentAccount.paymentDetails);
            setIsReceiptOpen(true);
          }}
          onSetReminder={() => setIsReminderOpen(true)}
          onOpenComplaint={() => setIsComplaintOpen(true)}
          onChangeConsumerNo={() => setIsConsumerModalOpen(true)}
        />

        {/* Interactive Feature Cards for Elderly & Rural Users */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Bill Explanation Insight */}
          <div
            onClick={() => {
              setIsComparisonOpen(true);
              const msgObj = RESPONSES.explainBill();
              addAssistantMessage(msgObj[language] || msgObj.hinglish, language);
            }}
            className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-orange-300 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition">
                ⚡
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                {fc.card1Title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {fc.card1Desc}
              </p>
            </div>
            <span className="text-xs font-bold text-orange-700 mt-4 flex items-center gap-1 group-hover:translate-x-1 transition">
              <span>{fc.card1Action}</span> →
            </span>
          </div>

          {/* Card 2: Voice Grievance & Complaints */}
          <div
            onClick={() => setIsComplaintOpen(true)}
            className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-red-300 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition">
                ⚠️
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                {fc.card2Title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {fc.card2Desc}
              </p>
            </div>
            <span className="text-xs font-bold text-red-700 mt-4 flex items-center gap-1 group-hover:translate-x-1 transition">
              <span>{fc.card2Action}</span> →
            </span>
          </div>

          {/* Card 3: Due Date Reminder */}
          <div
            onClick={() => setIsReminderOpen(true)}
            className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mb-3 group-hover:scale-105 transition">
                ⏰
              </div>
              <h3 className="font-bold text-slate-900 text-base">
                {fc.card3Title}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {fc.card3Desc}
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 mt-4 flex items-center gap-1 group-hover:translate-x-1 transition">
              <span>{fc.card3Action}</span> →
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-6 bg-white border-t border-slate-200 pt-5 pb-20 sm:py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            <strong>{t.name} ({t.hindiName})</strong> - {t.subTagline}.
          </p>
          <div className="flex items-center gap-4 text-slate-600 font-medium">
            <button onClick={() => setIsHelpOpen(true)} className="hover:text-orange-600 cursor-pointer">
              {t.help}
            </button>
            <span>•</span>
            <button onClick={() => setIsTranscriptOpen(true)} className="hover:text-orange-600 cursor-pointer">
              {t.conversation} ({messages.length})
            </button>
            <span>•</span>
            <span className="text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> BBPS Verified
            </span>
          </div>
        </div>
      </footer>

      {/* Floating Action Button: Open Conversation Drawer */}
      <div className="fixed bottom-5 right-5 z-20">
        <button
          onClick={() => setIsTranscriptOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-xl hover:scale-105 transition cursor-pointer"
        >
          <span>💬 {t.viewConversation}</span>
          {messages.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-orange-600 text-white text-[11px] font-black flex items-center justify-center">
              {messages.length}
            </span>
          )}
        </button>
      </div>

      {/* All Application Modals */}
      <BillComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        bill={currentAccount}
        language={language}
        onSpeakExplanation={() => {
          const msgObj = RESPONSES.explainBill();
          addAssistantMessage(msgObj[language] || msgObj.hinglish, language);
        }}
        isSpeaking={isSpeaking}
      />

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        bill={currentAccount}
        language={language}
        onPaymentComplete={handlePaymentComplete}
        onPaymentPending={handlePaymentPending}
        onPaymentFail={handlePaymentFail}
      />

      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        bill={currentAccount}
        paymentDetails={currentReceiptDetails || currentAccount.paymentDetails}
        language={language}
      />

      <ReminderModal
        isOpen={isReminderOpen}
        onClose={() => setIsReminderOpen(false)}
        bill={currentAccount}
        language={language}
        onSetReminderConfirm={handleReminderConfirm}
      />

      <ComplaintModal
        isOpen={isComplaintOpen}
        onClose={() => setIsComplaintOpen(false)}
        bill={currentAccount}
        language={language}
        onComplaintSubmitted={handleComplaintSubmitted}
      />

      <ConsumerNumberModal
        isOpen={isConsumerModalOpen}
        onClose={() => setIsConsumerModalOpen(false)}
        onSubmitNumber={handleConsumerNumberSubmit}
        initialNumber={currentAccount.consumerNo}
        language={language}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        language={language}
      />

      <TranscriptDrawer
        isOpen={isTranscriptOpen}
        onClose={() => setIsTranscriptOpen(false)}
        messages={messages}
        onSendMessage={handleUserSpeechInput}
        onReplayAudio={handleReplayAudio}
        onClearHistory={() => setMessages([])}
        language={language}
        isSeniorMode={isSeniorMode}
      />
    </div>
  );
}
