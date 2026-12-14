export type TestimonialCategory = 'all' | 'nri' | 'royal' | 'destination';

export interface TestimonialItem {
  id: string;
  category: Exclude<TestimonialCategory, 'all'>;
  categoryLabel: string;
  coupleOrFamily: string;
  origin: string;
  venue: string;
  eventType: string;
  year: string;
  quote: string;
  highlight: string;
  imageUrl: string;
}

export const TESTIMONIAL_FILTERS: {
  id: TestimonialCategory;
  label: string;
}[] = [
  { id: 'all', label: 'All Stories' },
  { id: 'nri', label: 'NRI Couples' },
  { id: 'royal', label: 'Royal Families' },
  { id: 'destination', label: 'Destination Weddings' },
];

/**
 * Editable Client Testimonials Dataset.
 * Replace or add verified client reviews anytime below.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ananya-rohan-udaipur',
    category: 'nri',
    categoryLabel: 'NRI Couple · London, UK',
    coupleOrFamily: 'Ananya & Rohan Mehra',
    origin: 'London, United Kingdom',
    venue: 'Heritage Palace Courtyard, Udaipur',
    eventType: '3-Day Royal Destination Wedding',
    year: '2025',
    quote:
      'Planning a three-day Indian wedding from London felt overwhelming until we spoke with AURA by Radhe. Every video walkthrough, floral palette, and guest airport transfer was handled with remarkable calm. When we finally stepped into our twilight mandap in Udaipur, it looked even more breathtaking than we had imagined.',
    highlight: 'Remote UK-to-Udaipur planning with 220 international guests',
    imageUrl: '/images/royal_mandap_floral_canopy_1797146953115.jpg',
  },
  {
    id: 'singhania-jaipur',
    category: 'royal',
    categoryLabel: 'Royal Family · Kanpur & Jaipur',
    coupleOrFamily: 'The Singhania Family',
    origin: 'Kanpur, Uttar Pradesh',
    venue: 'Heritage Courtyard & Banquet, Jaipur',
    eventType: 'Royal Wedding, Baraat & Reception',
    year: '2025',
    quote:
      'Our family wanted true Rajwada grace without loud excess. From the vintage ceremonial car arrival and Mughal scalloped reception stage to the warmth shown to our elders during every ritual, AURA by Radhe honoured our traditions with genuine five-star hospitality.',
    highlight: 'Vintage baraat fleet, heritage decor & dedicated elder hospitality',
    imageUrl: '/images/vintage_royal_baraat_car_1797146953406.jpg',
  },
  {
    id: 'meera-kabir-dubai',
    category: 'destination',
    categoryLabel: 'NRI Couple · Dubai, UAE',
    coupleOrFamily: 'Meera & Kabir Kapoor',
    origin: 'Dubai, United Arab Emirates',
    venue: 'Private Beachfront Resort, Goa',
    eventType: 'Beach Wedding, Yacht Cocktail & Honeymoon',
    year: '2025',
    quote:
      'They truly live up to Shaadi to Honeymoon under one roof. AURA by Radhe organised our sunset yacht cocktail evening, beachside pheras, five-star room blocks for guests flying in from Dubai and Mumbai, and even curated our private villa escape in the Maldives immediately afterwards.',
    highlight: 'Sunset yacht welcome, coastal pheras & Maldives honeymoon villa',
    imageUrl: '/images/destination_beach_wedding_1797146549571.jpg',
  },
  {
    id: 'priya-arjun-usa',
    category: 'nri',
    categoryLabel: 'NRI Couple · New York, USA',
    coupleOrFamily: 'Priya & Arjun Malhotra',
    origin: 'New York, United States',
    venue: 'Grand Ballroom, Delhi NCR',
    eventType: 'Engagement, Sangeet & Black-Tie Reception',
    year: '2024',
    quote:
      'Working across a ten-hour time difference never slowed them down. Their planning lead kept everything transparent on WhatsApp with clear timelines and curated vendor choices. Our chandelier sangeet ballroom and candlelit banquet dinner had guests speaking about the weekend for months.',
    highlight: 'Cross-timezone concierge, crystal sangeet & fine-dining banquet',
    imageUrl: '/images/grand_sangeet_chandelier_ballroom_1797146952497.jpg',
  },
  {
    id: 'verma-lucknow-royal',
    category: 'royal',
    categoryLabel: 'Heritage Family · Lucknow',
    coupleOrFamily: 'The Verma Family',
    origin: 'Lucknow, Uttar Pradesh',
    venue: 'Luxury Heritage Property, Lucknow',
    eventType: 'Bhajan Sandhya, Haldi, Mehendi & Pheras',
    year: '2024',
    quote:
      'What stood out most was how gracefully AURA by Radhe transitioned between moods—from a serene, deeply respectful floral Bhajan Kirtan courtyard to a vibrant sunlit Mehendi afternoon and a regal crimson-and-gold engagement evening. Every single corner felt thoughtfully composed.',
    highlight: 'Seamless transition across devotional, festive & royal ceremonies',
    imageUrl: '/images/theme_royal_red_gold_engagement_1797147322260.jpg',
  },
];
