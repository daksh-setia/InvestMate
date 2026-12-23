/**
 * Bilingual Educational Savings & Investment Data (English & Hindi)
 * Includes booking procedures, official bank/platform links, indicative interest rate comparisons,
 * safety rules (DICGC / SEBI), and interactive SIP + FD Calculator strings.
 */

export const investmentDetails = {
  en: {
    "Savings Account": {
      title: "Savings Account (Zero-Balance / Jan Dhan & Regular)",
      risk: "Very Low",
      typicalReturn: "~2.7% to 4.0% p.a. (varies by bank)",
      lockIn: "No lock-in — withdraw anytime via ATM, UPI, or bank branch",
      safety: "Up to ₹5 Lakh per bank insured by DICGC (RBI subsidiary)",
      summary:
        "Best place for your emergency fund and daily household expenses. Under Pradhan Mantri Jan Dhan Yojana (PMJDY), you can open a Zero-Balance account with a free RuPay debit card.",
      steps: [
        "Choose a nearby bank branch (SBI, PNB, Bank of Baroda, HDFC, or India Post).",
        "Carry your Aadhaar Card, PAN Card (or Form 60), and 2 passport photos.",
        "Ask for a Basic Savings / Jan Dhan account if you want zero minimum balance.",
        "Link your Aadhaar (NPCI seeding) to receive direct government scheme benefits (DBT)."
      ],
      bestPlatforms: [
        { name: "State Bank of India (SBI)", note: "Largest rural & urban branch network", url: "https://sbi.co.in/web/personal-banking/accounts/saving-account" },
        { name: "India Post Payments Bank", note: "Doorstep banking via local Post Office", url: "https://www.ippbonline.com/" },
        { name: "PM Jan Dhan Portal", note: "Zero-balance welfare bank account info", url: "https://pmjdy.gov.in/" }
      ],
      warning: "Never share your UPI PIN, ATM PIN, or OTP with anyone over phone calls."
    },
    "Fixed Deposit (FD)": {
      title: "Fixed Deposit (FD) & Post Office Time Deposit",
      risk: "Low",
      typicalReturn: "~6.5% to 7.5% p.a. (Senior Citizens get +0.50% extra)",
      lockIn: "7 days to 10 years (chosen at booking). Early withdrawal incurs ~0.5%–1% penalty.",
      safety: "DICGC insured up to ₹5 Lakh in banks; 100% Govt guaranteed in Post Office TD",
      summary:
        "You deposit money once for a fixed period and earn a guaranteed interest rate decided at booking. Ideal for conservative savers, farmers after harvest, and senior citizens.",
      steps: [
        "Compare rates across trusted banks (SBI, Post Office, HDFC, ICICI, PNB) using the table below.",
        "Online Booking: Log in to your Bank App (YONO SBI, HDFC, iMobile, PNB One) → Deposits → Open Fixed Deposit.",
        "Offline Booking: Visit your bank branch or Post Office with Passbook & Aadhaar/PAN and fill the FD form.",
        "Select tenure (e.g. 1 yr, 3 yr, 5 yr), add a family Nominee, and choose Interest Payout (Monthly/Quarterly) or Cumulative (at maturity)."
      ],
      bestPlatforms: [
        { name: "SBI Fixed Deposit", note: "Trusted govt-backed bank (~6.5%–7.1%*)", url: "https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits" },
        { name: "India Post Time Deposit", note: "100% Sovereign Guarantee (~6.9%–7.5%*)", url: "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx" },
        { name: "HDFC Bank FD", note: "Quick online booking (~6.6%–7.4%*)", url: "https://www.hdfcbank.com/personal/save/deposits/fixed-deposit-interest-rate" },
        { name: "ICICI Bank FD", note: "Flexible tenure & iMobile app (~6.7%–7.25%*)", url: "https://www.icicibank.com/personal-banking/deposits/fixed-deposit/fd-interest-rates" }
      ],
      warning: "Premature closure usually cuts 0.5%–1% interest. 5-Year Tax-Saver FDs have a strict 5-year lock-in."
    },
    PPF: {
      title: "Public Provident Fund (PPF)",
      risk: "Very Low (100% Government Guaranteed)",
      typicalReturn: "~7.1% p.a. (Govt-set quarterly, completely tax-free)",
      lockIn: "15 years (partial withdrawal allowed after 5–7 years; loan facility from year 3–6)",
      safety: "100% Sovereign Guarantee backed by Government of India",
      summary:
        "One of India’s safest long-term savings tools. Deposit anywhere from ₹500 to ₹1.5 Lakh per year. Principal, interest, and maturity amount are all tax-free (EEE).",
      steps: [
        "Visit any India Post Office OR use NetBanking of SBI / HDFC / ICICI / PNB.",
        "Submit PPF Account Opening Form (Form-A) with Aadhaar, PAN, and 1 photograph.",
        "Deposit minimum ₹500 to activate your PPF account (must deposit at least ₹500 every financial year).",
        "Add a nominee and keep depositing flexibly via UPI/NetBanking anytime during the year."
      ],
      bestPlatforms: [
        { name: "India Post PPF", note: "Available at post offices nationwide", url: "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx" },
        { name: "SBI Online PPF", note: "Open & manage via YONO / OnlineSBI", url: "https://sbi.co.in/web/personal-banking/investments-deposits/govt-schemes/ppf" },
        { name: "National Savings Institute", note: "Official Govt rules & current rates", url: "https://www.nsiindia.gov.in/" }
      ],
      warning: "Missing the ₹500 annual minimum deposit makes the account inactive (₹50/year revival penalty)."
    },
    "Mutual Funds / SIP": {
      title: "Mutual Funds & Systematic Investment Plan (SIP)",
      risk: "Moderate to High (Market-Linked — No Guaranteed Return)",
      typicalReturn: "Market-linked (historically ~10%–12% long-term in equity, varies widely)",
      lockIn: "Most open-ended funds have no lock-in (ELSS tax-saver has 3-year lock-in). Check 1% exit load if sold within 1 year.",
      safety: "Regulated by SEBI; however, market value rises and falls",
      summary:
        "A SIP lets you invest a fixed small amount (starting from ₹100 or ₹500/month) automatically into a mutual fund managed by professionals. Best suited for goals 5+ years away.",
      steps: [
        "Complete one-time KYC using PAN Card, Aadhaar, and Bank Account (e-KYC takes ~10 minutes).",
        "Choose a Direct Mutual Fund plan (lower annual fee) via an official AMC site or MFCentral.",
        "Pick a fund matching your goal (e.g., Liquid/Debt for short-term, Index/Flexi-cap for 5+ years).",
        "Set your monthly SIP date and approve e-Mandate / UPI AutoPay from your bank."
      ],
      bestPlatforms: [
        { name: "MFCentral (CAMS + KFintech)", note: "Official unified mutual fund portal", url: "https://www.mfcentral.com/" },
        { name: "SBI Mutual Fund", note: "Backed by India’s largest public bank", url: "https://www.sbimf.com/" },
        { name: "HDFC Mutual Fund", note: "Trusted AMC direct SIP portal", url: "https://www.hdfcfund.com/" },
        { name: "AMFI Investor Education", note: "Official Mutual Fund literacy portal", url: "https://www.amfiindia.com/" }
      ],
      warning: "Mutual fund investments are subject to market risks. Never invest emergency cash in equity mutual funds."
    },
    "Index Funds": {
      title: "Index Funds (Nifty 50 / Sensex Tracking)",
      risk: "Moderate to High (Market-Linked)",
      typicalReturn: "Tracks market index (e.g. Nifty 50 / Sensex) minus small expense ratio",
      lockIn: "No lock-in (usually 0%–0.25% exit load if redeemed very early)",
      safety: "SEBI regulated; diversified across India's top 50/30 companies",
      summary:
        "Instead of trying to guess winning stocks, an Index Fund automatically invests your money across India’s top 50 (Nifty 50) or 30 (Sensex) largest companies at very low annual fees.",
      steps: [
        "Complete SEBI Mutual Fund KYC (PAN + Aadhaar + Bank details).",
        "Search for a low-cost Direct 'Nifty 50 Index Fund' on MFCentral or an AMC portal.",
        "Start a monthly SIP (from ₹500) and hold patiently for 5–7+ years."
      ],
      bestPlatforms: [
        { name: "MFCentral Official Portal", note: "Invest directly with zero broker commission", url: "https://www.mfcentral.com/" },
        { name: "AMFI India", note: "Verify SEBI-registered funds & guides", url: "https://www.amfiindia.com/" },
        { name: "NSE India Indices", note: "Track official Nifty 50 index info", url: "https://www.nseindia.com/" }
      ],
      warning: "Stock indices can fall 15%–30% during market downturns. Suitable only for long-term money."
    },
    "Direct Stocks": {
      title: "Direct Stocks (Company Shares)",
      risk: "High (Requires Research & Time)",
      typicalReturn: "Uncertain — prices can rise sharply or fall permanently",
      lockIn: "No lock-in — traded on NSE/BSE during market hours",
      safety: "SEBI regulated exchanges; capital loss risk is high if chosen without study",
      summary:
        "Buying shares means owning a tiny piece of an individual company. Profits and losses depend directly on that company's business performance.",
      steps: [
        "Open a Demat + Trading account with a SEBI-registered broker/bank (SBI Securities, HDFC Sec, Zerodha, etc.).",
        "Learn to read company profits, debt, and cash flow before buying.",
        "Never buy shares based on Telegram, WhatsApp, or social media 'guaranteed tip' channels."
      ],
      bestPlatforms: [
        { name: "SEBI Investor Portal", note: "Free official stock market lessons", url: "https://investor.sebi.gov.in/" },
        { name: "NSE India", note: "National Stock Exchange official data", url: "https://www.nseindia.com/" },
        { name: "BSE India", note: "Bombay Stock Exchange official portal", url: "https://www.bseindia.com/" }
      ],
      warning: "Avoid unregistered 'guaranteed profit' tips or futures/options trading without thorough education."
    }
  },
  hi: {
    "बचत खाता (Savings Account)": {
      title: "बचत खाता (जन धन / जीरो-बैलेंस व नियमित खाता)",
      risk: "बहुत कम",
      typicalReturn: "~2.7% से 4.0% वार्षिक (बैंक के अनुसार)",
      lockIn: "कोई लॉक-इन नहीं — ATM, UPI या बैंक शाखा से कभी भी निकासी",
      safety: "RBI के DICGC द्वारा प्रति बैंक ₹5 लाख तक जमा पूरी तरह सुरक्षित",
      summary:
        "आपातकालीन फंड और रोज़मर्रा के खर्च रखने का सबसे सुरक्षित स्थान। प्रधानमंत्री जन धन योजना (PMJDY) के तहत मुफ़्त RuPay कार्ड के साथ जीरो-बैलेंस खाता खोला जा सकता है।",
      steps: [
        "अपने नजदीकी बैंक (SBI, PNB, बैंक ऑफ बड़ौदा, HDFC या डाकघर) में जाएं।",
        "आधार कार्ड, पैन कार्ड (या फॉर्म-60) और 2 पासपोर्ट फोटो साथ ले जाएं।",
        "जीरो-बैलेंस खाते के लिए 'बेसिक सेविंग्स / जन धन खाता' खोलने को कहें।",
        "सरकारी योजनाओं का पैसा (DBT) सीधे पाने के लिए खाते को आधार (NPCI) से लिंक कराएं।"
      ],
      bestPlatforms: [
        { name: "स्टेट बैंक ऑफ इंडिया (SBI)", note: "गाँव व शहर में सबसे बड़ा नेटवर्क", url: "https://sbi.co.in/web/personal-banking/accounts/saving-account" },
        { name: "इंडिया पोस्ट पेमेंट्स बैंक", note: "डाकघर द्वारा घर-द्वार बैंकिंग", url: "https://www.ippbonline.com/" },
        { name: "पीएम जन धन पोर्टल", note: "जीरो-बैलेंस खाते की आधिकारिक जानकारी", url: "https://pmjdy.gov.in/" }
      ],
      warning: "फोन कॉल या SMS पर किसी को भी अपना UPI पिन, ATM पिन या OTP न बताएं।"
    },
    "फिक्स्ड डिपॉजिट (FD)": {
      title: "फिक्स्ड डिपॉजिट (FD) व डाकघर टाइम डिपॉजिट",
      risk: "कम",
      typicalReturn: "~6.5% से 7.5% वार्षिक (वरिष्ठ नागरिकों को +0.50% अतिरिक्त ब्याज)",
      lockIn: "7 दिन से 10 वर्ष (आप चुनते हैं)। समय से पहले तोड़ने पर ~0.5%–1% ब्याज कटौती।",
      safety: "बैंकों में ₹5 लाख तक DICGC बीमा; डाकघर TD में 100% भारत सरकार की गारंटी",
      summary:
        "आप एक तय समय के लिए एकमुश्त पैसा जमा करते हैं और तय ब्याज दर से निश्चित रिटर्न पाते हैं। किसानों, परिवारों और वरिष्ठ नागरिकों के लिए सबसे भरोसेमंद विकल्प।",
      steps: [
        "नीचे दी गई बैंक तालिका में SBI, डाकघर, HDFC, ICICI और PNB की ब्याज दरों की तुलना करें।",
        "ऑनलाइन बुकिंग: अपने बैंक ऐप (SBI YONO, HDFC, iMobile, PNB One) में लॉग इन करें → Deposits → Open Fixed Deposit चुनें।",
        "ऑफलाइन बुकिंग: पासबुक व आधार/पैन लेकर बैंक शाखा या डाकघर जाएं और FD फॉर्म भरें।",
        "अवधि (जैसे 1 साल, 3 साल, 5 साल) चुनें, नॉमिनी का नाम जोड़ें और ब्याज प्राप्ति का विकल्प चुनें।"
      ],
      bestPlatforms: [
        { name: "SBI फिक्स्ड डिपॉजिट", note: "सबसे बड़ा सरकारी बैंक (~6.5%–7.1%*)", url: "https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits" },
        { name: "डाकघर टाइम डिपॉजिट", note: "100% सरकारी सुरक्षा (~6.9%–7.5%*)", url: "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx" },
        { name: "HDFC बैंक FD", note: "तेज़ ऑनलाइन बुकिंग (~6.6%–7.4%*)", url: "https://www.hdfcbank.com/personal/save/deposits/fixed-deposit-interest-rate" },
        { name: "ICICI बैंक FD", note: "सुविधाजनक अवधि व ऐप (~6.7%–7.25%*)", url: "https://www.icicibank.com/personal-banking/deposits/fixed-deposit/fd-interest-rates" }
      ],
      warning: "तय समय से पहले FD तोड़ने पर 0.5%–1% जुर्माना कट सकता है। 5-वर्षीय टैक्स-सेवर FD को 5 साल से पहले नहीं तोड़ा जा सकता।"
    },
    "पीपीएफ (PPF)": {
      title: "पब्लिक प्रोविडेंट फंड (PPF - लोक भविष्य निधि)",
      risk: "बहुत कम (100% भारत सरकार की गारंटी)",
      typicalReturn: "~7.1% वार्षिक (सरकार द्वारा तय, 100% टैक्स-फ्री)",
      lockIn: "15 वर्ष (5–7 वर्ष बाद विशेष शर्तों पर आंशिक निकासी व 3–6 वर्ष में लोन सुविधा)",
      safety: "भारत सरकार द्वारा 100% सुरक्षित व टैक्स-मुक्त (EEE)",
      summary:
        "लंबी अवधि की बचत का सबसे सुरक्षित सरकारी विकल्प। साल में ₹500 से ₹1.5 लाख तक जमा कर सकते हैं। ब्याज और मैच्योरिटी राशि पूरी तरह टैक्स-फ्री होती है।",
      steps: [
        "किसी भी डाकघर (Post Office) जाएं या SBI / HDFC / ICICI / PNB नेटबैंकिंग का उपयोग करें।",
        "आधार, पैन और 1 फोटो के साथ PPF खाता खोलने का फॉर्म (Form-A) भरें।",
        "न्यूनतम ₹500 जमा करके खाता सक्रिय करें (हर वित्तीय वर्ष कम से कम ₹500 जमा रखना ज़रूरी है)।",
        "नॉमिनी जोड़ें और UPI या नेटबैंकिंग से अपनी सुविधा अनुसार पैसे जमा करें।"
      ],
      bestPlatforms: [
        { name: "इंडिया पोस्ट PPF", note: "देश के हर डाकघर में उपलब्ध", url: "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx" },
        { name: "SBI ऑनलाइन PPF", note: "YONO / नेटबैंकिंग से खोलें", url: "https://sbi.co.in/web/personal-banking/investments-deposits/govt-schemes/ppf" },
        { name: "राष्ट्रीय बचत संस्थान", note: "सरकारी नियम व वर्तमान ब्याज दरें", url: "https://www.nsiindia.gov.in/" }
      ],
      warning: "साल में न्यूनतम ₹500 जमा न करने पर खाता निष्क्रिय हो जाता है (₹50 प्रति वर्ष पुनः सक्रिय शुल्क)।"
    },
    "म्यूचुअल फंड / SIP": {
      title: "म्यूचुअल फंड और SIP (Systematic Investment Plan)",
      risk: "मध्यम से अधिक (बाज़ार आधारित — रिटर्न की गारंटी नहीं)",
      typicalReturn: "बाज़ार अनुसार (लंबी अवधि में ऐतिहासिक रूप से ~10%–12%, उतार-चढ़ाव संभव)",
      lockIn: "सामान्य फंड में कोई लॉक-इन नहीं (ELSS में 3 वर्ष)। 1 वर्ष से पहले निकालने पर ~1% एग्ज़िट लोड संभव।",
      safety: "SEBI द्वारा विनियमित; लेकिन बाज़ार के साथ कीमत घट-बढ़ सकती है",
      summary:
        "SIP के ज़रिए आप हर महीने छोटी राशि (₹100 या ₹500 से शुरू) नियमित रूप से निवेश कर सकते हैं। 5 वर्ष से अधिक के लक्ष्यों के लिए उपयुक्त।",
      steps: [
        "पैन कार्ड, आधार और बैंक खाते से एक बार KYC पूरा करें (ऑनलाइन e-KYC में ~10 मिनट लगते हैं)।",
        "कम शुल्क वाले 'Direct Plan' के लिए आधिकारिक बैंक AMC वेबसाइट या MFCentral का उपयोग करें।",
        "अपने लक्ष्य के अनुसार फंड चुनें (जैसे इंडेक्स या फ्लेक्सी-कैप फंड)।",
        "मासिक SIP तारीख चुनें और बैंक खाते से UPI AutoPay / e-Mandate सेट करें।"
      ],
      bestPlatforms: [
        { name: "MFCentral (आधिकारिक पोर्टल)", note: "CAMS व KFintech का साझा मंच", url: "https://www.mfcentral.com/" },
        { name: "SBI म्यूचुअल फंड", note: "SBI समर्थित भरोसेमंद फंड हाउस", url: "https://www.sbimf.com/" },
        { name: "HDFC म्यूचुअल फंड", note: "डायरेक्ट SIP की सुविधा", url: "https://www.hdfcfund.com/" },
        { name: "AMFI निवेशक शिक्षा", note: "म्यूचुअल फंड की आधिकारिक जानकारी", url: "https://www.amfiindia.com/" }
      ],
      warning: "म्यूचुअल फंड निवेश बाज़ार जोखिमों के अधीन हैं। आपातकालीन फंड का पैसा कभी इक्विटी फंड में न लगाएं।"
    },
    "इंडेक्स फंड (Index Funds)": {
      title: "इंडेक्स फंड (Nifty 50 / Sensex आधारित)",
      risk: "मध्यम से अधिक (बाज़ार आधारित)",
      typicalReturn: "बाज़ार सूचकांक (Nifty 50 / Sensex) के अनुसार रिटर्न",
      lockIn: "कोई लॉक-इन नहीं",
      safety: "SEBI द्वारा विनियमित; देश की शीर्ष 50/30 कंपनियों में निवेश",
      summary:
        "अलग-अलग शेयर चुनने के बजाय इंडेक्स फंड बहुत कम खर्च में भारत की शीर्ष 50 (Nifty 50) या 30 (Sensex) बड़ी कंपनियों में स्वतः निवेश करता है।",
      steps: [
        "PAN व आधार से म्यूचुअल फंड KYC पूरा करें।",
        "MFCentral या किसी बैंक AMC पोर्टल पर 'Direct Nifty 50 Index Fund' चुनें।",
        "₹500/माह से SIP शुरू करें और कम से कम 5–7 वर्ष के लिए धैर्य रखें।"
      ],
      bestPlatforms: [
        { name: "MFCentral आधिकारिक पोर्टल", note: "बिना ब्रोकर कमीशन के निवेश", url: "https://www.mfcentral.com/" },
        { name: "AMFI इंडिया", note: "SEBI पंजीकृत फंड की जांच करें", url: "https://www.amfiindia.com/" },
        { name: "NSE इंडिया इंडेक्स", note: "Nifty 50 की आधिकारिक जानकारी", url: "https://www.nseindia.com/" }
      ],
      warning: "बाज़ार में गिरावट के समय इंडेक्स फंड भी 15%–30% नीचे आ सकते हैं। केवल लंबी अवधि के पैसे लगाएं।"
    },
    "शेयर बाज़ार (Direct Stocks)": {
      title: "प्रत्यक्ष शेयर बाज़ार (Direct Stocks)",
      risk: "अधिक (अध्ययन व अनुभव आवश्यक)",
      typicalReturn: "अनिश्चित — कीमतें तेज़ी से बढ़ या घट सकती हैं",
      lockIn: "कोई लॉक-इन नहीं — NSE/BSE पर बाज़ार समय में खरीद-बिक्री",
      safety: "SEBI द्वारा विनियमित एक्सचेंज; बिना जानकारी के निवेश में नुकसान का जोखिम अधिक",
      summary:
        "शेयर खरीदने का अर्थ किसी कंपनी में छोटी हिस्सेदारी लेना है। मुनाफ़ा और नुकसान सीधे उस कंपनी के व्यापारिक प्रदर्शन पर निर्भर करता है।",
      steps: [
        "SEBI पंजीकृत ब्रोकर या बैंक (SBI Securities, HDFC Sec, Zerodha आदि) के पास Demat + Trading खाता खोलें।",
        "निवेश से पहले कंपनी का मुनाफ़ा, कर्ज़ और बिज़नेस मॉडल समझें।",
        "WhatsApp, Telegram या 'पक्का मुनाफ़ा' बताने वाले टिप्स पर कभी शेयर न खरीदें।"
      ],
      bestPlatforms: [
        { name: "SEBI निवेशक शिक्षा पोर्टल", note: "निःशुल्क आधिकारिक बाज़ार शिक्षा", url: "https://investor.sebi.gov.in/" },
        { name: "NSE इंडिया", note: "नेशनल स्टॉक एक्सचेंज वेबसाइट", url: "https://www.nseindia.com/" },
        { name: "BSE इंडिया", note: "बॉम्बे स्टॉक एक्सचेंज वेबसाइट", url: "https://www.bseindia.com/" }
      ],
      warning: "बिना पूरी समझ के फ्यूचर्स/ऑप्शंस (F&O) या अनजान टिप्स से दूर रहें।"
    }
  }
};

export const bankComparisonData = [
  {
    bankEn: "India Post (Post Office TD / PPF)",
    bankHi: "डाकघर (Post Office TD / PPF)",
    fdRate: "6.9% – 7.5% p.a.*",
    seniorRate: "Same sovereign rate (7.5% on 5Y TD / 8.2% SCSS)",
    seniorRateHi: "सरकारी दर (5Y TD पर 7.5% / SCSS पर 8.2%)",
    bestForEn: "100% Govt Guarantee & village doorstep access",
    bestForHi: "100% भारत सरकार की गारंटी व हर गाँव में उपलब्ध",
    url: "https://www.indiapost.gov.in/Financial/Pages/Content/Post-Office-Saving-Schemes.aspx"
  },
  {
    bankEn: "State Bank of India (SBI)",
    bankHi: "स्टेट बैंक ऑफ इंडिया (SBI)",
    fdRate: "6.50% – 7.10% p.a.*",
    seniorRate: "+0.50% extra (up to ~7.50%*)",
    seniorRateHi: "+0.50% अतिरिक्त (~7.50% तक*)",
    bestForEn: "Largest PSU bank, YONO FD & SBI Mutual Fund SIPs",
    bestForHi: "सबसे बड़ा सरकारी बैंक, YONO FD व SBI म्यूचुअल फंड SIP",
    url: "https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits"
  },
  {
    bankEn: "Punjab National Bank (PNB)",
    bankHi: "पंजाब नेशनल बैंक (PNB)",
    fdRate: "6.50% – 7.25% p.a.*",
    seniorRate: "+0.50% extra (up to ~7.75%*)",
    seniorRateHi: "+0.50% अतिरिक्त (~7.75% तक*)",
    bestForEn: "Strong rural & semi-urban PSU branch network",
    bestForHi: "ग्रामीण व कस्बाई क्षेत्रों में मजबूत सरकारी बैंक शाखाएं",
    url: "https://www.pnbindia.in/Interest-Rates-Deposit.html"
  },
  {
    bankEn: "HDFC Bank",
    bankHi: "एचडीएफसी बैंक (HDFC Bank)",
    fdRate: "6.60% – 7.40% p.a.*",
    seniorRate: "+0.50% extra (up to ~7.90%*)",
    seniorRateHi: "+0.50% अतिरिक्त (~7.90% तक*)",
    bestForEn: "Instant digital FD booking & HDFC MF SIP portal",
    bestForHi: "तुरंत ऑनलाइन FD बुकिंग व HDFC म्यूचुअल फंड SIP",
    url: "https://www.hdfcbank.com/personal/save/deposits/fixed-deposit-interest-rate"
  },
  {
    bankEn: "ICICI Bank",
    bankHi: "आईसीआईसीआई बैंक (ICICI Bank)",
    fdRate: "6.70% – 7.25% p.a.*",
    seniorRate: "+0.50% extra (up to ~7.80%*)",
    seniorRateHi: "+0.50% अतिरिक्त (~7.80% तक*)",
    bestForEn: "Flexible tenures, iMobile app & ICICI Pru SIPs",
    bestForHi: "सुविधाजनक अवधि, iMobile ऐप व ICICI Pru SIP",
    url: "https://www.icicibank.com/personal-banking/deposits/fixed-deposit/fd-interest-rates"
  },
  {
    bankEn: "Axis Bank",
    bankHi: "एक्सिस बैंक (Axis Bank)",
    fdRate: "6.70% – 7.25% p.a.*",
    seniorRate: "+0.50% extra (up to ~7.75%*)",
    seniorRateHi: "+0.50% अतिरिक्त (~7.75% तक*)",
    bestForEn: "Competitive medium-term FDs & digital banking",
    bestForHi: "मध्यम अवधि की बेहतर FD दरें व डिजिटल बैंकिंग",
    url: "https://www.axisbank.com/interest-rate-on-deposits"
  }
];

export const investUiText = {
  en: {
    calcEyebrow: "INTERACTIVE EDUCATIONAL CALCULATOR",
    calcTitle: "Estimate your SIP & FD growth simply.",
    calcDesc: "Plan before you save or invest. Adjust monthly SIP or Fixed Deposit inputs below.",
    tabSip: "SIP Calculator",
    tabFd: "FD Calculator",
    monthlySip: "Monthly SIP Investment",
    fdAmount: "Fixed Deposit Amount",
    expectedReturn: "Expected Annual Return",
    fdRate: "Annual Bank Interest Rate",
    tenure: "Time Period (Years)",
    seniorToggle: "Senior Citizen (+0.50% extra interest)",
    investedLabel: "Total Invested",
    gainLabel: "Est. Wealth Gain",
    totalValueLabel: "Estimated Total Value",
    principalLabel: "Principal Deposited",
    interestEarnedLabel: "Total Interest Earned",
    maturityLabel: "Estimated Maturity Value",
    investedShare: "Principal Share",
    gainShare: "Estimated Return Share",
    compareTitle: "Quick Safe-Savings Comparison: FD vs PPF vs Sukanya Samriddhi (SSY)",
    compareItems: [
      { name: "Fixed Deposit (FD)", risk: "Low (DICGC ₹5L)", lockIn: "7 days – 10 yrs", rate: "~6.5% – 7.5% p.a.", tax: "Interest taxable" },
      { name: "PPF (Govt Backed)", risk: "Very Low (Govt)", lockIn: "15 years", rate: "~7.1% p.a.", tax: "100% Tax-Free (EEE)" },
      { name: "Sukanya Samriddhi (Girl Child)", risk: "Very Low (Govt)", lockIn: "21 years", rate: "8.2% p.a.", tax: "100% Tax-Free (EEE)" }
    ],
    sipNote: "Illustration only: Mutual fund returns depend on market performance and are not guaranteed.",
    fdNote: "Calculated using standard Indian bank quarterly compounding. Verify exact tenure rates with your bank.",
    bankTableEyebrow: "BANK INTEREST RATE & PLATFORM GUIDE",
    bankTableTitle: "Which Banks & Portals Are Best for FD & SIP?",
    bankTableDesc:
      "Scheduled Indian bank deposits are insured up to ₹5 Lakh by DICGC (RBI), while Post Office schemes carry 100% Government guarantee.",
    colBank: "Bank / Institution",
    colRegular: "Indicative FD Rate",
    colSenior: "Senior Citizen Rate",
    colBestFor: "Best For",
    colLink: "Official Site",
    visitSite: "Visit Site",
    rateFootnote:
      "*Indicative ranges shown for educational comparison only. Interest rates change periodically — verify live rates on the official bank website before booking.",
    modalRisk: "Risk Level",
    modalReturn: "Indicative Return",
    modalLockIn: "Lock-in & Exit Rules",
    modalSafety: "Safety / Regulation",
    modalStepsTitle: "Step-by-Step Booking / Starting Process",
    modalPlatformsTitle: "Trusted Official Banks & Portals",
    modalOpenCalc: "Try SIP / FD Calculator"
  },
  hi: {
    calcEyebrow: "इंटरैक्टिव शैक्षिक कैलकुलेटर",
    calcTitle: "अपनी SIP और FD की अनुमानित बढ़त देखें।",
    calcDesc: "बचत या निवेश शुरू करने से पहले नीचे स्लाइडर बदलकर अनुमानित राशि जांचें।",
    tabSip: "SIP कैलकुलेटर",
    tabFd: "FD कैलकुलेटर",
    monthlySip: "मासिक SIP निवेश राशि",
    fdAmount: "फिक्स्ड डिपॉजिट (FD) राशि",
    expectedReturn: "अनुमानित वार्षिक रिटर्न दर",
    fdRate: "बैंक की वार्षिक ब्याज दर",
    tenure: "अवधि (वर्षों में)",
    seniorToggle: "वरिष्ठ नागरिक (+0.50% अतिरिक्त ब्याज जोड़ें)",
    investedLabel: "कुल जमा राशि",
    gainLabel: "अनुमानित मुनाफ़ा",
    totalValueLabel: "अनुमानित कुल मूल्य",
    principalLabel: "जमा की गई मूल राशि",
    interestEarnedLabel: "कुल अर्जित ब्याज",
    maturityLabel: "मैच्योरिटी पर अनुमानित राशि",
    investedShare: "मूल जमा हिस्सा",
    gainShare: "ब्याज / लाभ हिस्सा",
    compareTitle: "त्वरित तुलना: FD बनाम PPF बनाम सुकन्या समृद्धि (SSY)",
    compareItems: [
      { name: "फिक्स्ड डिपॉजिट (FD)", risk: "कम (₹5 लाख बीमा)", lockIn: "7 दिन – 10 वर्ष", rate: "~6.5% – 7.5% वार्षिक", tax: "ब्याज कर योग्य" },
      { name: "PPF (सरकारी बचत)", risk: "बहुत कम (सरकारी)", lockIn: "15 वर्ष", rate: "~7.1% वार्षिक", tax: "100% टैक्स-फ्री (EEE)" },
      { name: "सुकन्या समृद्धि (बेटियों हेतु)", risk: "बहुत कम (सरकारी)", lockIn: "21 वर्ष", rate: "8.2% वार्षिक", tax: "100% टैक्स-फ्री (EEE)" }
    ],
    sipNote: "केवल शैक्षिक उदाहरण: म्यूचुअल फंड रिटर्न बाज़ार पर निर्भर करते हैं और गारंटीड नहीं होते।",
    fdNote: "भारतीय बैंकों की मानक तिमाही चक्रवृद्धि गणना पर आधारित। बुक करने से पहले बैंक की लाइव दर जांचें।",
    bankTableEyebrow: "बैंक ब्याज दर व बुकिंग मार्गदर्शिका",
    bankTableTitle: "FD और SIP के लिए कौन सा बैंक व पोर्टल बेहतर है?",
    bankTableDesc:
      "भारतीय अनुसूचित बैंकों में ₹5 लाख तक की जमा RBI के DICGC द्वारा बीमित होती है, और डाकघर योजनाओं में 100% भारत सरकार की गारंटी मिलती है।",
    colBank: "बैंक / संस्थान",
    colRegular: "सांकेतिक FD ब्याज दर",
    colSenior: "वरिष्ठ नागरिक दर",
    colBestFor: "किसके लिए बेहतर",
    colLink: "आधिकारिक वेबसाइट",
    visitSite: "साइट खोलें",
    rateFootnote:
      "*ऊपर दी गई ब्याज दरें केवल शैक्षिक तुलना के लिए सांकेतिक हैं। दरें समय-समय पर बदलती हैं — बुक करने से पहले बैंक की आधिकारिक वेबसाइट पर लाइव दर अवश्य जांचें।",
    modalRisk: "जोखिम स्तर",
    modalReturn: "अनुमानित रिटर्न",
    modalLockIn: "लॉक-इन व निकासी नियम",
    modalSafety: "सुरक्षा / नियामक",
    modalStepsTitle: "बुक करने या शुरू करने की आसान प्रक्रिया",
    modalPlatformsTitle: "भरोसेमंद बैंक और आधिकारिक पोर्टल लिंक",
    modalOpenCalc: "SIP / FD कैलकुलेटर आज़माएं"
  }
};
