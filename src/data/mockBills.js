// Mock Electricity Bill Data for UPPCL (Uttar Pradesh Power Corporation Limited)

export const MOCK_ACCOUNTS = {
  "1020304050": {
    consumerNo: "1020304050",
    maskedConsumerNo: "1020••••50",
    name: "Ram Prasad Sharma",
    hindiName: "राम प्रसाद शर्मा",
    mobile: "+91 98765 43210",
    address: "H.No. 42, Gali No. 3, Durgakund, Varanasi, UP - 221005",
    provider: "UPPCL (Uttar Pradesh Power Corporation Limited)",
    discom: "Purvanchal Vidyut Vitaran Nigam Limited (PuVVNL)",
    subDivision: "Bhelupur Sub-Division, Varanasi",
    meterNo: "UP-VAR-883921",
    tariffCategory: "LMV-1 (Domestic Urban)",
    sanctionedLoad: "2.0 kW",
    currentBill: 1250,
    dueDate: "20 December 2026",
    billDate: "05 December 2026",
    billingCycle: "01 Oct 2026 to 31 Oct 2026",
    isPaid: false,
    paymentDetails: null,
    unitsConsumed: 210,
    previousUnits: 145,
    previousBillAmount: 820,
    breakdown: {
      energyCharges: 955,
      slab1: { units: 100, rate: 3.50, amount: 350, label: "0-100 units @ ₹3.50" },
      slab2: { units: 110, rate: 5.50, amount: 605, label: "101-210 units @ ₹5.50" },
      fixedCharges: 110,
      electricityDuty: 60,
      meterRent: 25,
      regulatorySurcharge: 45,
      pastDues: 55,
      subsidies: 0,
      totalAmount: 1250
    },
    history: [
      { month: "May", units: 130, amount: 740, status: "Paid" },
      { month: "Jun", units: 160, amount: 910, status: "Paid" },
      { month: "Jul", units: 180, amount: 1020, status: "Paid" },
      { month: "Aug", units: 155, amount: 880, status: "Paid" },
      { month: "Sep", units: 145, amount: 820, status: "Paid" },
      { month: "Oct", units: 210, amount: 1250, status: "Unpaid" }
    ],
    explanationText: {
      hi: "राम प्रसाद जी, आपके इस महीने के बिल में ₹1,250 का हिसाब इस प्रकार है: पिछले महीने (सितंबर) आपने 145 यूनिट बिजली जलाई थी जिसका बिल ₹820 था। इस महीने (अक्टूबर) त्योहार और गर्मी की वजह से 210 यूनिट की खपत हुई है, यानी 65 यूनिट अधिक। इसमें पहले 100 यूनिट के ₹350 और अगले 110 यूनिट के ₹605 बने। साथ ही ₹110 फिक्स चार्ज और ₹60 बिजली टैक्स लगा है। कोई पेनल्टी या जुर्माना नहीं है।",
      hinglish: "Ram Prasad ji, aapka is mahine ka bill ₹1,250 aane ki mukhya wajah hai: Pichhle mahine 145 units kharch hue the (Bill ₹820). Is mahine Diwali aur festive season ki wajah se 210 units bijli use hui hai, yaani 65 units zyada. Isme pehle 100 units ka ₹350 aur baaki 110 units ka ₹605 laga hai. Saath hi ₹110 fixed meter charge aur ₹60 sarkari tax shamil hai. Koi jurmana (late fee) nahi laga hai.",
      en: "Mr. Ram Prasad, your current bill of ₹1,250 is due to higher consumption. Last month you used 145 units (Bill ₹820). This month, usage rose to 210 units (65 units higher) due to festival and seasonal appliance use. Energy charges are ₹955, fixed demand charge is ₹110, and government electricity duty is ₹60. No penalty has been applied."
    }
  },
  "9988776655": {
    consumerNo: "9988776655",
    maskedConsumerNo: "9988••••55",
    name: "Smt. Shanti Devi",
    hindiName: "श्रीमती शांति देवी",
    mobile: "+91 94500 12345",
    address: "Village & Post Barhalganj, Gorakhpur, UP - 273402",
    provider: "UPPCL (Uttar Pradesh Power Corporation Limited)",
    discom: "Purvanchal Vidyut Vitaran Nigam Limited (PuVVNL)",
    subDivision: "Barhalganj Rural Sub-Division",
    meterNo: "UP-GKP-772109",
    tariffCategory: "LMV-2 (Rural Domestic / Small Farm)",
    sanctionedLoad: "3.0 kW",
    currentBill: 2450,
    dueDate: "22 December 2026",
    billDate: "06 December 2026",
    billingCycle: "01 Oct 2026 to 31 Oct 2026",
    isPaid: false,
    paymentDetails: null,
    unitsConsumed: 380,
    previousUnits: 220,
    previousBillAmount: 1420,
    breakdown: {
      energyCharges: 2010,
      slab1: { units: 100, rate: 3.50, amount: 350, label: "0-100 units @ ₹3.50" },
      slab2: { units: 280, rate: 5.90, amount: 1660, label: "101-380 units @ ₹5.90" },
      fixedCharges: 180,
      electricityDuty: 120,
      meterRent: 25,
      regulatorySurcharge: 85,
      pastDues: 30,
      subsidies: 0,
      totalAmount: 2450
    },
    history: [
      { month: "May", units: 200, amount: 1280, status: "Paid" },
      { month: "Jun", units: 230, amount: 1490, status: "Paid" },
      { month: "Jul", units: 250, amount: 1610, status: "Paid" },
      { month: "Aug", units: 210, amount: 1350, status: "Paid" },
      { month: "Sep", units: 220, amount: 1420, status: "Paid" },
      { month: "Oct", units: 380, amount: 2450, status: "Unpaid" }
    ],
    explanationText: {
      hi: "शांति देवी जी, आपका बिल ₹2,450 आया है क्योंकि इस महीने सिंचाई और मोटर चलने से 380 यूनिट बिजली खर्च हुई है, जो पिछले महीने के 220 यूनिट से काफी ज्यादा है।",
      hinglish: "Shanti Devi ji, aapka bill ₹2,450 aaya hai kyunki is mahine motor pump aur gharelu upyog ke chalte 380 units use hue hain, jo pichhle mahine se 160 units zyada hain.",
      en: "Mrs. Shanti Devi, your bill is ₹2,450 as electricity consumption rose to 380 units this month due to motor pump and extended appliance usage."
    }
  },
  "1122334455": {
    consumerNo: "1122334455",
    maskedConsumerNo: "1122••••55",
    name: "Mohd. Irfan",
    hindiName: "मोहम्मद इरफ़ान",
    mobile: "+91 99180 55443",
    address: "Chowk Bazar, Old Lucknow, UP - 226003",
    provider: "UPPCL (Uttar Pradesh Power Corporation Limited)",
    discom: "Madhyanchal Vidyut Vitaran Nigam Limited (MVVNL)",
    subDivision: "Chowk Electric Supply Division, Lucknow",
    meterNo: "UP-LKO-441208",
    tariffCategory: "LMV-1 (Domestic Lifeline)",
    sanctionedLoad: "1.0 kW",
    currentBill: 650,
    dueDate: "28 December 2026",
    billDate: "10 December 2026",
    billingCycle: "01 Oct 2026 to 31 Oct 2026",
    isPaid: false,
    paymentDetails: null,
    unitsConsumed: 110,
    previousUnits: 95,
    previousBillAmount: 580,
    breakdown: {
      energyCharges: 505,
      slab1: { units: 100, rate: 3.50, amount: 350, label: "0-100 units @ ₹3.50" },
      slab2: { units: 10, rate: 5.50, amount: 55, label: "101-110 units @ ₹5.50" },
      fixedCharges: 55,
      electricityDuty: 30,
      meterRent: 20,
      regulatorySurcharge: 20,
      pastDues: 20,
      subsidies: 0,
      totalAmount: 650
    },
    history: [
      { month: "May", units: 90, amount: 540, status: "Paid" },
      { month: "Jun", units: 105, amount: 620, status: "Paid" },
      { month: "Jul", units: 115, amount: 680, status: "Paid" },
      { month: "Aug", units: 100, amount: 600, status: "Paid" },
      { month: "Sep", units: 95, amount: 580, status: "Paid" },
      { month: "Oct", units: 110, amount: 650, status: "Unpaid" }
    ],
    explanationText: {
      hi: "मोहम्मद इरफ़ान जी, आपका बिल ₹650 है और आपने 110 यूनिट खर्च की हैं। आपका बिल सामान्य दायरे में है।",
      hinglish: "Mohd Irfan ji, aapka bill ₹650 hai aur 110 units kharch hui hain. Bill normal range mein hai.",
      en: "Mr. Mohd. Irfan, your bill is ₹650 for 110 units consumed. This is within your usual consumption range."
    }
  }
};

export const DEFAULT_CONSUMER_ID = "1020304050";

