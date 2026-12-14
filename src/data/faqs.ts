export type FaqCategory =
  | 'all'
  | 'weddings'
  | 'destinations'
  | 'luxury'
  | 'pricing';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'weddings', label: 'Weddings & Design' },
  { id: 'destinations', label: 'Global & NRI Desk' },
  { id: 'luxury', label: 'Luxury Concierge' },
  { id: 'pricing', label: 'Pricing & Booking' },
];

export const FAQ_ITEMS: FaqItem[] = [
  // Weddings & Design
  {
    id: 'faq-timeline',
    category: 'weddings',
    categoryLabel: 'Weddings & Design',
    question: 'How far in advance should we book AURA by Radhe for a luxury wedding?',
    answer:
      'For multi-day palace or destination weddings, we recommend booking 6 to 12 months in advance to secure premier venues, curated rooms, and top artists. For intimate weddings, engagements, milestone birthdays, or Bhajan Kirtan gatherings, we can comfortably plan and execute within 3 to 8 weeks.',
  },
  {
    id: 'faq-custom-themes',
    category: 'weddings',
    categoryLabel: 'Weddings & Design',
    question: 'Can we customise one of your 26 signature themes or request a brand-new concept?',
    answer:
      'Yes. Our 26 signature themes serve as refined visual starting points. Every mandap, colour palette, floral installation, chandelier layout, and seating style is tailored to your venue architecture, family traditions, and personal taste.',
  },
  {
    id: 'faq-multi-day',
    category: 'weddings',
    categoryLabel: 'Weddings & Design',
    question: 'Do you manage every ceremony from Haldi and Mehendi to the Reception?',
    answer:
      'Absolutely. We orchestrate the entire celebration end-to-end—including Roka, Haldi, Mehendi, Sangeet, Baraat, Pheras, Reception, and intimate family rituals like Bhajan Kirtan and Mata Ki Chowki—under a single dedicated planning lead.',
  },
  {
    id: 'faq-vendors',
    category: 'weddings',
    categoryLabel: 'Weddings & Design',
    question: 'Do you handle catering, photography, bridal styling, and celebrity entertainment?',
    answer:
      'Yes. Alongside decor and event production, we coordinate five-star culinary concepts, fine-art wedding photographers and cinema crews, celebrity singers, Sufi bands, DJs, bridal makeup artists, couture draping specialists, and bespoke invitations and return hampers.',
  },

  // Global & NRI Desk
  {
    id: 'faq-locations',
    category: 'destinations',
    categoryLabel: 'Global & NRI Desk',
    question: 'Which cities and countries does AURA by Radhe serve?',
    answer:
      'Headquartered in Kanpur, Uttar Pradesh, we operate across all of India—including Lucknow, Delhi NCR, Mumbai, Jaipur, Udaipur, Goa, Bengaluru, Hyderabad, and Kolkata—as well as premier international destinations including Dubai, Abu Dhabi, Maldives, Bali, Thailand, Singapore, Europe, the UK, and the USA.',
  },
  {
    id: 'faq-nri-planning',
    category: 'destinations',
    categoryLabel: 'Global & NRI Desk',
    question: 'We live in Dubai, the UK, or the USA. Can we plan our entire Indian wedding remotely?',
    answer:
      'Yes. Our dedicated NRI Desk works across international time zones via scheduled video consultations and direct WhatsApp updates. We provide venue walkthrough videos, moodboards, transparent vendor comparisons, digital approvals, and full on-site hospitality management so your family can simply arrive and celebrate.',
  },
  {
    id: 'faq-guest-hospitality',
    category: 'destinations',
    categoryLabel: 'Global & NRI Desk',
    question: 'Do you manage hotel room blocks, airport transfers, and guest hospitality?',
    answer:
      'Yes. We negotiate group room blocks at five-star hotels, heritage palaces, and resorts, design personalised room welcome hampers, manage airport VIP pickups, run dedicated guest helpdesks, and coordinate smooth check-ins and ceremony shuttles for all Indian and international guests.',
  },

  // Luxury Concierge
  {
    id: 'faq-helicopter',
    category: 'luxury',
    categoryLabel: 'Luxury Concierge',
    question: 'How do helicopter entries and aviation permissions work?',
    answer:
      'Our concierge team coordinates directly with licensed aviation operators, manages required local district and helipad permissions, handles safety briefings, and aligns the landing schedule with your baraat or bridal entry. All helicopter arrangements remain subject to weather and local regulatory approvals.',
  },
  {
    id: 'faq-fleet-jets-yachts',
    category: 'luxury',
    categoryLabel: 'Luxury Concierge',
    question: 'Can you arrange vintage cars, sports cars, private jets, and yacht parties?',
    answer:
      'Yes. We arrange chauffeured vintage ceremonial cars, luxury sedans, and exotic sports cars for grand arrivals, discreet private jet charters for families and VIP guests, and private sunset yacht celebrations in Goa, Mumbai, and Dubai—complete with floral styling, dining, and live music.',
  },
  {
    id: 'faq-honeymoon',
    category: 'luxury',
    categoryLabel: 'Luxury Concierge',
    question: 'What does your "Shaadi to Honeymoon" travel service include?',
    answer:
      'After the wedding, our travel desk designs bespoke honeymoon and international holiday itineraries to destinations such as the Maldives, Bali, Switzerland, Europe, and Dubai—covering flights, boutique villas, private transfers, romantic dinners, and curated excursions.',
  },

  // Pricing & Booking
  {
    id: 'faq-packages',
    category: 'pricing',
    categoryLabel: 'Pricing & Booking',
    question: 'What are your starting package tiers and what do they cover?',
    answer:
      'Our transparent starting tiers are Silver (from ₹49,999 for intimate birthdays, home kirtans, and baby showers), Gold (from ₹1,25,000 for engagements and grand family events), Royal (from ₹2,75,000 for royal weddings, sangeets, and corporate galas), and Complete Wedding (from ₹5,50,000 for multi-day weddings and NRI destination celebrations). Final quotes depend on venue size, guest count, floral volume, and travel logistics.',
  },
  {
    id: 'faq-custom-quote',
    category: 'pricing',
    categoryLabel: 'Pricing & Booking',
    question: 'How do we receive a personalised proposal and booking confirmation?',
    answer:
      'Simply book a complimentary consultation through our Contact page or message us directly on WhatsApp with your event type, preferred date, city or destination, and approximate guest count. We then prepare a tailored concept deck and itemised estimate with clear milestone terms before you confirm your dates.',
  },
];
