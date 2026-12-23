/**
 * Bilingual Health Insurance Educational Guide & Verified Insurer Portals (EN & HI)
 * All URLs verified HTTP 200 OK official government, PSU, private IRDAI-regulated, and regulator portals.
 */

export const healthUiText = {
  en: {
    checkPmJayBtn: "Check Free Eligibility ↗",
    buyGuideBtn: "Buying Guide & Insurer Links",
    plansEyebrow: "TYPES OF HEALTH PLANS",
    plansTitle: "Which type of health insurance fits your family?",
    plansDesc: "Learn how each policy structure works before comparing quotes on official insurer websites.",
    finePrintEyebrow: "POLICY FINE-PRINT TO CHECK",
    finePrintTitle: "6 hidden clauses to check before paying any premium.",
    insurersEyebrow: "VERIFIED INSURERS & GOVT PORTALS",
    insurersTitle: "Official portals to check eligibility, compare plans & buy directly.",
    insurersDesc:
      "Always verify an insurer is registered with IRDAI and buy directly from official websites to avoid misleading broker promises.",
    filterAll: "All",
    filterGovt: "Govt & PSU",
    filterPrivate: "Private (IRDAI)",
    filterRegulator: "Regulator",
    colInsurer: "Insurer / Portal",
    colType: "Category",
    colHighlights: "Key Strengths & Plans (e.g. Arogya Sanjeevani)",
    colAction: "Official Portal",
    visitBtn: "Visit / Buy",
    govtFreeBtn: "Check Eligibility",
    disclaimer:
      "Educational comparison only — InvestMate does not sell insurance or collect commissions. Always read the official Policy Wordings & Customer Information Sheet (CIS) before purchasing.",
    modalEyebrow: "HEALTH INSURANCE BUYING GUIDE",
    modalTitle: "How to Compare & Buy Health Insurance Safely",
    modalIntro:
      "Buying the wrong policy with hidden room-rent caps or undisclosed illnesses can lead to rejected hospital claims. Follow these 5 verified steps:",
    modalStepsTitle: "5-Step Safe Buying Process",
    modalArogyaTitle: "What is Arogya Sanjeevani Policy?",
    modalArogyaDesc:
      "Arogya Sanjeevani is a standard health insurance plan mandated by IRDAI (₹50,000 to ₹10 Lakh cover). Every Indian health insurer offers it with identical, simple terms — ideal for first-time buyers comparing prices fairly.",
    modalListen: "Listen to Buying Guide",
    modalViewTable: "Jump to Insurers & Buy Links"
  },
  hi: {
    checkPmJayBtn: "मुफ़्त पात्रता जांचें ↗",
    buyGuideBtn: "खरीदने की प्रक्रिया व लिंक",
    plansEyebrow: "स्वास्थ्य बीमा के प्रकार",
    plansTitle: "आपके परिवार के लिए कौन सा स्वास्थ्य बीमा प्लान सही है?",
    plansDesc: "किसी भी बीमा कंपनी की वेबसाइट पर कीमत देखने से पहले हर प्लान की संरचना समझें।",
    finePrintEyebrow: "पॉलिसी की बारीक शर्तें (FINE-PRINT)",
    finePrintTitle: "प्रीमियम भरने से पहले ये 6 ज़रूरी नियम अवश्य जांचें।",
    insurersEyebrow: "सत्यापित बीमा कंपनियाँ और सरकारी पोर्टल",
    insurersTitle: "पात्रता जांचने, प्लान तुलना करने और सीधे खरीदने के आधिकारिक लिंक।",
    insurersDesc:
      "हमेशा IRDAI से पंजीकृत कंपनी से ही बीमा लें और एजेंट के झूठे वादों से बचने के लिए सीधे आधिकारिक वेबसाइट पर शर्तें पढ़ें।",
    filterAll: "सभी",
    filterGovt: "सरकारी व PSU",
    filterPrivate: "निजी (IRDAI)",
    filterRegulator: "नियामक (IRDAI)",
    colInsurer: "बीमा कंपनी / पोर्टल",
    colType: "श्रेणी",
    colHighlights: "प्रमुख विशेषताएं एवं प्लान (जैसे आरोग्य संजीवनी)",
    colAction: "आधिकारिक साइट",
    visitBtn: "खोलें / खरीदें",
    govtFreeBtn: "पात्रता जांचें",
    disclaimer:
      "केवल शैक्षिक तुलना — InvestMate बीमा नहीं बेचता और न कोई कमीशन लेता है। खरीदने से पहले आधिकारिक Policy Wording और Customer Information Sheet (CIS) अवश्य पढ़ें।",
    modalEyebrow: "स्वास्थ्य बीमा खरीद मार्गदर्शिका",
    modalTitle: "सही स्वास्थ्य बीमा चुनने और खरीदने की सुरक्षित प्रक्रिया",
    modalIntro:
      "गलत शर्तों (जैसे कमरे का किराया कैप) वाली पॉलिसी लेने या पुरानी बीमारी छुपाने पर अस्पताल क्लेम खारिज हो सकता है। इन 5 चरणों का पालन करें:",
    modalStepsTitle: "खरीदने के 5 सुरक्षित चरण",
    modalArogyaTitle: "आरोग्य संजीवनी पॉलिसी क्या है?",
    modalArogyaDesc:
      "आरोग्य संजीवनी IRDAI द्वारा तय एक मानक स्वास्थ्य बीमा प्लान है (₹50,000 से ₹10 लाख तक कवर)। भारत की हर बीमा कंपनी में इसके नियम एक जैसे और सरल होते हैं — पहली बार बीमा लेने वालों के लिए बेहतरीन विकल्प।",
    modalListen: "बोलकर सुनें",
    modalViewTable: "बीमा कंपनियों के लिंक देखें"
  }
};

export const healthPlanTypes = {
  en: [
    {
      name: "Individual Health Plan",
      tag: "1 Person",
      desc: "Covers a single individual with a dedicated sum insured. Useful for unmarried adults or parents with specific health needs.",
      tip: "Premium depends mainly on the person's age and city zone."
    },
    {
      name: "Family Floater Plan",
      tag: "Whole Family",
      desc: "One shared cover (e.g. ₹5L–₹10L) protects husband, wife, and children under a single premium — much cheaper than separate plans.",
      tip: "Best for young families; cover Senior parents on a separate plan."
    },
    {
      name: "Senior Citizen Plan (60+)",
      tag: "Elderly Parents",
      desc: "Designed for citizens aged 60+. Check whether your parents aged 70+ already qualify for free ₹5L Ayushman Vay Vandana cover first!",
      tip: "Watch out for mandatory 10%–20% co-payment clauses."
    },
    {
      name: "Super Top-Up Plan",
      tag: "Low-Cost Boost",
      desc: "Adds high extra coverage (e.g. ₹15L–₹20L) above a chosen deductible (₹3L–₹5L) at a fraction of base policy cost.",
      tip: "Smart way to boost an existing ₹3L–₹5L family or office policy."
    }
  ],
  hi: [
    {
      name: "व्यक्तिगत स्वास्थ्य बीमा (Individual)",
      tag: "1 व्यक्ति",
      desc: "एक व्यक्ति के लिए पूरी कवर राशि समर्पित रहती है। अकेले काम करने वाले युवाओं या विशेष ज़रूरत वाले सदस्यों के लिए उपयुक्त।",
      tip: "प्रीमियम मुख्य रूप से व्यक्ति की उम्र और शहर के आधार पर तय होता है।"
    },
    {
      name: "फैमिली फ्लोटर प्लान (Family Floater)",
      tag: "पूरा परिवार",
      desc: "एक ही साझा कवर (जैसे ₹5–₹10 लाख) पति, पत्नी और बच्चों की सुरक्षा करता है — अलग-अलग प्लान लेने से काफी सस्ता पड़ता है।",
      tip: "युवा परिवारों के लिए उत्तम; 60+ माता-पिता के लिए अलग प्लान लें।"
    },
    {
      name: "वरिष्ठ नागरिक प्लान (60+ वर्ष)",
      tag: "बुजुर्ग माता-पिता",
      desc: "60+ वर्ष के माता-पिता के लिए। पहले जांचें कि क्या 70+ माता-पिता को मुफ़्त ₹5 लाख आयुष्मान वय वंदना कार्ड मिल सकता है!",
      tip: "इनमें 10%–20% को-पेमेंट (Co-pay) नियम की जांच ज़रूर करें।"
    },
    {
      name: "सुपर टॉप-अप प्लान (Super Top-Up)",
      tag: "किफायती अतिरिक्त कवर",
      desc: "आपकी मौजूदा ₹3–₹5 लाख पॉलिसी के ऊपर बहुत कम प्रीमियम में ₹15–₹20 लाख का अतिरिक्त सुरक्षा कवच जोड़ता है।",
      tip: "ऑफिस या बेसिक बीमा के कवर को सस्ते में बढ़ाने का स्मार्ट तरीका।"
    }
  ]
};

export const healthFinePrintTerms = {
  en: [
    {
      term: "Waiting Periods (30 days / 2–3 yrs)",
      explain: "Initial 30-day wait for illnesses (accidents covered Day 1), 1–2 yrs for specific procedures (cataract/hernia), and up to 3 yrs (IRDAI cap) for Pre-Existing Diseases (PED)."
    },
    {
      term: "Room Rent Capping",
      explain: "If your policy caps room rent at 1% of Sum Insured (₹5,000 on ₹5L cover) and you pick a ₹8,000 room, ALL surgery & doctor fees get cut proportionately! Prefer 'No Room Rent Cap'."
    },
    {
      term: "Co-Payment (Co-Pay)",
      explain: "A clause requiring you to pay a fixed % (e.g. 10% or 20%) of every approved hospital bill from your own pocket. Zero co-pay is always better if affordable."
    },
    {
      term: "Disease Sub-Limits & Exclusions",
      explain: "Some cheap policies cap cataract or knee-replacement payouts, and exclude cosmetic/dental/unproven treatments. Always read the permanent exclusions list."
    },
    {
      term: "Cashless Network vs Reimbursement",
      explain: "At network hospitals, the insurer pays the hospital directly. At non-network hospitals, you pay first and claim reimbursement later using original bills & discharge summary."
    },
    {
      term: "No-Claim Bonus (NCB) & Restoration",
      explain: "NCB increases your cover (e.g. +10%–50%) for every claim-free year. Restoration refills your Sum Insured if exhausted during a year."
    }
  ],
  hi: [
    {
      term: "वेटिंग पीरियड (30 दिन / 2–3 वर्ष)",
      explain: "नए बीमा में पहले 30 दिन सामान्य बीमारियां कवर नहीं होतीं (दुर्घटना पहले दिन से)। मोतियाबिंद/हर्निया में 1–2 साल और पुरानी बीमारियों (BP/शुगर) में अधिकतम 3 साल (IRDAI सीमा) का इंतज़ार होता है।"
    },
    {
      term: "रूम रेंट कैपिंग (कमरे के किराए की सीमा)",
      explain: "यदि पॉलिसी में कमरे का किराया 1% (₹5 लाख पर ₹5,000/दिन) सीमित है और आप ₹8,000 का कमरा लेते हैं, तो डॉक्टर व सर्जरी का बिल भी अनुपात में कट जाता है! 'No Room Rent Cap' चुनें।"
    },
    {
      term: "को-पेमेंट (Co-Pay)",
      explain: "इसका मतलब है कि हर मान्य अस्पताल बिल का एक तय हिस्सा (जैसे 10% या 20%) आपको अपनी जेब से देना होगा। हो सके तो 0% Co-pay पॉलिसी चुनें।"
    },
    {
      term: "बीमारी की सब-लिमिट व एक्सक्लूज़न्स",
      explain: "कुछ सस्ते प्लान में मोतियाबिंद या घुटने के ऑपरेशन पर खर्च की सीमा होती है। पॉलिसी में स्थायी रूप से बाहर रखी गई बीमारियों की सूची ज़रूर पढ़ें।"
    },
    {
      term: "कैशलेस बनाम रीइंबर्समेंट क्लेम",
      explain: "नेटवर्क अस्पताल में बीमा कंपनी सीधे बिल चुकाती है। गैर-नेटवर्क अस्पताल में पहले आपको पैसे भरने पड़ते हैं और बाद में असली बिल जमा कर पैसे वापस लेने होते हैं।"
    },
    {
      term: "नो-क्लेम बोनस (NCB) व रीस्टोरेशन",
      explain: "बिना क्लेम वाले हर साल पर आपका कवर बढ़ता है (NCB)। रीस्टोरेशन सुविधा से एक बार कवर खत्म होने पर पॉलिसी में राशि दोबारा भर जाती है।"
    }
  ]
};

export const healthBuyingSteps = {
  en: [
    "First check free Govt Eligibility: Verify on beneficiary.nha.gov.in if your family or 70+ parents qualify for free ₹5 Lakh Ayushman Bharat cover.",
    "Check Standard Plan First: Look at IRDAI's 'Arogya Sanjeevani' offered by every PSU & private insurer for simple, transparent terms.",
    "Verify Local Network Hospitals: Enter your district/PIN code on the insurer's official site to confirm cashless tie-ups with trusted nearby hospitals.",
    "Declare 100% Honest Health History: Disclose diabetes, high BP, asthma, or past surgeries clearly on the form — hiding illness is the #1 reason claims fail.",
    "Buy Direct & Save Documents: Purchase directly on the insurer's official website, download the Customer Information Sheet (CIS) & Cashless e-Card, and tell your family."
  ],
  hi: [
    "पहले मुफ़्त सरकारी पात्रता जांचें: beneficiary.nha.gov.in पर देखें कि आपका परिवार या 70+ माता-पिता मुफ़्त ₹5 लाख आयुष्मान भारत के पात्र हैं या नहीं।",
    "मानक प्लान से शुरुआत करें: पहली बार बीमा लेने के लिए सरकारी व निजी कंपनियों का 'आरोग्य संजीवनी' प्लान देखें, जिसके नियम IRDAI द्वारा तय व सरल हैं।",
    "नजदीकी नेटवर्क अस्पताल जांचें: कंपनी की वेबसाइट पर अपना पिनकोड डालकर देखें कि आपके शहर/कस्बे के अच्छे अस्पताल कैशलेस सूची में हैं या नहीं।",
    "स्वास्थ्य जानकारी 100% सच लिखें: शुगर, BP, दमा या पुरानी सर्जरी फॉर्म में साफ बताएं — जानकारी छुपाने से ही सबसे ज्यादा क्लेम रिजेक्ट होते हैं।",
    "सीधे खरीदें व दस्तावेज़ साझा करें: कंपनी की आधिकारिक वेबसाइट से खरीदें, कैशलेस कार्ड और CIS PDF सेव करें और परिवार को इसकी जानकारी दें।"
  ]
};

export const healthInsurersList = [
  {
    nameEn: "Ayushman Bharat (PM-JAY)",
    nameHi: "आयुष्मान भारत (PM-JAY)",
    type: "govt",
    badgeEn: "Govt Free Cover",
    badgeHi: "मुफ़्त सरकारी योजना",
    highlightsEn: "₹5 Lakh/family/year cashless cover at empanelled govt & private hospitals; covers 70+ seniors regardless of income.",
    highlightsHi: "पात्र परिवारों व 70+ वरिष्ठ नागरिकों को पैनलबद्ध अस्पतालों में ₹5 लाख/वर्ष मुफ़्त कैशलेस इलाज।",
    url: "https://beneficiary.nha.gov.in/",
    isFreeGovt: true
  },
  {
    nameEn: "New India Assurance Co.",
    nameHi: "न्यू इंडिया एश्योरेंस कंपनी",
    type: "govt",
    badgeEn: "Govt PSU",
    badgeHi: "सरकारी कंपनी (PSU)",
    highlightsEn: "India’s largest govt-owned general insurer; offers Arogya Sanjeevani, Mediclaim & Senior Citizen plans across rural/urban India.",
    highlightsHi: "भारत की सबसे बड़ी सरकारी बीमा कंपनी; आरोग्य संजीवनी व पारिवारिक मेडिक्लेम प्लान उपलब्ध।",
    url: "https://www.newindia.co.in/"
  },
  {
    nameEn: "United India Insurance",
    nameHi: "यूनाइटेड इंडिया इंश्योरेंस",
    type: "govt",
    badgeEn: "Govt PSU",
    badgeHi: "सरकारी कंपनी (PSU)",
    highlightsEn: "Public-sector insurer known for affordable Family Medicare & Arogya Sanjeevani policies with wide semi-urban presence.",
    highlightsHi: "किफायती फैमिली मेडिकेयर व आरोग्य संजीवनी पॉलिसी देने वाली विश्वसनीय सरकारी बीमा कंपनी।",
    url: "https://uiic.co.in/"
  },
  {
    nameEn: "National Insurance Co. (NIC)",
    nameHi: "नेशनल इंश्योरेंस कंपनी (NIC)",
    type: "govt",
    badgeEn: "Govt PSU",
    badgeHi: "सरकारी कंपनी (PSU)",
    highlightsEn: "Govt PSU insurer offering National Mediclaim, Parivar Mediclaim & Varistha Mediclaim for senior citizens.",
    highlightsHi: "सरकारी बीमा कंपनी — नेशनल मेडिक्लेम, परिवार मेडिक्लेम व वरिष्ठ नागरिक प्लान उपलब्ध।",
    url: "https://nationalinsurance.nic.co.in/"
  },
  {
    nameEn: "Oriental Insurance Co. (OICL)",
    nameHi: "ओरिएंटल इंश्योरेंस कंपनी (OICL)",
    type: "govt",
    badgeEn: "Govt PSU",
    badgeHi: "सरकारी कंपनी (PSU)",
    highlightsEn: "Govt PSU insurer offering Happy Family Floater & Arogya Sanjeevani policies at competitive PSU premiums.",
    highlightsHi: "कम प्रीमियम वाले 'हैप्पी फैमिली फ्लोटर' और आरोग्य संजीवनी प्लान देने वाली सरकारी कंपनी।",
    url: "https://orientalinsurance.org.in/"
  },
  {
    nameEn: "HDFC ERGO Health Insurance",
    nameHi: "HDFC ERGO स्वास्थ्य बीमा",
    type: "private",
    badgeEn: "Private (IRDAI)",
    badgeHi: "निजी (IRDAI पंजीकृत)",
    highlightsEn: "Large cashless hospital network (13,000+), Optima Secure & Arogya Sanjeevani plans, digital claim tracking.",
    highlightsHi: "विशाल कैशलेस अस्पताल नेटवर्क, Optima Secure व आरोग्य संजीवनी प्लान, तेज़ डिजिटल क्लेम।",
    url: "https://www.hdfcergo.com/health-insurance"
  },
  {
    nameEn: "ICICI Lombard Health Insurance",
    nameHi: "ICICI Lombard स्वास्थ्य बीमा",
    type: "private",
    badgeEn: "Private (IRDAI)",
    badgeHi: "निजी (IRDAI पंजीकृत)",
    highlightsEn: "IL TakeCare app for cashless pre-approval, no room-rent cap options, & preventive health checkups.",
    highlightsHi: "IL TakeCare ऐप से कैशलेस सुविधा, बिना रूम-रेंट कैप वाले विकल्प व वार्षिक स्वास्थ्य जांच।",
    url: "https://www.icicilombard.com/health-insurance"
  },
  {
    nameEn: "Star Health & Allied Insurance",
    nameHi: "स्टार हेल्थ इंश्योरेंस",
    type: "private",
    badgeEn: "Private (IRDAI)",
    badgeHi: "निजी (IRDAI पंजीकृत)",
    highlightsEn: "Standalone health insurer with deep tier-2/tier-3 town hospital reach and specialized senior & diabetes/cardiac plans.",
    highlightsHi: "छोटे शहरों व कस्बों में मजबूत अस्पताल नेटवर्क और वरिष्ठ नागरिकों व शुगर/हृदय रोगियों हेतु विशेष प्लान।",
    url: "https://www.starhealth.in/"
  },
  {
    nameEn: "Niva Bupa Health Insurance",
    nameHi: "निवा बूपा स्वास्थ्य बीमा",
    type: "private",
    badgeEn: "Private (IRDAI)",
    badgeHi: "निजी (IRDAI पंजीकृत)",
    highlightsEn: "ReAssure & Senior First plans featuring unlimited restoration and carry-forward sum insured benefits.",
    highlightsHi: "ReAssure और Senior First प्लान जिसमें अनलिमिटेड रीस्टोरेशन व बोनस लाभ मिलते हैं।",
    url: "https://www.nivabupa.com/"
  },
  {
    nameEn: "IRDAI Policyholder Portal (Bima Bharosa)",
    nameHi: "IRDAI ग्राहक पोर्टल (बीमा भरोसा)",
    type: "regulator",
    badgeEn: "Official Regulator",
    badgeHi: "आधिकारिक नियामक",
    highlightsEn: "Verify registered insurers, understand policyholder rights, and file grievances if a hospital/insurer delays claims.",
    highlightsHi: "पंजीकृत बीमा कंपनियों की जांच करें, ग्राहक अधिकार जानें और क्लेम विवाद होने पर आधिकारिक शिकायत दर्ज करें।",
    url: "https://policyholder.gov.in/"
  }
];
