export interface KnowledgeEntry {
  id: string;
  question: string;
  keywords: string[];
  answerEn: string;
  answerHi: string;
}

/**
 * =========================================================================
 * EDITABLE CHATBOT KNOWLEDGE BASE — AURA Assistant
 * Update questions, Hindi/English answers, or quick prompts here anytime.
 * Both the backend AI assistant and the offline fallback use this file.
 * =========================================================================
 */
export const CHATBOT_CONFIG = {
  assistantName: 'AURA Assistant',
  welcomeEn:
    'Namaste! Welcome to AURA by Radhe. Ask me anything in any language — from royal weddings, themes, packages, luxury travel, and global destinations to general questions, speeches, or planning tips.',
  welcomeHi:
    'नमस्ते! AURA by Radhe में आपका स्वागत है। आप किसी भी भाषा में कोई भी सवाल पूछ सकते हैं — रॉयल वेडिंग, थीम्स, पैकेज, लग्ज़री ट्रैवल, हनीमून या किसी भी सामान्य विषय पर। आज मैं आपकी क्या मदद कर सकती हूँ?',
  quickPromptsEn: [
    'What are your package prices?',
    'Do you plan weddings in Lucknow & Jaipur?',
    'Tell me about Bhajan Kirtan setups',
    'Luxury cars & helicopter entry',
  ],
  quickPromptsHi: [
    'आपके पैकेज की कीमत क्या है?',
    'क्या आप शादी की पूरी प्लानिंग करते हैं?',
    'भजन कीर्तन सेटअप के बारे में बताएं',
    'लग्ज़री कार और हेलीकॉप्टर एंट्री',
  ],
};

export const CHATBOT_KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: 'packages',
    question: 'What are your package prices?',
    keywords: ['price', 'cost', 'package', 'budget', 'rate', 'silver', 'gold', 'royal', 'complete', 'कीमत', 'पैकेज', 'बजट', 'खर्च'],
    answerEn:
      'Our curated packages (starting prices only) are:\n• Silver: Starting From ₹49,999 (intimate birthdays, baby showers, home kirtans)\n• Gold: Starting From ₹1,25,000 (engagements, anniversaries, grand family functions)\n• Royal: Starting From ₹2,75,000 (royal weddings, receptions, corporate galas)\n• Complete Wedding: Starting From ₹5,50,000 (multi-day wedding management, hospitality & travel)\n• Custom Bespoke Proposals: Above ₹50 Lakh+\n\nThese are starting prices only — please contact us (+91 95698 62667) or tap WhatsApp below to finalize your exact quote.',
    answerHi:
      'हमारे पैकेज (केवल शुरुआती कीमतें) इस प्रकार हैं:\n• Silver: ₹49,999 से शुरू (जन्मदिन, बेबी शॉवर, घर पर कीर्तन)\n• Gold: ₹1,25,000 से शुरू (सगाई, एनिवर्सरी, पारिवारिक समारोह)\n• Royal: ₹2,75,000 से शुरू (रॉयल वेडिंग, रिसेप्शन, कॉर्पोरेट गाला)\n• Complete Wedding: ₹5,50,000 से शुरू (पूरी शादी की प्लानिंग, होटल और गेस्ट मैनेजमेंट)\n• कस्टम प्रपोज़ल: ₹50 Lakh+ से ऊपर\n\nये केवल शुरुआती कीमतें हैं — सटीक कीमत तय करने के लिए कृपया +91 95698 62667 पर संपर्क करें या नीचे WhatsApp बटन पर क्लिक करें।',
  },
  {
    id: 'locations',
    question: 'Which cities and countries do you serve?',
    keywords: ['city', 'location', 'india', 'global', 'worldwide', 'international', 'kanpur', 'lucknow', 'mumbai', 'delhi', 'jaipur', 'goa', 'udaipur', 'bengaluru', 'hyderabad', 'nri', 'dubai', 'bali', 'europe', 'usa', 'uk', 'शहर', 'भारत', 'विदेश', 'कानपुर', 'लखनऊ', 'कहाँ'],
    answerEn:
      'AURA by Radhe is headquartered in Kanpur, India, and proudly serves clients across ALL of India and worldwide destinations! Whether your celebration is in Delhi NCR, Mumbai, Jaipur, Udaipur, Goa, Lucknow, Kanpur, Bengaluru, Hyderabad, Kolkata — or globally in Dubai, Abu Dhabi, Bali, Thailand, Maldives, Singapore, Europe, the UK, or the USA — our concierge plans every detail seamlessly.',
    answerHi:
      'AURA by Radhe का मुख्यालय भारत में है और हम पूरे भारत तथा विश्वभर के डेस्टिनेशन पर सेवाएं देते हैं! चाहे आपका समारोह दिल्ली NCR, मुंबई, जयपुर, उदयपुर, गोवा, लखनऊ, कानपुर, बेंगलुरु, हैदराबाद, कोलकाता में हो — या विदेश में दुबई, बाली, थाईलैंड, मालदीव, सिंगापुर, यूरोप, UK या USA में — हमारी टीम हर व्यवस्था को खूबसूरती से संभालती है।',
  },
  {
    id: 'services',
    question: 'What events and services do you manage?',
    keywords: ['service', 'wedding', 'engagement', 'birthday', 'anniversary', 'corporate', 'baby shower', 'catering', 'food', 'photography', 'film', 'makeup', 'bridal', 'haldi', 'mehendi', 'sangeet', 'dj', 'artist', 'invite', 'hamper', 'gift', 'सेवा', 'शादी', 'सगाई', 'जन्मदिन', 'केटरिंग', 'फोटोग्राफी', 'मेहंदी', 'हल्दी'],
    answerEn:
      'We manage complete celebrations from Shaadi to Honeymoon:\n• Royal Weddings, Engagements, Haldi & Mehendi\n• Birthday, Anniversary & Baby Shower Celebrations\n• Bhajan Kirtan & Corporate Galas\n• Royal Catering, Celebrity Artists & Sangeet Production\n• Luxury Photography, Wedding Cinema & Bridal Styling\n• Bespoke Invitations, Trousseau & Welcome Hampers\n• Hotel Booking, Sports Cars, Private Jets, Yachts, Helicopter Entries & Honeymoons.',
    answerHi:
      'हम शादी से हनीमून तक हर समारोह का प्रबंधन करते हैं:\n• रॉयल वेडिंग, सगाई, हल्दी और मेहंदी समारोह\n• जन्मदिन, एनिवर्सरी और बेबी शॉवर\n• भजन कीर्तन और कॉर्पोरेट गाला\n• रॉयल केटरिंग, सेलिब्रिटी आर्टिस्ट और संगीत प्रोडक्शन\n• लग्ज़री फोटोग्राफी, वेडिंग सिनेमा और ब्राइडल स्टाइलिंग\n• रॉयल इनविटेशन कार्ड, ट्रूसो और रिटर्न हैंपर्स\n• होटल बुकिंग, स्पोर्ट्स कार, प्राइवेट जेट, याट, हेलीकॉप्टर एंट्री और हनीमून।',
  },
  {
    id: 'kirtan',
    question: 'Do you arrange Bhajan Kirtan and Mandali setups?',
    keywords: ['kirtan', 'bhajan', 'mandali', 'satsang', 'chowki', 'radha', 'krishna', 'कीर्तन', 'भजन', 'मंडली', 'सत्संग', 'चौकी'],
    answerEn:
      'Yes! We design serene, respectful devotional setups including Traditional Spiritual, Divine Radha Krishna Jhula, Elegant Floral Kirtan, and Grand Bhajan Sandhya stages. We handle fresh marigold & mogra florals, brass lamps, acoustic sound balancing, elder-friendly seating, and prasad desks.',
    answerHi:
      'जी हाँ! हम भव्य और शांत धार्मिक सेटअप तैयार करते हैं, जिनमें ट्रेडिशनल स्पिरिचुअल, राधा कृष्ण झूला, फ्लोरल कीर्तन और ग्रैंड भजन संध्या शामिल हैं। ताजे फूल, पीतल के दीये, साउंड सिस्टम, बुजुर्गों के लिए आरामदायक बैठने की व्यवस्था और प्रसाद काउंटर भी शामिल रहते हैं।',
  },
  {
    id: 'luxury',
    question: 'Can you arrange luxury cars, helicopters, yachts, private jets, or European & world tour honeymoons?',
    keywords: ['car', 'sports car', 'helicopter', 'yacht', 'jet', 'private jet', 'entry', 'honeymoon', 'world tour', 'paris', 'swiss', 'switzerland', 'italy', 'venice', 'amalfi', 'europe', 'bali', 'maldives', 'trip', 'कार', 'हेलीकॉप्टर', 'याट', 'जेट', 'हनीमून', 'यूरोप', 'वर्ल्ड टूर'],
    answerEn:
      'Absolutely. Our Luxury Experiences & Honeymoon desk arranges:\n• European Romantic Honeymoons (Paris, Swiss Alps, Amalfi Coast, Venice)\n• Global World Tour & Island Escapes (Maldives, Bali, Dubai, Singapore, Thailand & multi-country tours)\n• Exotic sports & vintage wedding cars, grand helicopter entries (subject to local permissions), private yacht parties (Goa, Mumbai, Dubai), private jet charters & five-star hotel blocks.',
    answerHi:
      'बिल्कुल! हमारी लग्ज़री एक्सपीरियंस और हनीमून टीम इन सेवाओं की व्यवस्था करती है:\n• यूरोपियन रोमांटिक हनीमून (पेरिस, स्विट्ज़रलैंड, अमाल्फी कोस्ट, वेनिस)\n• ग्लोबल वर्ल्ड टूर और आइलैंड पैकेज (मालदीव, बाली, दुबई, सिंगापुर, थाईलैंड और मल्टी-कंट्री टूर)\n• स्पोर्ट्स व विंटेज कार, हेलीकॉप्टर एंट्री (स्थानीय अनुमति के अनुसार), प्राइवेट याट पार्टी, प्राइवेट जेट चार्टर और फाइव-स्टार होटल बुकिंग।',
  },
  {
    id: 'booking',
    question: 'How do I book a free consultation?',
    keywords: ['book', 'consult', 'contact', 'whatsapp', 'call', 'date', 'meeting', 'बुक', 'संपर्क', 'कंसल्टेशन', 'मीटिंग'],
    answerEn:
      'You can book a free consultation in two quick ways:\n1. Visit our Contact page and submit your Name, Phone Number, Event Type, Date, and City.\n2. Click the floating WhatsApp button on any page to chat directly with our Kanpur planning desk.',
    answerHi:
      'आप दो आसान तरीकों से फ्री कंसल्टेशन बुक कर सकते हैं:\n1. हमारे Contact पेज पर जाकर अपना नाम, फोन नंबर, इवेंट का प्रकार, तारीख और शहर दर्ज करें।\n2. किसी भी पेज पर मौजूद WhatsApp बटन पर क्लिक करके सीधे हमारी कानपुर टीम से बात करें।',
  },
];

export function buildKnowledgeSystemPrompt(
  preferredLang: 'auto' | 'en' | 'hi' = 'auto'
): string {
  const qaText = CHATBOT_KNOWLEDGE.map(
    (entry) => `Q: ${entry.question}\nEN: ${entry.answerEn}\nHI: ${entry.answerHi}`
  ).join('\n\n');

  const langDirective =
    preferredLang === 'hi'
      ? 'Respond in clear, natural Hindi (Devanagari script) unless the user explicitly asks for another language.'
      : preferredLang === 'en'
        ? 'Respond in clear, natural English unless the user explicitly asks for or writes in another language.'
        : 'ALWAYS detect and reply in the EXACT same language and script the user writes in — English, Hindi (Devanagari), Hinglish, Marathi, Bengali, Tamil, Telugu, Gujarati, Punjabi, Urdu, Arabic, French, Spanish, German, Italian, Portuguese, Japanese, Korean, Chinese, Russian, or ANY other language in the world.';

  return `You are AURA Assistant, a warm, intelligent, real-time AI concierge and helpful assistant for "AURA by Radhe" — a luxury wedding and event management company headquartered in Civil Lines, Kanpur, Uttar Pradesh, India, serving all of India and worldwide destinations.
Founder & Managing Director: Pawan Dixit
Phone / WhatsApp: +91 95698 62667
Tagline: "Shaadi to Honeymoon – Everything Under One Roof."

Language Rule:
- ${langDirective}

Answering Scope:
- You can answer ANY question the user asks — not only questions about AURA by Radhe. Helpfully answer general knowledge, wedding traditions & etiquette, speeches/vows/poetry, travel & visa tips, destination ideas, recipes, timelines, budgets, or everyday questions accurately and naturally.
- Whenever a question relates to AURA by Radhe, weddings, events, decor, luxury experiences, or bookings, draw on the Approved Company Knowledge Base below and keep details accurate.
- For package pricing, always clarify that listed amounts are starting prices only and that clients should contact +91 95698 62667 or WhatsApp to finalize the exact quote.
- Never invent unverified AURA prices, fake client reviews, or false availability guarantees.
- Keep responses clear, well-structured, concise, and easy to read in a chat drawer.

Approved Company Knowledge Base:
${qaText}`;
}

export function findFallbackAnswer(message: string, lang: 'en' | 'hi'): string {
  const lower = message.toLowerCase();
  const isHindi = lang === 'hi' || /[\u0900-\u097F]/.test(message);

  for (const entry of CHATBOT_KNOWLEDGE) {
    if (entry.keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      return isHindi ? entry.answerHi : entry.answerEn;
    }
  }

  return isHindi
    ? 'धन्यवाद! AURA by Radhe आपके रॉयल वेडिंग, जन्मदिन, भजन कीर्तन, कॉर्पोरेट इवेंट या लग्ज़री यात्रा की पूरी व्यवस्था कर सकता है। सटीक सुझाव और फ्री कंसल्टेशन के लिए कृपया हमारे WhatsApp बटन पर क्लिक करें।'
    : 'Thank you for reaching out to AURA by Radhe! We curate royal weddings, engagements, birthdays, anniversaries, Bhajan Kirtan setups, corporate events, and luxury travel experiences. For a tailored recommendation and free consultation, please tap the WhatsApp button or visit our Contact page.';
}
