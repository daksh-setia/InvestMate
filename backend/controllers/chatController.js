const SchemeService = require('../services/schemeService');
const ApiResponse = require('../utils/apiResponse');

const SCHEME_ALIASES = [
  { terms: ['kisan', 'pm-kisan', 'pmkisan', 'किसान', 'पीएम-किसान', 'पीएम किसान', 'खेती'], match: 'pm-kisan' },
  { terms: ['ayushman', 'pm-jay', 'pmjay', 'arogya', 'आयुष्मान', 'आरोग्य'], match: 'ayushman' },
  { terms: ['atal', 'apy', 'अटल'], match: 'atal' },
  { terms: ['suraksha', 'pmsby', 'accident insurance', 'सुरक्षा बीमा', 'दुर्घटना बीमा'], match: 'suraksha' },
  { terms: ['jeevan jyoti', 'pmjjby', 'जीवन ज्योति'], match: 'jeevan-jyoti' },
  { terms: ['sukanya', 'ssy', 'girl child', 'beti', 'सुकन्या', 'बेटी'], match: 'sukanya' },
  { terms: ['shram yogi', 'pm-sym', 'pmsym', 'maan-dhan', 'maandhan', 'श्रम योगी', 'मान-धन', 'मानधन'], match: 'shram-yogi' },
  { terms: ['ignoaps', 'old age', 'destitute', 'vriddha', 'वृद्धावस्था', 'इंदिरा गांधी'], match: 'ignoaps' },
  { terms: ['pmay', 'awas', 'house', 'housing', 'home', 'आवास', 'मकान', 'घर'], match: 'awas' },
  { terms: ['mgnrega', 'nrega', 'job card', 'employment', 'मनरेगा', 'नरेगा', 'रोज़गार', 'जॉब कार्ड'], match: 'mgnrega' }
];

const INTENT_TERMS = {
  eligibility: [
    'eligible', 'eligibility', 'criteria', 'qualify', 'qualification', 'income', 'salary',
    'earn', 'age', 'sector', 'occupation', 'work', 'who can', 'who is', 'taxpayer', 'bpl',
    'kaun', 'patra', 'patrata', 'aay', 'kamai', 'umra', 'umar',
    'पात्र', 'पात्रता', 'योग्य', 'कौन', 'आय', 'कमाई', 'उम्र', 'आयु', 'पेशा', 'काम', 'क्षेत्र', 'बीपीएल'
  ],
  documents: [
    'document', 'documents', 'aadhaar', 'aadhar', 'pan', 'passbook', 'ration', 'certificate',
    'paper', 'papers', 'checklist', 'kyc', 'dastavez', 'kagaz',
    'दस्तावेज़', 'दस्तावेज', 'कागज', 'आधार', 'पासबुक', 'राशन', 'प्रमाण'
  ],
  finePrint: [
    'fee', 'fees', 'charge', 'charges', 'cost', 'hidden', 'lock-in', 'lock in', 'lockin',
    'penalty', 'penalties', 'exit', 'withdraw', 'withdrawal', 'fine print', 'fine-print',
    'shulk', 'kharch', 'jurmana',
    'शुल्क', 'फीस', 'खर्च', 'लॉक-इन', 'लॉक', 'जुर्माना', 'निकासी', 'शर्तें'
  ],
  apply: [
    'apply', 'application', 'register', 'registration', 'enroll', 'enrol', 'form', 'portal',
    'website', 'link', 'where', 'how to', 'helpline', 'csc', 'process', 'kaise', 'kahan',
    'आवेदन', 'कैसे', 'कहाँ', 'कहां', 'फॉर्म', 'पोर्टल', 'हेल्पलाइन', 'लिंक', 'प्रक्रिया'
  ],
  benefits: [
    'benefit', 'benefits', 'amount', 'money', 'how much', 'rupee', 'rupees', 'return', 'returns',
    'interest', 'cover', 'coverage', 'sum assured', 'grant', 'kitna', 'kitne', 'paisa', 'paise', 'fayda',
    'लाभ', 'फायदा', 'राशि', 'कितना', 'कितने', 'पैसे', 'ब्याज', 'कवर'
  ]
};

const GROUP_QUERIES = [
  {
    terms: ['all scheme', 'all schemes', 'list scheme', 'list schemes', 'show schemes', 'available schemes', 'सभी योजना', 'सारी योजना', 'कौन-कौन सी योजना'],
    filter: () => true,
    titleEn: 'Here are all available government welfare schemes on InvestMate:',
    titleHi: 'InvestMate पर उपलब्ध सभी प्रमुख सरकारी कल्याण योजनाएं:'
  },
  {
    terms: ['pension', 'retired', 'retirement', 'elderly', 'senior citizen', 'old', 'पेंशन', 'बुजुर्ग', 'वरिष्ठ'],
    filter: (s) => s.categoryName?.toLowerCase() === 'pension' || s.tags?.includes('senior-citizens'),
    titleEn: 'Pension & senior citizen welfare schemes you can explore:',
    titleHi: 'पेंशन एवं वरिष्ठ नागरिकों के लिए प्रमुख सरकारी योजनाएं:'
  },
  {
    terms: ['farmer', 'farmers', 'agriculture', 'farming', 'crop', 'land', 'किसान', 'खेती', 'कृषि'],
    filter: (s) =>
      s.categoryName?.toLowerCase() === 'agriculture' ||
      s.eligibilityCriteria?.targetOccupations?.some((o) => o.toLowerCase().includes('farmer')),
    titleEn: 'Schemes relevant for farmers and agricultural households:',
    titleHi: 'किसानों एवं कृषि परिवारों के लिए उपयुक्त सरकारी योजनाएं:'
  },
  {
    terms: ['worker', 'workers', 'asha', 'anganwadi', 'labour', 'labor', 'unorganized', 'आशा', 'आंगनवाड़ी', 'मज़दूर', 'श्रमिक', 'कामगार'],
    filter: (s) =>
      s.tags?.some((t) => ['asha', 'anganwadi', 'unorganized', 'frontline-workers'].includes(t)) ||
      s.eligibilityCriteria?.workSector?.toLowerCase().includes('unorganized'),
    titleEn: 'Schemes tailored for unorganized workers & ASHA/Anganwadi frontline workers:',
    titleHi: 'असंगठित क्षेत्र के कामगारों व ASHA/आंगनवाड़ी कार्यकर्ताओं के लिए योजनाएं:'
  },
  {
    terms: ['girl', 'daughter', 'woman', 'women', 'education', 'student', 'scholarship', 'बेटी', 'लड़की', 'महिला', 'शिक्षा', 'छात्र'],
    filter: (s) => s.categoryName?.toLowerCase() === 'education' || s.eligibilityCriteria?.gender === 'Female',
    titleEn: 'Education & girl-child focused schemes:',
    titleHi: 'शिक्षा व बेटियों के भविष्य के लिए प्रमुख योजनाएं:'
  },
  {
    terms: ['insurance', 'life cover', 'accident', 'health', 'hospital', 'बीमा', 'दुर्घटना', 'स्वास्थ्य', 'अस्पताल'],
    filter: (s) => ['health', 'social welfare'].includes(s.categoryName?.toLowerCase()),
    titleEn: 'Health & affordable insurance protection schemes:',
    titleHi: 'स्वास्थ्य व किफायती बीमा सुरक्षा योजनाएं:'
  },
  {
    terms: ['housing', 'house', 'home', 'employment', 'job', 'आवास', 'मकान', 'रोज़गार'],
    filter: (s) => ['housing', 'employment'].includes(s.categoryName?.toLowerCase()),
    titleEn: 'Housing & rural employment welfare schemes:',
    titleHi: 'आवास एवं ग्रामीण रोज़गार सुरक्षा योजनाएं:'
  }
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasKeyword(text, term) {
  const lowerTerm = term.toLowerCase();
  if (/^[a-z0-9\s-]+$/i.test(lowerTerm)) {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(lowerTerm)}(?:$|[^a-z0-9])`, 'i');
    return pattern.test(text);
  }
  return text.includes(lowerTerm);
}

function matchesAny(text, terms) {
  return terms.some((t) => hasKeyword(text, t));
}

function detectIntent(text) {
  for (const intent of ['eligibility', 'documents', 'finePrint', 'apply', 'benefits']) {
    if (matchesAny(text, INTENT_TERMS[intent])) {
      return intent;
    }
  }
  return 'overview';
}

function getLocalizedSchemeData(scheme, lang) {
  if (lang === 'hi' && scheme.translations?.hi) {
    const hi = scheme.translations.hi;
    return {
      name: hi.name || scheme.name,
      categoryName: hi.categoryName || scheme.categoryName,
      shortDescription: hi.shortDescription || scheme.shortDescription,
      eligibilityCriteria: {
        ...(scheme.eligibilityCriteria || {}),
        ...(hi.eligibilityCriteria || {})
      },
      benefits: hi.benefits || scheme.benefits || [],
      finePrint: {
        ...(scheme.finePrint || {}),
        ...(hi.finePrint || {})
      },
      applicationProcedure: {
        ...(scheme.applicationProcedure || {}),
        ...(hi.applicationProcedure || {})
      },
      requiredDocuments: hi.documents ? hi.documents.map((d) => d.name) : scheme.requiredDocuments || [],
      officialPortalUrl: scheme.officialPortalUrl
    };
  }
  return {
    name: scheme.name,
    categoryName: scheme.categoryName,
    shortDescription: scheme.shortDescription,
    eligibilityCriteria: scheme.eligibilityCriteria || {},
    benefits: scheme.benefits || [],
    finePrint: scheme.finePrint || {},
    applicationProcedure: scheme.applicationProcedure || {},
    requiredDocuments: scheme.requiredDocuments || [],
    officialPortalUrl: scheme.officialPortalUrl
  };
}

function formatAgeText(ec, lang) {
  if (ec.ageRange) return ec.ageRange;
  const min = ec.minAge;
  const max = ec.maxAge;
  if (min !== null && min !== undefined && max !== null && max !== undefined) {
    return lang === 'hi' ? `${min} से ${max} वर्ष` : `${min} to ${max} years`;
  }
  if (min !== null && min !== undefined) {
    return lang === 'hi' ? `न्यूनतम ${min} वर्ष` : `Minimum ${min} years`;
  }
  if (max !== null && max !== undefined) {
    return lang === 'hi' ? `अधिकतम ${max} वर्ष` : `Up to ${max} years`;
  }
  return lang === 'hi' ? 'कोई आयु सीमा नहीं' : 'All ages eligible';
}

function formatSchemeByIntent(scheme, intent, lang) {
  const s = getLocalizedSchemeData(scheme, lang);
  const ec = s.eligibilityCriteria;
  const fp = s.finePrint;
  const ap = s.applicationProcedure;

  if (intent === 'eligibility') {
    const sector = ec.workSector || (ec.targetOccupations || []).join(', ');
    const rulesList = (ec.rules || []).slice(0, 3).map((r) => `• ${r}`).join('\n');
    if (lang === 'hi') {
      return (
        `${s.name} — पात्रता विवरण:\n` +
        `• कौन पात्र है: ${ec.eligiblePersons || s.shortDescription}\n` +
        `• कार्य क्षेत्र / पेशा: ${sector || 'सभी वर्ग'}\n` +
        `• आय सीमा: ${ec.incomeLimit || 'कोई विशेष आय सीमा नहीं'}\n` +
        `• आयु सीमा: ${formatAgeText(ec, 'hi')}\n` +
        (rulesList ? `मुख्य नियम:\n${rulesList}` : '')
      );
    }
    return (
      `${s.name} — Eligibility Criteria:\n` +
      `• Who can apply: ${ec.eligiblePersons || s.shortDescription}\n` +
      `• Work Sector / Occupation: ${sector || 'Open to all sectors'}\n` +
      `• Income Limit: ${ec.incomeLimit || 'No income limit'}\n` +
      `• Age Limit: ${formatAgeText(ec, 'en')}\n` +
      (rulesList ? `Key Rules:\n${rulesList}` : '')
    );
  }

  if (intent === 'documents') {
    const docsList = (s.requiredDocuments || []).map((d) => `• ${d}`).join('\n');
    if (lang === 'hi') {
      return (
        `${s.name} — आवश्यक दस्तावेज़:\n${docsList}\n\n` +
        `सुझाव: आवेदन करते समय मूल दस्तावेज़ और 2 स्व-सत्यापित फोटोकॉपी साथ रखें। InvestMate आपके आधार/पैन नंबर स्टोर नहीं करता।`
      );
    }
    return (
      `${s.name} — Required Documents:\n${docsList}\n\n` +
      `Tip: Carry original documents along with 2 self-attested photocopies. InvestMate never collects or stores your Aadhaar/PAN numbers.`
    );
  }

  if (intent === 'finePrint') {
    const warning = Array.isArray(fp.importantWarnings) ? fp.importantWarnings[0] : fp.importantWarnings;
    if (lang === 'hi') {
      return (
        `${s.name} — बारीक शर्तें (Fine-Print):\n` +
        `• लॉक-इन अवधि: ${fp.lockInPeriod || 'कोई लॉक-इन नहीं'}\n` +
        `• समय-पूर्व निकासी जुर्माना: ${fp.exitPenalties || 'कोई जुर्माना नहीं'}\n` +
        `• छुपा हुआ शुल्क: ${fp.hiddenCharges || '₹0 शुल्क'}\n` +
        `• निकासी नियम: ${fp.withdrawalConditions || 'DBT द्वारा सीधे बैंक खाते में'}\n` +
        (warning ? `• सावधानी: ${warning}` : '')
      );
    }
    return (
      `${s.name} — Fine-Print Transparency:\n` +
      `• Lock-in Period: ${fp.lockInPeriod || 'No lock-in'}\n` +
      `• Exit Penalties: ${fp.exitPenalties || 'None'}\n` +
      `• Hidden Fees: ${fp.hiddenCharges || '₹0 hidden charges'}\n` +
      `• Withdrawal Rules: ${fp.withdrawalConditions || 'Direct bank credit'}\n` +
      (warning ? `• Important Warning: ${warning}` : '')
    );
  }

  if (intent === 'apply') {
    const stepsList = (ap.steps || []).slice(0, 4).map((st, idx) => `${idx + 1}. ${st}`).join('\n');
    if (lang === 'hi') {
      return (
        `${s.name} — आवेदन प्रक्रिया:\n` +
        `• कहाँ आवेदन करें: ${ap.whereToApply || s.officialPortalUrl}\n` +
        `• आवेदन शुल्क: ${ap.processingFees || '₹0 (निःशुल्क)'}\n` +
        `• हेल्पलाइन: ${ap.officialHelpline || 'आधिकारिक पोर्टल देखें'}\n` +
        (stepsList ? `कदम:\n${stepsList}` : '')
      );
    }
    return (
      `${s.name} — How to Apply:\n` +
      `• Where to apply: ${ap.whereToApply || s.officialPortalUrl}\n` +
      `• Processing Fee: ${ap.processingFees || '₹0 (Free)'}\n` +
      `• Helpline: ${ap.officialHelpline || 'Check official portal'}\n` +
      (stepsList ? `Steps:\n${stepsList}` : '')
    );
  }

  if (intent === 'benefits') {
    const benefitsList = (s.benefits || []).map((b) => `• ${b}`).join('\n');
    if (lang === 'hi') {
      return (
        `${s.name} — मुख्य लाभ और राशि:\n${benefitsList}\n` +
        `• अनुमानित लाभ/रिटर्न: ${fp.expectedReturns || 'सरकारी नियमानुसार'}`
      );
    }
    return (
      `${s.name} — Key Benefits & Returns:\n${benefitsList}\n` +
      `• Expected Returns/Support: ${fp.expectedReturns || 'As per official norms'}`
    );
  }

  // Default overview
  const firstBenefit = s.benefits[0] || '';
  const income = ec.incomeLimit || (lang === 'hi' ? 'आधिकारिक नियमों के अनुसार' : 'Check scheme rules');
  if (lang === 'hi') {
    return (
      `${s.name} (${s.categoryName}):\n` +
      `${s.shortDescription}\n` +
      `• मुख्य लाभ: ${firstBenefit}\n` +
      `• पात्रता व आय सीमा: ${ec.eligiblePersons || ''} (${income})\n` +
      `• शुल्क / लॉक-इन: ${fp.hiddenCharges || '₹0'} | ${fp.lockInPeriod || 'कोई लॉक-इन नहीं'}\n` +
      `• आधिकारिक पोर्टल: ${s.officialPortalUrl}`
    );
  }
  return (
    `${s.name} (${s.categoryName}):\n` +
    `${s.shortDescription}\n` +
    `• Key benefit: ${firstBenefit}\n` +
    `• Who is eligible: ${ec.eligiblePersons || ''} (${income})\n` +
    `• Fine-print: ${fp.hiddenCharges || '₹0 fees'} | ${fp.lockInPeriod || 'No lock-in'}\n` +
    `• Official portal: ${s.officialPortalUrl}`
  );
}

function getSchemeSuggestions(schemeName, intent, lang) {
  const shortName = schemeName.split('(')[0].trim();
  if (lang === 'hi') {
    const all = [
      `${shortName} के लिए कौन पात्र है?`,
      `${shortName} के दस्तावेज़`,
      `${shortName} में आवेदन कैसे करें?`,
      `${shortName} की बारीक शर्तें`
    ];
    return all.filter((s) => !s.includes(intent === 'documents' ? 'दस्तावेज़' : intent === 'apply' ? 'आवेदन' : '___')).slice(0, 3);
  }
  const all = [
    `${shortName} eligibility & income limit`,
    `${shortName} documents needed`,
    `How to apply for ${shortName}?`,
    `${shortName} fees & lock-in`
  ];
  return all.slice(0, 3);
}

function getLiteracyReply(q, lang) {
  const topics = [
    {
      terms: ['bank', 'banks', 'interest rate', 'interest rates', 'sbi', 'hdfc', 'icici', 'pnb', 'axis', 'post office', 'konsa bank', 'byaj', 'बैंक', 'ब्याज दर'],
      en: {
        reply:
          'Bank FD & Savings Comparison (Indicative Rates — Verify on Bank Site):\n• Post Office Time Deposit: ~6.9%–7.5% p.a. (100% Sovereign Guarantee, available in villages)\n• State Bank of India (SBI): ~6.5%–7.1% p.a. (Senior Citizens +0.50% extra)\n• PNB / HDFC / ICICI / Axis Bank: ~6.6%–7.4% p.a. (Senior Citizens +0.50% extra)\n• Deposit Safety: Bank deposits up to ₹5 Lakh per bank are insured by RBI’s DICGC.\nScroll to the Savings & Investment section to use the live FD/SIP Calculator and bank links!',
        suggestions: ['How to book FD?', 'How to start SIP?', 'SIP calculator']
      },
      hi: {
        reply:
          'बैंक FD व ब्याज दर तुलना (सांकेतिक दरें — लाइव दर बैंक पोर्टल पर जांचें):\n• डाकघर टाइम डिपॉजिट (Post Office TD): ~6.9%–7.5% वार्षिक (100% सरकारी सुरक्षा, गाँव-गाँव में उपलब्ध)\n• स्टेट बैंक ऑफ इंडिया (SBI): ~6.5%–7.1% वार्षिक (वरिष्ठ नागरिकों को +0.50% अतिरिक्त)\n• PNB / HDFC / ICICI / Axis बैंक: ~6.6%–7.4% वार्षिक (वरिष्ठ नागरिकों को +0.50% अतिरिक्त)\n• सुरक्षा: RBI के DICGC द्वारा प्रति बैंक ₹5 लाख तक जमा सुरक्षित।\nनीचे "बचत और निवेश" सेक्शन में FD/SIP कैलकुलेटर और बैंक लिंक देखें!',
        suggestions: ['FD कैसे बुक करें?', 'SIP कैसे शुरू करें?', 'SIP कैलकुलेटर']
      }
    },
    {
      terms: ['calculator', 'sip calculator', 'fd calculator', 'calculate', 'कैलकुलेटर'],
      en: {
        reply:
          'Interactive SIP & FD Calculator:\nScroll down to the "Savings & Investment" section on this page!\n• SIP Calculator: Adjust monthly investment (₹500–₹50,000), expected annual return %, and years to estimate total wealth.\n• FD Calculator: Enter deposit amount, bank interest rate, years, and toggle Senior Citizen (+0.50%) to see quarterly-compounded maturity value.',
        suggestions: ['How to start SIP?', 'Bank FD interest rates', 'What is PPF?']
      },
      hi: {
        reply:
          'इंटरैक्टिव SIP और FD कैलकुलेटर:\nइस पेज पर नीचे "बचत और निवेश" सेक्शन में जाएं!\n• SIP कैलकुलेटर: मासिक निवेश (₹500–₹50,000), अनुमानित रिटर्न % और वर्ष चुनकर कुल अनुमानित राशि देखें।\n• FD कैलकुलेटर: जमा राशि, ब्याज दर, वर्ष और वरिष्ठ नागरिक (+0.50%) विकल्प के साथ मैच्योरिटी राशि देखें।',
        suggestions: ['SIP कैसे शुरू करें?', 'बैंक ब्याज दरें', 'PPF क्या है?']
      }
    },
    {
      terms: ['fd', 'fixed deposit', 'book fd', 'एफडी', 'फिक्स्ड डिपॉजिट'],
      en: {
        reply:
          'Fixed Deposit (FD) — How to Book & Details:\n• Risk: Low (DICGC insured up to ₹5 Lakh in scheduled banks; 100% Govt-backed in Post Office).\n• How to Book:\n1. Open NetBanking / Mobile App (SBI YONO, HDFC, ICICI iMobile, PNB One) or visit your branch/Post Office.\n2. Choose "Open Fixed Deposit", select tenure (7 days to 10 years) and payout/reinvestment option.\n3. Add nominee and confirm.\n• Check bank rates and test our FD Calculator in the Savings & Investment section!',
        suggestions: ['Bank FD interest rates', 'FD calculator', 'What is PPF?']
      },
      hi: {
        reply:
          'फिक्स्ड डिपॉजिट (FD) — बुक करने की प्रक्रिया:\n• जोखिम: कम (बैंकों में ₹5 लाख तक DICGC बीमा; डाकघर में 100% सरकारी सुरक्षा)।\n• बुक कैसे करें:\n1. बैंक ऐप (SBI YONO, HDFC, ICICI, PNB One) खोलें या अपनी बैंक शाखा/डाकघर जाएं।\n2. "Open Fixed Deposit" चुनें, अवधि (7 दिन से 10 वर्ष) तय करें।\n3. नॉमिनी का नाम जोड़ें और पुष्टि करें।\n• "बचत और निवेश" सेक्शन में बैंक ब्याज दरें व FD कैलकुलेटर देखें!',
        suggestions: ['बैंक ब्याज दरें', 'FD कैलकुलेटर', 'PPF क्या है?']
      }
    },
    {
      terms: ['ppf', 'public provident fund', 'पीपीएफ'],
      en: {
        reply:
          'Public Provident Fund (PPF) Basics:\n• Risk: Very Low (100% Government-backed)\n• Tenure / Lock-in: 15 years (partial withdrawal allowed after 5–7 years under specific rules).\n• How to Open: Visit any India Post Office or SBI / HDFC / ICICI NetBanking -> Open PPF Account with ₹500 minimum.\n• Returns & Tax: ~7.1% p.a. Govt-fixed rate, completely tax-free (EEE).',
        suggestions: ['Sukanya Samriddhi Yojana', 'Fixed Deposit (FD)', 'Atal Pension Yojana']
      },
      hi: {
        reply:
          'पब्लिक प्रोविडेंट फंड (PPF) की जानकारी:\n• जोखिम: बहुत कम (100% भारत सरकार द्वारा समर्थित)\n• लॉक-इन अवधि: 15 वर्ष (विशेष नियमों के तहत 5–7 वर्ष बाद आंशिक निकासी संभव)।\n• खाता कैसे खोलें: डाकघर या SBI / HDFC / ICICI नेटबैंकिंग से न्यूनतम ₹500 में खोल सकते हैं।\n• लाभ: ~7.1% वार्षिक सरकारी ब्याज व टैक्स में पूरी छूट (EEE)।',
        suggestions: ['सुकन्या समृद्धि योजना', 'FD कैसे बुक करें?', 'अटल पेंशन योजना']
      }
    },
    {
      terms: ['sip', 'mutual fund', 'mutual funds', 'stock', 'stocks', 'share', 'एसआईपी', 'म्यूचुअल फंड', 'शेयर'],
      en: {
        reply:
          'Mutual Funds / SIP — How to Start & Details:\n• Risk: Moderate to High (market-linked; returns are NOT guaranteed).\n• How to Start a SIP:\n1. Complete SEBI KYC (PAN + Aadhaar + Bank account).\n2. Use official bank AMCs (SBI Mutual Fund, HDFC MF, ICICI Pru MF) or official CAMS/KFintech portal (MFCentral.com).\n3. Choose a fund (Index/Balanced/Equity), set monthly amount (from ₹500), and enable bank e-Mandate.\n• Try our interactive SIP Calculator in the Savings & Investment section!',
        suggestions: ['SIP calculator', 'What is an emergency fund?', 'Fixed Deposit (FD)']
      },
      hi: {
        reply:
          'म्यूचुअल फंड / SIP — शुरू करने की प्रक्रिया:\n• जोखिम: मध्यम से अधिक (बाज़ार पर आधारित; रिटर्न की गारंटी नहीं)।\n• SIP कैसे शुरू करें:\n1. SEBI KYC पूरा करें (PAN + आधार + बैंक खाता)।\n2. बैंक AMC पोर्टल (SBI MF, HDFC MF, ICICI Pru MF) या आधिकारिक MFCentral.com का उपयोग करें।\n3. फंड चुनकर मासिक राशि (₹500 से) और ऑटो-डेबिट (e-Mandate) सेट करें।\n• "बचत और निवेश" सेक्शन में SIP कैलकुलेटर इस्तेमाल करें!',
        suggestions: ['SIP कैलकुलेटर', 'आपातकालीन फंड क्या है?', 'FD कैसे बुक करें?']
      }
    },
    {
      terms: ['emergency', 'savings account', 'आपातकालीन', 'बचत खाता'],
      en: {
        reply:
          'Emergency Fund & Savings Account:\n• Purpose: Covers unexpected medical, crop, or family emergencies without forcing you to borrow at high interest or break long-term deposits.\n• Rule of thumb: Keep 3–6 months of basic household expenses in a safe, easily accessible Savings Account.',
        suggestions: ['Ayushman Bharat PM-JAY', 'Fixed Deposit (FD)', 'Show all schemes']
      },
      hi: {
        reply:
          'आपातकालीन फंड और बचत खाता:\n• उद्देश्य: अचानक बीमारी या पारिवारिक ज़रूरत पड़ने पर महंगे कर्ज़ से बचने के लिए तुरंत उपलब्ध सुरक्षा राशि।\n• सुझाव: 3 से 6 महीने के बुनियादी खर्च के बराबर पैसा सुरक्षित बचत खाते में रखें।',
        suggestions: ['आयुष्मान भारत', 'FD क्या है?', 'सभी योजनाएं देखें']
      }
    },
    {
      terms: ['middleman', 'agent', 'broker', 'scam', 'fraud', 'otp', 'बिचौलिया', 'एजेंट', 'धोखा', 'ओटीपी'],
      en: {
        reply:
          'How to Stay Safe from Middlemen & Scams:\n• Official government welfare schemes (like PM-KISAN, PM-JAY, IGNOAPS) have ₹0 registration fee on .gov.in portals.\n• NEVER share your Aadhaar OTP, ATM PIN, or bank password over phone/SMS.\n• Only apply through official .gov.in portals, bank branches, Gram Panchayats, or authorized CSC centres.',
        suggestions: ['Documents needed', 'PM-KISAN eligibility', 'Ayushman Bharat']
      },
      hi: {
        reply:
          'बिचौलियों और धोखाधड़ी से बचने के नियम:\n• अधिकतर सरकारी योजनाओं (.gov.in पोर्टल) पर पंजीकरण शुल्क ₹0 होता है।\n• फोन या SMS पर कभी भी अपना आधार OTP, ATM पिन या बैंक पासवर्ड साझा न करें।\n• आवेदन केवल आधिकारिक .gov.in वेबसाइट, बैंक शाखा, ग्राम पंचायत या अधिकृत CSC केंद्र से ही करें।',
        suggestions: ['कौन से दस्तावेज़ चाहिए?', 'पीएम-किसान पात्रता', 'आयुष्मान भारत']
      }
    },
    {
      terms: ['document', 'documents', 'aadhaar', 'aadhar', 'pan', 'passbook', 'checklist', 'दस्तावेज़', 'दस्तावेज', 'आधार', 'पासबुक'],
      en: {
        reply:
          'Common Documents Needed Across Welfare Schemes:\n• Aadhaar Card (with mobile number linked for OTP)\n• Bank Passbook (Aadhaar-seeded / NPCI mapped for DBT)\n• Ration Card / Address Proof & Passport-size photos\n• Scheme-specific proof (Land Khatauni for PM-KISAN, BPL card for IGNOAPS, Birth Certificate for SSY).\nNote: InvestMate never stores your personal identity numbers.',
        suggestions: ['PM-KISAN documents', 'Sukanya Samriddhi documents', 'Ayushman Bharat documents']
      },
      hi: {
        reply:
          'सरकारी योजनाओं के लिए आमतौर पर ज़रूरी दस्तावेज़:\n• आधार कार्ड (मोबाइल नंबर से लिंक)\n• बैंक पासबुक (DBT के लिए आधार-सीडेड खाता)\n• राशन कार्ड / पते का प्रमाण व पासपोर्ट फोटो\n• योजना विशेष दस्तावेज़ (PM-KISAN के लिए खतौनी, IGNOAPS के लिए BPL कार्ड, SSY के लिए जन्म प्रमाण पत्र)।\nध्यान दें: InvestMate आपके व्यक्तिगत दस्तावेज़ कभी स्टोर नहीं करता।',
        suggestions: ['पीएम-किसान दस्तावेज़', 'सुकन्या समृद्धि दस्तावेज़', 'आयुष्मान भारत दस्तावेज़']
      }
    },
    {
      terms: ['health insurance', 'private insurance', 'waiting period', 'exclusion', 'arogya sanjeevani', 'room rent', 'co-pay', 'copay', 'health plan', 'स्वास्थ्य बीमा', 'निजी बीमा', 'आरोग्य संजीवनी'],
      en: {
        reply:
          'Health Insurance Buying Guide:\n• Check Govt Free Cover First: Verify Ayushman Bharat PM-JAY (₹5L/year free for eligible & 70+ seniors) at beneficiary.nha.gov.in.\n• Standard Starter Plan: Check IRDAI’s Arogya Sanjeevani policy offered by PSU insurers (New India, United India, National, Oriental) and Private insurers (HDFC ERGO, ICICI Lombard, Star Health, Niva Bupa).\n• Fine-Print to Check: Look for No Room Rent Cap, 0% Co-pay if possible, PED waiting periods (max 3 yrs), and local cashless network hospitals. Scroll to the Health Protection section for direct official portals!',
        suggestions: ['Ayushman Bharat eligibility', 'Documents needed', 'Show all schemes']
      },
      hi: {
        reply:
          'स्वास्थ्य बीमा खरीदने की गाइड:\n• पहले मुफ़्त सरकारी बीमा जांचें: beneficiary.nha.gov.in पर आयुष्मान भारत PM-JAY (पात्र व 70+ वरिष्ठ नागरिकों को ₹5 लाख/वर्ष मुफ़्त) देखें।\n• मानक प्लान: सभी सरकारी PSU (New India, United India, National, Oriental) व निजी कंपनियों (HDFC ERGO, ICICI Lombard, Star Health, Niva Bupa) का IRDAI मानक "आरोग्य संजीवनी" प्लान देखें।\n• ज़रूरी शर्तें: No Room Rent Cap, कम या 0% Co-pay, वेटिंग पीरियड व नजदीकी कैशलेस अस्पताल जांचें। ऊपर "स्वास्थ्य सुरक्षा" सेक्शन में सीधे लिंक दिए गए हैं!',
        suggestions: ['आयुष्मान भारत पात्रता', 'कौन से दस्तावेज़ चाहिए?', 'सभी योजनाएं देखें']
      }
    },
    {
      terms: ['investmate', 'what can you do', 'about', 'help', 'who are you', 'मदद', 'सहायता', 'क्या कर सकते'],
      en: {
        reply:
          'I am InvestMate Sahayak! I can help you:\n1. Check who is eligible, income limits & work sectors for 8+ verified schemes.\n2. Inspect fine-print rules (lock-in periods, penalties, ₹0 fees).\n3. View required documents & official .gov.in application steps.\n4. Learn safe savings basics (FD, PPF, Emergency Fund).\nNote: InvestMate is strictly educational and processes zero transactions.',
        suggestions: ['List all schemes', 'Farmer schemes', 'Pension schemes', 'Documents needed']
      },
      hi: {
        reply:
          'मैं InvestMate सहायक हूँ! मैं आपकी इन कामों में मदद कर सकता हूँ:\n1. 8+ सरकारी योजनाओं की पात्रता, आय सीमा और कार्य क्षेत्र की जानकारी देना।\n2. बारीक शर्तें (लॉक-इन अवधि, जुर्माना, ₹0 शुल्क) समझाना।\n3. आवश्यक दस्तावेज़ और आधिकारिक .gov.in आवेदन प्रक्रिया बताना।\n4. सुरक्षित बचत (FD, PPF, आपातकालीन फंड) समझाना।\nध्यान दें: InvestMate केवल शैक्षिक मंच है।',
        suggestions: ['सभी योजनाएं देखें', 'किसान योजनाएं', 'पेंशन योजनाएं', 'कौन से दस्तावेज़ चाहिए?']
      }
    },
    {
      terms: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'hlo', 'नमस्ते', 'हेलो', 'प्रणाम'],
      en: {
        reply:
          'Namaste! Welcome to InvestMate Sahayak. What would you like to know today? You can ask about a specific scheme, your eligibility/income criteria, documents required, or safe savings!',
        suggestions: ['List all schemes', 'PM-KISAN eligibility', 'Ayushman Bharat', 'Safe savings (FD / PPF)']
      },
      hi: {
        reply:
          'नमस्ते! InvestMate सहायक में आपका स्वागत है। आज आप क्या जानना चाहते हैं? आप किसी भी सरकारी योजना, पात्रता/आय सीमा, ज़रूरी दस्तावेज़ या सुरक्षित बचत के बारे में पूछ सकते हैं!',
        suggestions: ['सभी योजनाएं देखें', 'पीएम-किसान पात्रता', 'आयुष्मान भारत', 'सुरक्षित बचत (FD / PPF)']
      }
    }
  ];

  for (const topic of topics) {
    if (matchesAny(q, topic.terms)) {
      return topic[lang];
    }
  }
  return null;
}

/**
 * @desc    Interactive educational chat assistant backed by scheme database
 * @route   POST /api/chat
 * @access  Public (Guest accessible)
 */
const handleChat = async (req, res, next) => {
  try {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const lang = req.body?.lang === 'hi' ? 'hi' : 'en';
    const contextSchemeId = typeof req.body?.contextSchemeId === 'string' ? req.body.contextSchemeId.trim() : '';

    if (!rawMessage) {
      return ApiResponse.error(res, 400, 'Please enter a question to continue.');
    }

    const q = rawMessage.toLowerCase();
    const intent = detectIntent(q);
    const { schemes } = await SchemeService.getSchemes({ limit: 50, status: 'all' });

    // 1. Try matching a specific scheme by alias or name keywords
    const aliasHit = SCHEME_ALIASES.find((entry) => matchesAny(q, entry.terms));
    let matchedScheme = null;

    if (aliasHit) {
      matchedScheme = schemes.find((s) =>
        `${s.name} ${s.slug}`.toLowerCase().includes(aliasHit.match)
      );
    }

    if (!matchedScheme) {
      const stopWords = new Set(['what', 'which', 'when', 'where', 'this', 'that', 'with', 'from', 'for', 'the', 'and', 'are', 'can', 'about', 'scheme', 'schemes', 'yojana', 'details', 'tell', 'give', 'explain', 'need', 'needed', 'know', 'kaise', 'kya', 'kaun', 'liye', 'mein', 'bare']);
      const queryTokens = q
        .split(/[\s,?.!]+/)
        .filter((w) => w.length >= 3 && !stopWords.has(w));

      matchedScheme = schemes.find((s) => {
        const localized = getLocalizedSchemeData(s, lang);
        const titleHaystack = `${s.name} ${s.slug} ${localized.name}`.toLowerCase();
        return queryTokens.some((token) => hasKeyword(titleHaystack, token));
      });
    }

    // 2. If user asked a follow-up question (e.g. "what is the income limit?" or "documents needed") right after discussing a scheme
    if (!matchedScheme && contextSchemeId && intent !== 'overview') {
      const contextScheme = schemes.find((s) => s._id.toString() === contextSchemeId);
      if (contextScheme) {
        matchedScheme = contextScheme;
      }
    }

    if (matchedScheme) {
      const localized = getLocalizedSchemeData(matchedScheme, lang);
      return ApiResponse.success(res, 200, 'Chat response generated', {
        reply: formatSchemeByIntent(matchedScheme, intent, lang),
        matchedSchemes: [matchedScheme],
        contextSchemeId: matchedScheme._id,
        suggestions: getSchemeSuggestions(localized.name, intent, lang)
      });
    }

    // 3. Check persona / category / "list all schemes" queries
    const groupHit = GROUP_QUERIES.find((g) => matchesAny(q, g.terms));
    if (groupHit) {
      const groupMatches = schemes.filter(groupHit.filter);
      if (groupMatches.length > 0) {
        const lines = groupMatches.map((s) => {
          const loc = getLocalizedSchemeData(s, lang);
          const income = loc.eligibilityCriteria?.incomeLimit || '';
          return `• ${loc.name} — ${loc.shortDescription}${income ? ` (${income})` : ''}`;
        });
        const header = lang === 'hi' ? groupHit.titleHi : groupHit.titleEn;
        const firstTwo = groupMatches.slice(0, 2).map((s) => getLocalizedSchemeData(s, lang).name.split('(')[0].trim());
        const suggestions =
          lang === 'hi'
            ? [...firstTwo.map((n) => `${n} पात्रता`), 'कौन से दस्तावेज़ चाहिए?']
            : [...firstTwo.map((n) => `${n} eligibility`), 'Documents needed'];

        return ApiResponse.success(res, 200, 'Chat response generated', {
          reply: `${header}\n\n${lines.join('\n')}`,
          matchedSchemes: groupMatches.slice(0, 3),
          contextSchemeId: groupMatches[0]._id,
          suggestions
        });
      }
    }

    // 4. Financial literacy & general topics (FD, PPF, SIP, Emergency Fund, Middleman, Health Insurance, Greeting)
    const literacy = getLiteracyReply(q, lang);
    if (literacy) {
      return ApiResponse.success(res, 200, 'Chat response generated', {
        reply: literacy.reply,
        matchedSchemes: [],
        contextSchemeId: '',
        suggestions: literacy.suggestions
      });
    }

    // 5. Fallback
    const fallbackReply =
      lang === 'hi'
        ? `मुझे "${rawMessage}" से संबंधित सीधा उत्तर नहीं मिला। आप मुझसे इस तरह के प्रश्न पूछ सकते हैं:\n• "पीएम-किसान के लिए कौन पात्र है?"\n• "आयुष्मान भारत के दस्तावेज़ क्या हैं?"\n• "₹15,000 से कम आय वालों के लिए पेंशन योजना"\n• "FD और PPF में क्या अंतर है?"`
        : `I could not find an exact match for "${rawMessage}". Try asking specific questions like:\n• "Who is eligible for PM-KISAN?"\n• "Documents needed for Sukanya Samriddhi"\n• "Pension schemes for workers / elderly"\n• "What is the difference between FD and PPF?"`;

    const fallbackSuggestions =
      lang === 'hi'
        ? ['सभी योजनाएं देखें', 'पीएम-किसान पात्रता', 'आयुष्मान भारत', 'पेंशन योजनाएं']
        : ['List all schemes', 'PM-KISAN eligibility', 'Ayushman Bharat', 'Pension schemes'];

    return ApiResponse.success(res, 200, 'Chat response generated', {
      reply: fallbackReply,
      matchedSchemes: [],
      contextSchemeId: '',
      suggestions: fallbackSuggestions
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { handleChat };
