// Legal Information Assistant — Local NLP & Statutory Retrieval Engine
// Zero External API Keys — Pure Client-Side BM25 + Synonym Expansion + Intent Classification

import { KNOWLEDGE_ENTRIES } from './legalKnowledgeBase.js';

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'am', 'was', 'were', 'be', 'been', 'being',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'into',
  'and', 'or', 'but', 'if', 'then', 'so', 'what', 'which', 'who', 'whom', 'how',
  'when', 'where', 'why', 'can', 'could', 'would', 'should', 'will', 'do', 'does',
  'did', 'have', 'has', 'had', 'my', 'me', 'i', 'you', 'your', 'we', 'our', 'they',
  'their', 'it', 'its', 'this', 'that', 'these', 'those', 'please', 'tell', 'explain',
  'help', 'legal', 'law', 'rights', 'indian', 'india', 'section', 'article', 'under',
  'kya', 'hai', 'hain', 'ka', 'ki', 'ke', 'ko', 'se', 'me', 'mein', 'aur', 'par',
  'agar', 'toh', 'mere', 'meri', 'mera', 'kaise', 'kar', 'karein', 'hota', 'hoti'
]);

// Cross-code & Hinglish/citizen synonym normalization map
const SYNONYM_MAP = {
  '420': ['318', 'cheating', 'fraud'],
  '154': ['173', 'fir', 'zero fir'],
  '499': ['356', 'defamation'],
  '500': ['356', 'defamation'],
  '506': ['351', 'intimidation', 'threat'],
  '379': ['303', 'theft', 'stolen'],
  '354d': ['78', 'stalking'],
  'ipc': ['bns'],
  'crpc': ['bnss'],
  'cheated': ['cheating', 'fraud', 'scam'],
  'scammed': ['scam', 'fraud', 'upi'],
  'hacked': ['hack', 'cyber', '66c', '43'],
  'stolen': ['theft', 'snatching', '303', '304'],
  'snatched': ['snatching', '304'],
  'evicted': ['eviction', 'landlord', 'vacate'],
  'evict': ['eviction', 'landlord', 'vacate'],
  'refund': ['consumer', 'ecommerce', 'cpa', 'deposit'],
  'damaged': ['defective', 'consumer', 'warranty'],
  'arrested': ['arrest', 'detention', '22'],
  'detained': ['detention', 'arrest', '22'],
  'threats': ['threat', 'intimidation', '351'],
  'threatened': ['threat', 'intimidation', '351'],
  'threatening': ['threat', 'intimidation', '351'],
  'photos': ['private photos', '66e', '67'],
  'images': ['private photos', '66e', '67'],
  'rented': ['rent', 'landlord', 'tenant'],
  'owner': ['landlord', 'tenant'],
  'house': ['tenant', 'landlord', 'property'],
  'apartment': ['flat', 'rera', 'builder'],
  'delayed': ['delay', 'rera', 'builder']
};

function normalizeText(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text) {
  const norm = normalizeText(text);
  if (!norm) return [];
  const rawTokens = norm.split(' ');
  const expanded = [];

  for (const tok of rawTokens) {
    if (!tok || STOPWORDS.has(tok)) continue;
    expanded.push(tok);
    if (SYNONYM_MAP[tok]) {
      expanded.push(...SYNONYM_MAP[tok]);
    }
  }
  return Array.from(new Set(expanded));
}

// Compute Inverse Document Frequency (IDF) across KNOWLEDGE_ENTRIES
const docFrequency = new Map();
const totalDocs = KNOWLEDGE_ENTRIES.length;

for (const entry of KNOWLEDGE_ENTRIES) {
  const uniqueDocTerms = new Set([
    ...entry.keywords.flatMap((k) => normalizeText(k).split(' ')),
    ...normalizeText(entry.topicTitle).split(' ')
  ]);
  for (const term of uniqueDocTerms) {
    if (!term || STOPWORDS.has(term)) continue;
    docFrequency.set(term, (docFrequency.get(term) || 0) + 1);
  }
}

function getIdf(term) {
  const df = docFrequency.get(term) || 0;
  return Math.log((totalDocs - df + 0.5) / (df + 0.5) + 1);
}

/**
 * Analyze user query and return the best matching statutory entry
 * along with confidence percentage and matched terms.
 */
export function analyzeLegalQuery(query, lang = 'en', preferredDomainId = null) {
  const normalizedQuery = normalizeText(query);
  const queryTokens = tokenize(query);

  if (!normalizedQuery) {
    return buildFallbackResponse(lang);
  }

  let bestEntry = null;
  let bestScore = 0;
  let bestMatchedTerms = [];

  for (const entry of KNOWLEDGE_ENTRIES) {
    let score = 0;
    const matchedTerms = [];

    // 1. Exact phrase boost (highest precision)
    for (const phrase of entry.phrases || []) {
      if (normalizedQuery.includes(normalizeText(phrase))) {
        score += 5.5;
        matchedTerms.push(phrase);
      }
    }

    // 2. Keyword & token BM25-like IDF weighted scoring
    const entryKeywordText = entry.keywords.map(normalizeText).join(' ');
    const entryTitleText = normalizeText(entry.topicTitle);

    for (const qTok of queryTokens) {
      let termWeight = 0;
      if (entry.keywords.some((kw) => normalizeText(kw) === qTok)) {
        termWeight = 2.4 * getIdf(qTok);
      } else if (entryKeywordText.includes(qTok) && qTok.length >= 3) {
        termWeight = 1.5 * getIdf(qTok);
      } else if (entryTitleText.includes(qTok) && qTok.length >= 3) {
        termWeight = 1.2 * getIdf(qTok);
      }

      if (termWeight > 0) {
        score += termWeight;
        matchedTerms.push(qTok);
      }
    }

    // 3. Slight domain context boost if user clicked a domain shortly before
    if (preferredDomainId && entry.domainId === preferredDomainId && score > 0) {
      score += 0.8;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
      bestMatchedTerms = Array.from(new Set(matchedTerms));
    }
  }

  // Threshold check: if score is too low, return guided fallback
  if (!bestEntry || bestScore < 2.2) {
    return buildFallbackResponse(lang, query);
  }

  // Convert raw score into realistic 74%–98% confidence display
  const confidence = Math.min(98, Math.max(74, Math.round(68 + bestScore * 2.1)));
  const localized = bestEntry.content[lang] || bestEntry.content.en;

  return {
    matched: true,
    domainName: bestEntry.domainName,
    topicTitle: bestEntry.topicTitle,
    confidence,
    matchedTerms: bestMatchedTerms.slice(0, 5),
    citations: bestEntry.citations,
    ipcMapping: bestEntry.ipcMapping || null,
    summary: localized.summary,
    steps: localized.steps,
    followups: localized.followups
  };
}

function buildFallbackResponse(lang, query = '') {
  const templates = {
    en: {
      domainName: 'General Indian Legal Guidance',
      topicTitle: 'Clarify Your Legal Issue or Choose a Statutory Domain',
      summary:
        `I could not pinpoint an exact statutory section for "${query.slice(0, 70)}". Legal Information Assistant specializes in 5 core Indian legal pillars: Constitutional Rights (Art 14–32 & RTI), Criminal Procedure (BNS/BNSS 2023 & Zero FIR), Consumer Protection (CPA 2019), Cyber Law (IT Act 2000), and Tenant/Property Rights.`,
      steps: [
        'Try rephrasing with key facts — for example: "police refused FIR", "landlord deposit", "UPI fraud", "defective product", or "arrest rights".',
        'Use the 5 Indian Legal Domain buttons in the left sidebar to auto-run verified statutory templates.',
        'For urgent emergencies: Police/ERSS (112), Cyber Fraud Golden Hour (1930), Consumer Helpline (1915), or Free Legal Aid NALSA (15100).'
      ],
      followups: [
        'Police refused to file my FIR citing jurisdiction. What can I do?',
        'My landlord is refusing to return my rental security deposit'
      ]
    },
    hinglish: {
      domainName: 'General Indian Legal Guidance',
      topicTitle: 'Apna Kanooni Sawal Thoda Aur Clear Karein',
      summary:
        `Aapke sawal "${query.slice(0, 65)}" ke liye mujhe exact section match nahi mila. Legal Information Assistant 5 main Indian kanoon domains cover karta hai: Constitutional Rights, BNS/BNSS Criminal Law, Consumer Act 2019, IT Act Cyber Law, aur Tenant/Property Rights.`,
      steps: [
        'Apne sawal mein key words add karein — jaise "Zero FIR", "security deposit", "UPI scam", "defective product", ya "arrest rights".',
        'Left sidebar ke 5 Legal Domains par click karke ready queries run karein.',
        'Urgent madad ke liye: Police (112), Cyber Crime (1930), Consumer Helpline (1915), ya NALSA Free Legal Aid (15100).'
      ],
      followups: [
        'Police ne FIR likhne se mana kar diya, Zero FIR kaise karein?',
        'UPI phishing scam me paise kat gaye, 1930 par report kaise karein?'
      ]
    },
    kn: {
      domainName: 'ಸಾಮಾನ್ಯ ಭಾರತೀಯ ಕಾನೂನು ಮಾರ್ಗದರ್ಶನ',
      topicTitle: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕಾನೂನು ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟಪಡಿಸಿ',
      summary:
        `"${query.slice(0, 65)}" ಪ್ರಶ್ನೆಗೆ ನಿಖರವಾದ ಕಾನೂನು ವಿಭಾಗ ಕಂಡುಬಂದಿಲ್ಲ. Legal Information Assistant ಸಂವಿಧಾನದ ಹಕ್ಕುಗಳು, BNS/BNSS ಕ್ರಿಮಿನಲ್ ಕಾನೂನು, ಗ್ರಾಹಕ ಕಾಯ್ದೆ 2019, IT ಸೈಬರ್ ಕಾಯ್ದೆ ಮತ್ತು ಬಾಡಿಗೆ/ಆಸ್ತಿ ಹಕ್ಕುಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.`,
      steps: [
        'ಮುಖ್ಯ ಪದಗಳೊಂದಿಗೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ — ಉದಾ: "Zero FIR", "security deposit", "UPI scam", "defective product", ಅಥವಾ "arrest rights".',
        'ಎಡಭಾಗದ ಸೈಡ್‌ಬಾರ್‌ನಲ್ಲಿರುವ 5 ಕಾನೂನು ವಿಭಾಗಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.',
        'ತುರ್ತು ಸಹಾಯವಾಣಿಗಳು: ಪೊಲೀಸ್ (112), ಸೈಬರ್ ಕ್ರೈಮ್ (1930), ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ (1915), NALSA ಉಚಿತ ಕಾನೂನು ನೆರವು (15100).'
      ],
      followups: [
        'ಪೊಲೀಸರು FIR ದಾಖಲಿಸಲು ನಿರಾಕರಿಸಿದ್ದಾರೆ. Zero FIR ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
        'ಮನೆ ಮಾಲೀಕರು ಭದ್ರತಾ ಠೇವಣಿ ವಾಪಸ್ ನೀಡುತ್ತಿಲ್ಲ, ಕಾನೂನು ಪರಿಹಾರವೇನು?'
      ]
    }
  };

  const t = templates[lang] || templates.en;
  return {
    matched: false,
    domainName: t.domainName,
    topicTitle: t.topicTitle,
    confidence: 65,
    matchedTerms: [],
    citations: [
      { label: 'Article 39A (NALSA Free Legal Aid: 15100)', style: 'green' },
      { label: 'National Cyber Helpline: 1930', style: 'gold' },
      { label: 'National Consumer Helpline: 1915', style: 'green' }
    ],
    ipcMapping: null,
    summary: t.summary,
    steps: t.steps,
    followups: t.followups
  };
}
