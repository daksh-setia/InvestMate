const SchemeService = require('../services/schemeService');
const ApiResponse = require('../utils/apiResponse');

const SCHEME_KEYWORDS = [
  { terms: ['kisan', 'pm-kisan', 'pmkisan', 'farmer', 'farming', 'किसान', 'खेती'], match: 'pm-kisan' },
  { terms: ['ayushman', 'pm-jay', 'pmjay', 'arogya', 'hospital', 'medical', 'आयुष्मान', 'इलाज', 'अस्पताल'], match: 'ayushman' },
  { terms: ['atal', 'apy', 'अटल'], match: 'atal pension' },
  { terms: ['suraksha', 'pmsby', 'accident', 'सुरक्षा', 'दुर्घटना'], match: 'suraksha bima' },
  { terms: ['jeevan', 'jyoti', 'pmjjby', 'life insurance', 'जीवन ज्योति'], match: 'jeevan jyoti' },
  { terms: ['sukanya', 'ssy', 'girl', 'daughter', 'beti', 'सुकन्या', 'बेटी', 'लड़की'], match: 'sukanya' },
  { terms: ['shram yogi', 'pm-sym', 'pmsym', 'labour', 'worker', 'श्रम योगी', 'मज़दूर'], match: 'shram yogi' },
  { terms: ['old age', 'ignoaps', 'elderly', 'senior', 'vriddha', 'बुजुर्ग', 'वृद्धावस्था'], match: 'old age pension' }
];

const KNOWLEDGE_TOPICS = {
  greeting: {
    terms: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'help', 'start', 'नमस्ते', 'हेलो', 'मदद', 'सहायता'],
    en: {
      reply:
        'Namaste! I am InvestMate Sahayak, your educational assistant. Ask me about any government scheme (like PM-KISAN, Ayushman Bharat, APY, Sukanya Samriddhi), required documents, fine-print fees/lock-ins, or safe savings basics.',
      suggestions: ['PM-KISAN details', 'Documents needed', 'Any hidden fees?', 'Safe savings (FD / PPF)']
    },
    hi: {
      reply:
        'नमस्ते! मैं InvestMate सहायक हूँ। आप मुझसे सरकारी योजनाओं (जैसे पीएम-किसान, आयुष्मान भारत, अटल पेंशन, सुकन्या समृद्धि), आवश्यक दस्तावेज़ों, बारीक शर्तों (फीस/लॉक-इन), या सुरक्षित बचत के बारे में पूछ सकते हैं।',
      suggestions: ['पीएम-किसान की जानकारी', 'कौन से दस्तावेज़ चाहिए?', 'क्या कोई छुपा शुल्क है?', 'सुरक्षित बचत (FD / PPF)']
    }
  },
  documents: {
    terms: ['document', 'documents', 'aadhaar', 'aadhar', 'pan', 'passbook', 'checklist', 'paper', 'दस्तावेज़', 'कागज', 'आधार', 'पासबुक'],
    en: {
      reply:
        'Commonly needed documents for welfare schemes:\n• Aadhaar Card (mobile-linked for OTP/DBT)\n• Bank Passbook (Aadhaar-seeded account)\n• Address / Ration Card & Passport photos\n• Income, Land (Khatauni), or Caste certificate depending on the scheme.\nNote: InvestMate never asks for or stores your Aadhaar/PAN numbers.',
      suggestions: ['PM-KISAN documents', 'Ayushman Bharat details', 'Avoid middlemen tips']
    },
    hi: {
      reply:
        'सरकारी योजनाओं के लिए आमतौर पर ज़रूरी दस्तावेज़:\n• आधार कार्ड (मोबाइल नंबर लिंक)\n• बैंक पासबुक (आधार से जुड़ा खाता)\n• राशन कार्ड / पते का प्रमाण व पासपोर्ट फोटो\n• योजना के अनुसार आय, ज़मीन (खतौनी) या जाति प्रमाण पत्र।\nध्यान दें: InvestMate कभी आपका आधार या पैन नंबर स्टोर नहीं करता।',
      suggestions: ['पीएम-किसान की जानकारी', 'आयुष्मान भारत दस्तावेज़', 'बिचौलियों से कैसे बचें?']
    }
  },
  finePrint: {
    terms: ['fee', 'fees', 'charge', 'charges', 'hidden', 'penalty', 'penalties', 'lock-in', 'lockin', 'middleman', 'agent', 'fraud', 'scam', 'शुल्क', 'फीस', 'जुर्माना', 'लॉक-इन', 'बिचौलिया', 'एजेंट', 'धोखा'],
    en: {
      reply:
        'Fine-Print & Safety Check:\n• Most government welfare schemes have ₹0 registration fee on official .gov.in portals or Common Service Centres (CSCs).\n• Never pay middlemen or share OTP/bank PINs over phone or SMS.\n• Always check lock-in periods (e.g., SSY matures at 21 years, APY at age 60) and exit rules inside each scheme card.',
      suggestions: ['Sukanya Samriddhi lock-in', 'Atal Pension Yojana rules', 'PM-KISAN details']
    },
    hi: {
      reply:
        'बारीक शर्तें और सुरक्षा नियम:\n• अधिकतर सरकारी योजनाओं में आधिकारिक .gov.in पोर्टल या CSC केंद्र पर पंजीकरण शुल्क ₹0 होता है।\n• किसी भी बिचौलिए को पैसे न दें और फोन/SMS पर OTP या बैंक पिन साझा न करें।\n• हर योजना कार्ड में लॉक-इन अवधि (जैसे सुकन्या समृद्धि में 21 वर्ष, APY में 60 वर्ष की आयु) और निकासी नियम ज़रूर पढ़ें।',
      suggestions: ['सुकन्या समृद्धि लॉक-इन', 'अटल पेंशन नियम', 'पीएम-किसान की जानकारी']
    }
  },
  savings: {
    terms: ['saving', 'savings', 'invest', 'investment', 'fd', 'fixed deposit', 'ppf', 'sip', 'mutual fund', 'emergency', 'interest', 'return', 'बचत', 'निवेश', 'एफडी', 'पीपीएफ', 'ब्याज'],
    en: {
      reply:
        'Savings & Investment Basics:\n• Emergency Fund / Savings Account: Very low risk, quick access for sudden needs.\n• Fixed Deposit (FD) & PPF: Low risk with fixed/government-backed rules (PPF has a 15-year tenure).\n• Mutual Funds / SIP & Stocks: Market-linked with moderate to high risk; returns are not guaranteed.\nInvestMate is strictly educational and does not process investments.',
      suggestions: ['What is an emergency fund?', 'Pension schemes', 'Show all schemes']
    },
    hi: {
      reply:
        'बचत और निवेश की बुनियादी बातें:\n• आपातकालीन फंड / बचत खाता: बहुत कम जोखिम, ज़रूरत पड़ने पर तुरंत निकासी।\n• फिक्स्ड डिपॉजिट (FD) और PPF: कम जोखिम व तय नियम (PPF की अवधि 15 वर्ष होती है)।\n• म्यूचुअल फंड / SIP और शेयर: बाज़ार पर आधारित (मध्यम से अधिक जोखिम); इनमें रिटर्न की गारंटी नहीं होती।\nInvestMate केवल शैक्षिक जानकारी देता है और कोई लेन-देन नहीं करता।',
      suggestions: ['पेंशन योजनाएं', 'क्या कोई छुपा शुल्क है?', 'सभी योजनाएं देखें']
    }
  },
  health: {
    terms: ['health', 'insurance', 'hospital', 'claim', 'treatment', 'बीमा', 'स्वास्थ्य', 'इलाज'],
    en: {
      reply:
        'Health Protection Tips:\n• Government support like Ayushman Bharat (PM-JAY) offers up to ₹5 lakh/year cashless cover for eligible families at empanelled hospitals.\n• When checking any health insurance, always compare coverage, exclusions, waiting periods, and network hospitals—not just premium price.',
      suggestions: ['Ayushman Bharat PM-JAY', 'Documents needed', 'Life & accident cover']
    },
    hi: {
      reply:
        'स्वास्थ्य सुरक्षा के ज़रूरी बिंदु:\n• आयुष्मान भारत (PM-JAY) पात्र परिवारों को सूचीबद्ध अस्पतालों में प्रति वर्ष ₹5 लाख तक का कैशलेस इलाज प्रदान करता है।\n• किसी भी स्वास्थ्य बीमा को समझते समय कवरेज, क्या शामिल नहीं है (exclusions), वेटिंग पीरियड और नेटवर्क अस्पतालों की जांच अवश्य करें।',
      suggestions: ['आयुष्मान भारत की जानकारी', 'कौन से दस्तावेज़ चाहिए?', 'सुरक्षा व जीवन बीमा']
    }
  }
};

function matchesAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

function formatSchemeReply(scheme, lang) {
  const fp = scheme.finePrint || {};
  const benefitsText = (scheme.benefits || []).slice(0, 2).join('; ');
  if (lang === 'hi') {
    return (
      `${scheme.name} (${scheme.categoryName}):\n` +
      `${scheme.shortDescription}\n` +
      `• मुख्य लाभ: ${benefitsText || 'आधिकारिक नियमों के अनुसार सहायता'}\n` +
      `• लॉक-इन / शुल्क: ${fp.lockInPeriod || 'कोई लॉक-इन नहीं'} | ${fp.hiddenCharges || '₹0 छुपा शुल्क'}\n` +
      `• आधिकारिक पोर्टल: ${scheme.officialPortalUrl || 'https://india.gov.in'}`
    );
  }
  return (
    `${scheme.name} (${scheme.categoryName}):\n` +
    `${scheme.shortDescription}\n` +
    `• Key benefits: ${benefitsText || 'Official welfare support'}\n` +
    `• Fine-print: ${fp.lockInPeriod || 'No lock-in'} | ${fp.hiddenCharges || '₹0 hidden charges'}\n` +
    `• Official portal: ${scheme.officialPortalUrl || 'https://india.gov.in'}`
  );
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

    if (!rawMessage) {
      return ApiResponse.error(res, 400, 'Please enter a question to continue.');
    }

    const q = rawMessage.toLowerCase();
    const { schemes } = await SchemeService.getSchemes({ limit: 50, status: 'all' });

    // 1. Direct scheme lookup by alias or name/category
    const aliasHit = SCHEME_KEYWORDS.find((entry) => matchesAny(q, entry.terms));
    const matchedSchemes = schemes.filter((s) => {
      const haystack = `${s.name} ${s.slug} ${s.categoryName} ${s.shortDescription}`.toLowerCase();
      if (aliasHit && haystack.includes(aliasHit.match)) return true;
      const words = q.split(/\s+/).filter((w) => w.length >= 3);
      return words.some((w) => s.name.toLowerCase().includes(w) || s.categoryName.toLowerCase() === w);
    });

    if (matchedSchemes.length > 0) {
      const top = matchedSchemes.slice(0, 2);
      const reply = top.map((s) => formatSchemeReply(s, lang)).join('\n\n');
      const suggestions =
        lang === 'hi'
          ? ['कौन से दस्तावेज़ चाहिए?', 'क्या कोई छुपा शुल्क है?', 'सुरक्षित बचत (FD / PPF)']
          : ['Documents needed', 'Any hidden fees?', 'Safe savings (FD / PPF)'];

      return ApiResponse.success(res, 200, 'Chat response generated', {
        reply,
        matchedSchemes: top.map((s) => ({
          _id: s._id,
          name: s.name,
          categoryName: s.categoryName,
          shortDescription: s.shortDescription,
          benefits: s.benefits,
          finePrint: s.finePrint,
          officialPortalUrl: s.officialPortalUrl
        })),
        suggestions
      });
    }

    // 2. Knowledge topic matching
    const topicOrder = ['finePrint', 'documents', 'health', 'savings', 'greeting'];
    for (const key of topicOrder) {
      const topic = KNOWLEDGE_TOPICS[key];
      if (matchesAny(q, topic.terms)) {
        return ApiResponse.success(res, 200, 'Chat response generated', {
          reply: topic[lang].reply,
          matchedSchemes: [],
          suggestions: topic[lang].suggestions
        });
      }
    }

    // 3. Fallback overview
    const fallbackReply =
      lang === 'hi'
        ? `मुझे "${rawMessage}" के बारे में ठीक जानकारी नहीं मिली, लेकिन आप इन विषयों पर पूछ सकते हैं:\n• किसान योजना (PM-KISAN)\n• स्वास्थ्य सुरक्षा (आयुष्मान भारत)\n• पेंशन योजनाएं (अटल पेंशन / श्रम योगी / वृद्धावस्था पेंशन)\n• सुकन्या समृद्धि (SSY) या आवश्यक दस्तावेज़।`
        : `I could not find an exact match for "${rawMessage}", but I can help you explore:\n• Farmer support (PM-KISAN)\n• Health cover (Ayushman Bharat PM-JAY)\n• Pension plans (Atal Pension / PM-SYM / IGNOAPS)\n• Education & insurance (Sukanya Samriddhi / PMSBY / PMJJBY) or document checklists.`;

    const fallbackSuggestions =
      lang === 'hi'
        ? ['पीएम-किसान की जानकारी', 'आयुष्मान भारत', 'अटल पेंशन योजना', 'कौन से दस्तावेज़ चाहिए?']
        : ['PM-KISAN details', 'Ayushman Bharat', 'Atal Pension Yojana', 'Documents needed'];

    return ApiResponse.success(res, 200, 'Chat response generated', {
      reply: fallbackReply,
      matchedSchemes: [],
      suggestions: fallbackSuggestions
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { handleChat };
