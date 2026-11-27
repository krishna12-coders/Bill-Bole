// Dialogue Flow, Intent Recognition and Multilingual Responses for Bill Bole

export const QUICK_PROMPTS = [
  {
    label: "Haan, mera bill check karo",
    hi: "हाँ, मेरा बिल चेक करो",
    hinglish: "Haan, mera bill check karo",
    en: "Yes, check my bill",
    intent: "CHECK_BILL"
  },
  {
    label: "Mera bill itna zyada kyun aaya?",
    hi: "मेरा बिल इतना ज़्यादा क्यों आया?",
    hinglish: "Mera bill itna zyada kyun aaya?",
    en: "Why is my bill so high?",
    intent: "EXPLAIN_BILL"
  },
  {
    label: "Mujhe bill pay karna hai",
    hi: "मुझे बिल पे करना है",
    hinglish: "Mujhe bill pay karna hai",
    en: "I want to pay my bill",
    intent: "PAY_BILL"
  },
  {
    label: "Pichhle mahine ka bill dikhao",
    hi: "पिछले महीने का बिल दिखाओ",
    hinglish: "Pichhle mahine ka bill dikhao",
    en: "Show previous month's bill",
    intent: "ASK_PREVIOUS_BILL"
  },
  {
    label: "Meri next due date kab hai?",
    hi: "मेरी अंतिम तारीख कब है?",
    hinglish: "Meri next due date kab hai?",
    en: "When is my next due date?",
    intent: "ASK_DUE_DATE"
  },
  {
    label: "Payment reminder laga do",
    hi: "पेमेंट रिमाइंडर लगा दो",
    hinglish: "Payment reminder laga do",
    en: "Set payment reminder",
    intent: "SET_REMINDER"
  },
  {
    label: "Mujhe bill ki complaint karni hai",
    hi: "बिल की शिकायत करनी है",
    hinglish: "Mujhe bill ki complaint karni hai",
    en: "Register bill complaint",
    intent: "REGISTER_COMPLAINT"
  }
];

export const COMPLAINT_CATEGORIES = [
  { id: "high_bill", hi: "अत्यधिक बिल आया है (Unusually High Bill)", hinglish: "Zyada bill aaya hai (High Bill)", en: "Unusually High Bill" },
  { id: "wrong_reading", hi: "मीटर रीडिंग गलत लिखी गई है (Incorrect Reading)", hinglish: "Galat meter reading (Incorrect Reading)", en: "Incorrect Meter Reading" },
  { id: "meter_fast", hi: "मीटर बहुत तेज़ भाग रहा है (Fast Meter)", hinglish: "Meter tez bhag raha hai (Fast Meter)", en: "Fast or Defective Meter" },
  { id: "power_cut", hi: "बिजली कटौती / लो वोल्टेज (Power Cut)", hinglish: "Bijli nahi aa rahi / Power Cut", en: "Frequent Outage / Low Voltage" },
  { id: "other", hi: "अन्य समस्या (Other Grievance)", hinglish: "Other Problem (Anya Samasya)", en: "Other Grievance" }
];

// Normalization for Devanagari, Awadhi, Bhojpuri, and UP/Hinglish ASR variations
export const DIALECT_MAP = [
  // Devanagari -> Romanized intent tokens
  { pattern: /(बिलवा|बिल)/g, replacement: " bill " },
  { pattern: /(बिजली|विद्युत|करंट|लाइट)/g, replacement: " electricity " },
  { pattern: /(चेक|जांच|जाँच|देखना|दिखाओ|दिखाइए|बताओ|बताएं|बताइए|कितना)/g, replacement: " check " },
  { pattern: /(ज़्यादा|ज्यादा|अधिक|बढ़|ढेर)/g, replacement: " zyada " },
  { pattern: /(क्यों|काहे|किसलिए|वजह|कारण)/g, replacement: " kyun " },
  { pattern: /(समझाओ|समझाइए|हिसाब|विस्तार)/g, replacement: " samjhao " },
  { pattern: /(पेमेंट|भुगतान|पे|भरना|भरो|जमा)/g, replacement: " pay " },
  { pattern: /(पिछले|पिछला|पुराना|पीछे)/g, replacement: " pichhle " },
  { pattern: /(महीने|महीना|माह)/g, replacement: " mahine " },
  { pattern: /(तारीख|तिथि|अंतिम|ड्यू डेट|लास्ट डेट|कब)/g, replacement: " due date " },
  { pattern: /(रिमाइंडर|याद|अलर्ट|सूचना)/g, replacement: " reminder " },
  { pattern: /(शिकायत|कंप्लेंट|कम्प्लेंट|मीटर|खराब)/g, replacement: " complaint " },
  { pattern: /(हिन्दी|हिंदी)/g, replacement: " hindi " },
  { pattern: /(हिंग्लिश)/g, replacement: " hinglish " },
  { pattern: /(इंग्लिश|अंग्रेजी|अंग्रेज़ी)/g, replacement: " english " },
  { pattern: /(में|मे)/g, replacement: " mein " },
  { pattern: /(बात)/g, replacement: " baat " },
  { pattern: /(बोलो|बोलिए)/g, replacement: " bolo " },
  { pattern: /(करो|कीजिए|कहिए)/g, replacement: " karo " },
  { pattern: /(हाँ|हां|जी|बिल्कुल|ठीक है|सही है|आगे बढ़ो)/g, replacement: " haan " },
  { pattern: /(नहीं|गलत|रद्द|रुको|मत करो)/g, replacement: " nahi " },
  { pattern: /(पिन|ओटीपी|पासवर्ड)/g, replacement: " pin " },
  { pattern: /(मदद|सहायता)/g, replacement: " help " },

  // Awadhi / Bhojpuri / Hinglish phonetic variants
  { pattern: /\b(bilwa|bila|billwa)\b/gi, replacement: "bill" },
  { pattern: /\b(kahe|kahey|kare|kyu|kyon)\b/gi, replacement: "kyun" },
  { pattern: /\b(etna|itnaa|jasti|bahute|dher|jada|jyada|zyaada)\b/gi, replacement: "zyada" },
  { pattern: /\b(aawa|aail|aawal|aayi gawa|aawa ba)\b/gi, replacement: "aaya" },
  { pattern: /\b(humke|hamke|hamaar|hamar)\b/gi, replacement: "mera" },
  { pattern: /\b(batayi|batawa|batao ji|bata din)\b/gi, replacement: "batao" },
  { pattern: /\b(bhugtan|bhare ke ba|jama kare ke ba|bharo)\b/gi, replacement: "pay" },
  { pattern: /\b(shikayat|sikayat|gussa|sikayt)\b/gi, replacement: "complaint" },
  { pattern: /\b(bijli|bijuri|current|light)\b/gi, replacement: "electricity" },
  { pattern: /\b(pichhla|pichila|pichle|pichla|previous|agla)\b/gi, replacement: "pichhle" },
  { pattern: /\b(kab tak|kab aayi|last date|due)\b/gi, replacement: "due date" },
  { pattern: /\b(yaad dilao|alert|suchna)\b/gi, replacement: "reminder" },
  { pattern: /\b(chek|kro)\b/gi, replacement: "check" }
];

export function normalizeInput(rawText) {
  let text = rawText.toLowerCase().trim();
  for (const { pattern, replacement } of DIALECT_MAP) {
    text = text.replace(pattern, replacement);
  }
  return text.replace(/\s+/g, " ").trim();
}

// Convert spoken Hindi or English number words to digit strings
export function parseSpokenDigits(text) {
  const wordToDigit = {
    // English words
    zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5",
    six: "6", seven: "7", eight: "8", nine: "9",
    // Hindi/Hinglish words
    shunya: "0", ek: "1", do: "2", teen: "3", char: "4", chaar: "4",
    paanch: "5", panch: "5", chhe: "6", chheh: "6", saat: "7", aath: "8",
    nau: "9", no: "9", das: "10", dus: "10", bees: "20", tees: "30",
    chalis: "40", chaliss: "40", pachas: "50", pachaas: "50",
    saath: "60", sattar: "70", assi: "80", nabbe: "90",
    // Devanagari numerals and words
    "०": "0", "१": "1", "२": "2", "३": "3", "४": "4", "५": "5", "६": "6", "७": "7", "८": "8", "९": "9",
    "शून्य": "0", "एक": "1", "दो": "2", "तीन": "3", "चार": "4", "पाँच": "5", "पांच": "5",
    "छह": "6", "छः": "6", "सात": "7", "आठ": "8", "नौ": "9", "दस": "10",
    "बीस": "20", "तीस": "30", "चालीस": "40", "पचास": "50"
  };

  // Check for raw consecutive digits first
  const rawDigits = text.replace(/[^0-9]/g, "");
  if (rawDigits.length >= 8) {
    return rawDigits;
  }

  // Tokenize words
  const words = text.toLowerCase().split(/[\s,.-]+/);
  let parsed = "";
  for (const w of words) {
    if (wordToDigit[w] !== undefined) {
      parsed += wordToDigit[w];
    } else if (/^\d+$/.test(w)) {
      parsed += w;
    }
  }

  return parsed;
}

// Format number in readable grouped pairs for voice readback confirmation
export function groupDigitsForSpeech(numberStr) {
  if (!numberStr) return "";
  const clean = numberStr.replace(/[^0-9]/g, "");
  const groups = [];
  for (let i = 0; i < clean.length; i += 2) {
    groups.push(clean.substring(i, i + 2));
  }
  return groups.join(" ");
}

// Detect language from text
export function detectLanguage(text) {
  const hasDevanagari = /[\u0900-\u097F]/.test(text);
  if (hasDevanagari) return "hi";

  const lower = text.toLowerCase();
  const hindiIndicators = [
    "mera", "meri", "humke", "hamar", "kitna", "aaya", "aayi", "hai", "hain", "karo", "batayein",
    "batao", "kyun", "zyada", "chahiye", "karunga", "bijli", "pichhle", "mahine", "haan", "nahi",
    "namaste", "dost", "shikayat", "bhejo", "karna"
  ];

  const matchCount = hindiIndicators.filter(word => lower.includes(word)).length;
  if (matchCount >= 2) return "hinglish";
  if (matchCount === 1 && !lower.includes("bill") && !lower.includes("pay")) return "hinglish";

  return "en";
}

// Intent Matcher
export function classifyIntent(rawText) {
  const text = normalizeInput(rawText);
  const lower = text.toLowerCase();

  // 1. Noise / Unclear
  if (!text || text.length < 2 || /^(\.|\?|uh+|ah+|hmm+|eh+|o+h+)$/i.test(text)) {
    return { intent: "UNCLEAR", confidence: 0.9 };
  }

  // 2. Voice Language Change Commands (Section 4 Requirement!)
  if (
    lower.includes("hindi mein") || lower.includes("hindi me") || lower.includes("hindi bolo") ||
    lower.includes("switch to hindi") || lower.includes("change to hindi") ||
    (lower.includes("hindi") && (lower.includes("baat") || lower.includes("bolo") || lower.includes("karo") || lower.includes("language")))
  ) {
    return { intent: "CHANGE_LANGUAGE", lang: "hi", confidence: 0.98 };
  }

  if (
    lower.includes("hinglish mein") || lower.includes("hinglish me") || lower.includes("hinglish bolo") ||
    lower.includes("switch to hinglish") || lower.includes("change to hinglish") ||
    (lower.includes("hinglish") && (lower.includes("baat") || lower.includes("bolo") || lower.includes("karo") || lower.includes("language")))
  ) {
    return { intent: "CHANGE_LANGUAGE", lang: "hinglish", confidence: 0.98 };
  }

  if (
    lower.includes("english mein") || lower.includes("english me") || lower.includes("english please") ||
    lower.includes("switch to english") || lower.includes("change to english") || lower.includes("speak in english") ||
    (lower.includes("english") && (lower.includes("baat") || lower.includes("bolo") || lower.includes("karo") || lower.includes("language")))
  ) {
    return { intent: "CHANGE_LANGUAGE", lang: "en", confidence: 0.98 };
  }

  // 3. Number Input (Spoken or typed consumer number)
  const extractedDigits = parseSpokenDigits(rawText);
  if (extractedDigits.length >= 8 || (/consumer/i.test(lower) && /\d+/.test(lower))) {
    return { intent: "PROVIDE_CONSUMER_NO", number: extractedDigits, confidence: 0.9 };
  }

  // 4. Safety: User mentions PIN / OTP / Password
  if (lower.includes("pin") || lower.includes("otp") || lower.includes("password")) {
    return { intent: "MENTIONED_PIN", confidence: 0.98 };
  }

  // 5. Follow-up: Previous Month Bill (Step 7 requirement: "Pichhle mahine ka bill dikhao")
  if (
    lower.includes("pichhle mahine") ||
    lower.includes("pichhle bill") ||
    lower.includes("pichhle") ||
    lower.includes("last month") ||
    lower.includes("previous bill") ||
    lower.includes("purana bill")
  ) {
    return { intent: "ASK_PREVIOUS_BILL", confidence: 0.95 };
  }

  // 6. Bill Explanation Intent (Step 4: "Mera bill itna zyada kyun aaya?")
  if (
    lower.includes("itna zyada") ||
    lower.includes("zyada kyun") ||
    lower.includes("kyun zyada") ||
    (lower.includes("kyun") && (lower.includes("zyada") || lower.includes("itna") || lower.includes("bill"))) ||
    lower.includes("kyun aaya") ||
    lower.includes("high bill") ||
    lower.includes("why is it high") ||
    lower.includes("why so high") ||
    lower.includes("bill explain") ||
    lower.includes("samjhao") ||
    lower.includes("kahe") ||
    lower.includes("zyada aaya") ||
    lower.includes("itna bill kyu")
  ) {
    return { intent: "EXPLAIN_BILL", confidence: 0.95 };
  }

  // 7. Follow-up: Next Due Date (Step 7: "Meri next due date kab hai?")
  if (
    lower.includes("due date") ||
    lower.includes("last date") ||
    lower.includes("kab tak") ||
    lower.includes("akhiri tarikh") ||
    lower.includes("next due") ||
    lower.includes("kab bharna")
  ) {
    return { intent: "ASK_DUE_DATE", confidence: 0.95 };
  }

  // 8. Follow-up: Reminder (Step 7: "Payment reminder laga do")
  if (
    lower.includes("reminder") ||
    lower.includes("yaad dila") ||
    lower.includes("alert") ||
    lower.includes("notification") ||
    lower.includes("suchna")
  ) {
    return { intent: "SET_REMINDER", confidence: 0.95 };
  }

  // 9. Follow-up: Complaint / Grievance (Step 7: "Mujhe bill ki complaint karni hai")
  if (
    lower.includes("complaint") ||
    lower.includes("shikayat") ||
    lower.includes("grievance") ||
    lower.includes("meter kharab") ||
    lower.includes("galat reading") ||
    lower.includes("light chali gayi") ||
    lower.includes("power cut")
  ) {
    return { intent: "REGISTER_COMPLAINT", confidence: 0.95 };
  }

  // 10. Payment Intent (Step 5: "Mujhe bill pay karna hai")
  if (
    lower.includes("bill pay") ||
    lower.includes("payment karna") ||
    lower.includes("pay karna") ||
    lower.includes("bharna hai") ||
    lower.includes("bill bharo") ||
    lower.includes("pay my bill") ||
    lower.includes("make payment") ||
    lower.includes("jama karna") ||
    lower.includes("bhugtan") ||
    lower.includes("upi se pay") ||
    lower.includes("pay now") ||
    (lower.includes("pay") && lower.includes("bill"))
  ) {
    return { intent: "PAY_BILL", confidence: 0.95 };
  }

  // 11. Bill Checking Intent (Step 2: "Haan, mera bill check karo")
  if (
    lower.includes("bill check") ||
    lower.includes("check bill") ||
    lower.includes("check my bill") ||
    lower.includes("bill kitna") ||
    lower.includes("kitna bill") ||
    lower.includes("bill dekhna") ||
    lower.includes("bijli ka bill") ||
    lower.includes("bill batao") ||
    lower.includes("what is my bill") ||
    lower.includes("how much is my bill") ||
    lower.includes("electricity bill") ||
    (lower.includes("bill") && (lower.includes("check") || lower.includes("batao") || lower.includes("dekho") || lower.includes("kitna")))
  ) {
    return { intent: "CHECK_BILL", confidence: 0.95 };
  }

  // 12. Affirmative (Confirmation)
  if (
    /^(haan|han|ha|yes|yep|yeah|sure|theek hai|sahii|sahi hai|bilkul|kar do|proceed|aage badho|agree|ok|okay|ha ji|haanji|ji)$/i.test(lower) ||
    lower.includes("haan aage") || lower.includes("yes proceed") || lower.includes("sahi hai") || lower.includes("haan pay") ||
    lower.includes("haan proceed") || lower.includes("proceed karo")
  ) {
    return { intent: "CONFIRM_YES", confidence: 0.95 };
  }

  // 13. Negative (Denial / Rejection)
  if (
    /^(nahi|nahin|na|no|nope|cancel|mat karo|ruko|stop|galat hai|galat|wrong|don't)$/i.test(lower) ||
    lower.includes("galat hai") || lower.includes("nahi karna") || lower.includes("cancel karo")
  ) {
    return { intent: "CONFIRM_NO", confidence: 0.95 };
  }

  // 14. Help / Instructions
  if (lower.includes("madad") || lower.includes("help") || lower.includes("kaise use karein")) {
    return { intent: "HELP", confidence: 0.9 };
  }

  // Fallback
  return { intent: "UNKNOWN", text: rawText, confidence: 0.3 };
}

// Spoken and display responses accurately reflecting prompt exact requirements
export const RESPONSES = {
  // Step 1: Welcome
  welcome: {
    hi: "नमस्ते! मैं बिल बोले हूँ। क्या आप अपना बिजली का बिल चेक करना चाहेंगे?",
    hinglish: "Namaste! Main Bill Bole hoon. Kya aap apna bijli ka bill check karna chahenge?",
    en: "Namaste! I am Bill Bole. Would you like to check your electricity bill?"
  },

  // Step 2: Consumer Number Prompt
  askConsumerNumber: {
    hi: "ज़रूर! कृपया अपना इलेक्ट्रिसिटी कंज्यूमर नंबर बताएं।",
    hinglish: "Zaroor! Kripya apna electricity consumer number batayein.",
    en: "Certainly! Please provide your electricity consumer number."
  },

  // Step 2: Confirmation of Recognized Digits
  confirmConsumerNumber: (grouped) => ({
    hi: `मैंने कंज्यूमर नंबर सुना: ${grouped}। क्या यह सही है? (हाँ या नहीं कहें)`,
    hinglish: `Maine consumer number samjha: ${grouped}. Kya yeh sahi hai? (Haan ya Nahi bolein)`,
    en: `I recognized consumer number: ${grouped}. Is this correct? (Say Yes or No)`
  }),

  // Step 3: Bill Retrieval
  billRetrieved: (bill) => ({
    hi: `आपका इस महीने का बिल ₹${bill.currentBill.toLocaleString("en-IN")} है और अंतिम तारीख ${bill.dueDate} है।`,
    hinglish: `Aapka is mahine ka bill ₹${bill.currentBill.toLocaleString("en-IN")} hai aur last date ${bill.dueDate} hai.`,
    en: `Your bill for this month is ₹${bill.currentBill.toLocaleString("en-IN")} and the due date is ${bill.dueDate}.`
  }),

  // Step 4: Bill Explanation
  explainBill: () => ({
    hi: "इस महीने आपकी बिजली की खपत पिछले महीने से ज़्यादा है। मैं आपको पूरा हिसाब विस्तार से समझा सकता हूँ।",
    hinglish: "Is mahine aapki electricity consumption pichhle mahine se zyada hai. Main aapko charges detail mein samjha sakta hoon.",
    en: "This month your electricity consumption is higher than last month. I can explain the charges in detail."
  }),

  // Step 5: Payment Prompt
  confirmPayment: (bill) => ({
    hi: `आप ₹${bill.currentBill.toLocaleString("en-IN")} का भुगतान करना चाहते हैं। क्या मैं पेमेंट के लिए आगे बढ़ूँ?`,
    hinglish: `Aap ₹${bill.currentBill.toLocaleString("en-IN")} ka payment karna chahte hain. Kya main payment proceed karun?`,
    en: `You want to pay ₹${bill.currentBill.toLocaleString("en-IN")}. Shall I proceed with the payment?`
  }),

  // PIN / OTP Safety Warning
  pinWarning: {
    hi: "सुरक्षा चेतावनी: हम आपसे कभी भी UPI PIN, पासवर्ड या OTP नहीं मांगते हैं। अपनी स्क्रीन पर खुद सुरक्षित रूप से पेमेंट करें।",
    hinglish: "Suraksha Nirdesh: Hum aapse kabhi bhi UPI PIN ya OTP nahi mangte. Voice par PIN kisi ko na batayein.",
    en: "Security Alert: We never ask for your UPI PIN, OTP or password. Never disclose your PIN through voice."
  },

  // Step 6: Payment Success
  paymentSuccess: () => ({
    hi: "आपका भुगतान सफलतापूर्वक पूरा हो गया है!",
    hinglish: "Aapka payment successfully complete ho gaya hai!",
    en: "Your payment has been successfully completed!"
  }),

  // Step 6: Payment Pending
  paymentPending: () => ({
    hi: "आपका भुगतान प्रक्रियाधीन (Pending) है। बैंक से पुष्टिकरण मिलते ही रसीद अपडेट हो जाएगी।",
    hinglish: "Aapka payment pending state mein hai. Bank se confirmation milte hi receipt update ho jayegi.",
    en: "Your payment is currently in a pending state. Receipt will update once confirmed by your bank."
  }),

  // Step 6: Payment Failed
  paymentFailed: {
    hi: "क्षमा करें, बैंक नेटवर्क से पेमेंट पूरा नहीं हो सका। आपके खाते से कोई पैसा नहीं कटा है। कृपया दोबारा प्रयास करें।",
    hinglish: "Maaf kijiye, bank network ki wajah se payment fail ho gaya. Kripya retry karein.",
    en: "Sorry, the payment could not be completed. No amount has been deducted. Please retry."
  },

  // Already Paid Protection
  alreadyPaid: (txnId) => ({
    hi: `यह बिल पहले ही भरा जा चुका है! रसीद नंबर: ${txnId || "BBPS-UP-SUCCESS"} है। आपको दोबारा भुगतान करने की आवश्यकता नहीं है।`,
    hinglish: `Yeh bill pehle hi pay ho chuka hai! Aapko dobara payment karne ki zaroorat nahi hai.`,
    en: `This bill has already been paid! You don't need to make duplicate payment.`
  }),

  // Step 7: Next Due Date
  nextDueDate: (bill) => ({
    hi: bill.isPaid
      ? "आपका इस महीने का बिल जमा हो चुका है। अगला बिल 5 जनवरी को बनेगा और अंतिम तारीख लगभग 20 जनवरी होगी।"
      : `आपके वर्तमान बिल की अंतिम तारीख ${bill.dueDate} है। कृपया पेनल्टी से बचने के लिए समय पर भुगतान करें।`,
    hinglish: bill.isPaid
      ? "Aapka vartaman bill chuka diya gaya hai. Agla bill 05 January ko aayega aur due date lagbhag 20 January hogi."
      : `Aapke current bill ki last date ${bill.dueDate} hai. Kripya timely payment karein.`,
    en: bill.isPaid
      ? "Your current bill has been settled. The next billing cycle starts 05 January with due date around 20 January."
      : `Your current bill due date is ${bill.dueDate}. Please pay on time to avoid surcharge.`
  }),

  // Step 7: Previous Month Bill
  previousBill: (bill) => ({
    hi: `पिछले महीने (सितंबर) आपका बिल ₹${bill.previousBillAmount.toLocaleString("en-IN")} था और आपने ${bill.previousUnits} यूनिट बिजली जलाई थी।`,
    hinglish: `Pichhle mahine (September) aapka bill ₹${bill.previousBillAmount.toLocaleString("en-IN")} tha aur ${bill.previousUnits} units kharch hui thi.`,
    en: `Last month (September), your bill was ₹${bill.previousBillAmount.toLocaleString("en-IN")} for ${bill.previousUnits} units consumed.`
  }),

  // Step 7: Reminder Set
  setReminder: {
    hi: "मैंने आपका पेमेंट रिमाइंडर सेट कर दिया है। बिल की अंतिम तारीख से 2 दिन पहले आपको SMS और WhatsApp पर सूचना मिल जाएगी।",
    hinglish: "Maine payment reminder set kar diya hai! Due date se 2 din pehle aapko WhatsApp aur SMS alert mil jayega.",
    en: "Payment reminder has been scheduled! You will receive SMS and WhatsApp alerts 2 days before the due date."
  },

  // Step 7: Complaint Registered
  complaintRegistered: (ticketId) => ({
    hi: `आपकी शिकायत यूपीपीसीएल (UPPCL) डिस्कॉम में दर्ज कर ली गई है। शिकायत संख्या है: ${ticketId}। 48 घंटे में बिजली कर्मी आपसे संपर्क करेंगे।`,
    hinglish: `Aapki shikayat UPPCL mein darj kar li gayi hai! Ticket number hai: ${ticketId}. 48 ghante mein inspection hoga.`,
    en: `Your grievance has been registered with UPPCL! Your ticket ID is: ${ticketId}. A lineman will inspect within 48 hours.`
  }),

  // Voice Language Switch Confirmation
  languageSwitched: {
    hi: "जी बिल्कुल! अब पूरी वेबसाइट और बातचीत हिन्दी में होगी।",
    hinglish: "Sure! Ab poori website aur conversation Hinglish mein hogi.",
    en: "Certainly! The entire website and conversation is now switched to English."
  },

  // Unclear Speech Recovery
  unclearSpeech: {
    hi: "माफ़ कीजिये, मैं समझ नहीं पाया। कृपया दोबारा बोलिये।",
    hinglish: "Maaf kijiye, main samajh nahi paya. Kripya dobara boliye.",
    en: "Sorry, I could not understand. Please say that again."
  },

  // Invalid Number Recovery
  invalidNumber: {
    hi: "माफ़ कीजिये, यह कंज्यूमर नंबर मान्य नहीं है। कृपया 10 अंकों का सही नंबर दोबारा बोलें या लिखें।",
    hinglish: "Maaf kijiye, yeh consumer number nahi mila. Kripya 10 digits ka sahi number batayein.",
    en: "Sorry, that consumer number was not found. Please provide a valid 10-digit number."
  },

  // Silence Recovery
  silenceReminder: {
    hi: "क्या आप सुन रहे हैं? आप स्क्रीन पर माइक का बटन दबाकर बोल सकते हैं या सीधा बटन छू सकते हैं।",
    hinglish: "Aap sun rahe hain? Aap mic button dabakar bol sakte hain ya screen par tap karein.",
    en: "Are you still there? You can tap the microphone to speak or tap any option on screen."
  }
};
