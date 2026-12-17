import { EXTRA_ASSETS, THEMES } from '../data/themes';

export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/luxury-services'
  | '/themes'
  | '/packages'
  | '/gallery'
  | '/contact';

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  galleryImages: string[];
  whatsappText: string;
}

export interface LuxuryServiceItem {
  id: string;
  title: string;
  description: string;
  availability: string;
  imageUrl: string;
  whatsappText: string;
}

export interface PackageItem {
  id: string;
  name: string;
  startingPrice: string;
  idealFor: string;
  featured?: boolean;
  features: string[];
  whatsappText: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Weddings & Rituals'
    | 'Sangeet & Galas'
    | 'Bhajan & Devotional'
    | 'Private Soirées'
    | 'Luxury Arrivals & Travel';
  location: string;
  venue: string;
  season: string;
  guestScale: string;
  productionNote: string;
  imageUrl: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

/**
 * =========================================================================
 * CENTRAL SITE CONFIGURATION — AURA by Radhe
 * Edit any detail below to update the entire website from one place.
 * =========================================================================
 */
export const SITE_CONFIG = {
  brandName: 'AURA by Radhe',
  shortMark: 'AR',
  tagline: 'Shaadi to Honeymoon – Everything Under One Roof.',
  seo: {
    primaryKeyword: 'AURA by Radhe — Luxury Event Management Across India & Worldwide',
    defaultTitle: 'AURA by Radhe — Luxury Event Management | India & Worldwide',
    defaultDescription:
      'AURA by Radhe curates royal weddings, engagements, birthday parties, Bhajan Kirtan, corporate events, luxury cars, private jets, yacht parties, and honeymoon trips across all of India and global destinations worldwide.',
  },
  contact: {
    phoneDisplay: '+91 95698 62667',
    whatsappNumber: '919569862667',
    email: 'concierge@aurabyradhe.com',
    addressLine: 'Civil Lines, Kanpur',
    cityState: 'Uttar Pradesh · Serving All India & Worldwide',
    hours: 'Mon – Sun · 10:00 AM – 8:00 PM IST (Global Video Appointments)',
    serviceAreas: [
      'Pan-India (Kanpur, Lucknow, Delhi NCR, Mumbai, Jaipur, Udaipur, Goa, Bengaluru, Hyderabad, Kolkata)',
      'Middle East (Dubai, Abu Dhabi)',
      'Asia-Pacific (Singapore, Bali, Thailand, Maldives)',
      'Europe, UK & USA (Global NRI Desk)',
    ],
  },
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
    pinterest: 'https://pinterest.com/',
  },
  hero: {
    // Generated high-resolution local photography — replace anytime with your own event photos
    mainImage: '/images/home_hero_palace_courtyard_1797147907824.jpg',
    secondaryImage: '/images/home_philosophy_palace_banquet.jpg',
    kicker: 'All India · Destination Weddings & Global Luxury Celebrations',
    headline: 'Crafting Royal Celebrations From Shaadi to Honeymoon',
    subheadline:
      'Headquartered in India and serving celebrations worldwide — royal weddings, devotional gatherings, five-star venue bookings, vintage & exotic cars, private jets, yachts, and bespoke honeymoons under one trusted house.',
  },
  whyChooseUs: [
    {
      title: '01. End-to-End Concierge',
      description:
        'From booking five-star hotels and planning royal pheras to arranging helicopter entries and international honeymoons, one dedicated team handles every detail.',
    },
    {
      title: '02. Royal Aesthetic Craft',
      description:
        'Inspired by India’s heritage palaces and international five-star hospitality, every stage, floral installation, and lighting cue is designed with refined restraint.',
    },
    {
      title: '03. Transparent Packages',
      description:
        'Thoughtfully structured tiers starting from ₹49,999 up to full destination wedding management, tailored clearly around your venue, guest count, and vision.',
    },
    {
      title: '04. Dedicated NRI & Corporate Desk',
      description:
        'Smooth remote planning via WhatsApp and video consultations for families in Dubai, the USA, and the UK, as well as executive corporate hosts across India.',
    },
  ],
  about: {
    story:
      'Headquartered in Kanpur, Uttar Pradesh, AURA by Radhe serves discerning families and corporate hosts across every major city in India and premier global destinations. From intimate family Bhajan Kirtans and milestone birthdays to five-star corporate galas and multi-day destination weddings in Jaipur, Udaipur, Goa, Mumbai, Dubai, Bali, Europe, and beyond, our planners orchestrate every element with warmth, precision, and grace.',
    vision:
      'To be a globally trusted Indian luxury celebration and travel concierge — uniting timeless traditions with modern five-star execution across India and worldwide.',
    promise: [
      'Personalised design concepts tailored to your family traditions and budget.',
      'Verified five-star hotel, floral, culinary, and luxury transport partners.',
      'Clear timelines, dedicated on-site directors, and seamless guest hospitality.',
      'Direct WhatsApp access to your planning lead from first enquiry to farewell.',
    ],
    team: [
      {
        name: 'Pawan Dixit',
        role: 'Founder & Managing Director',
        bio: 'Leads royal wedding concepting, client hospitality, and brand vision across Kanpur, Lucknow, and destination venues.',
      },
      {
        name: 'Pawan Dixit',
        role: 'Managing Director — Wedding & Event Production',
        bio: 'Oversees stage architecture, floral direction, vendor coordination, and multi-day ceremony execution.',
      },
      {
        name: 'Pawan Dixit',
        role: 'Managing Director — Luxury Travel & Experiences',
        bio: 'Manages hotel room blocks, supercars, private charters, yacht celebrations, and bespoke honeymoon itineraries.',
      },
    ] as TeamMember[],
  },
  coreServices: [
    {
      id: 'royal-weddings',
      title: 'Royal Weddings & Engagements',
      subtitle: 'Bespoke multi-day wedding planning & decor',
      description:
        'Heritage mandaps, Mughal arches, sangeet production, floral reception stages, and complete guest hospitality crafted for unforgettable unions.',
      highlights: [
        'Haldi, Mehendi, Sangeet & Wedding Day Design',
        'Custom Mandaps & Reception Stage Architecture',
        'Dedicated Bride, Groom & Family Hospitality',
      ],
      imageUrl: '/images/royal_mandap_floral_canopy_1797146953115.jpg',
      galleryImages: [
        '/images/royal_mandap_floral_canopy_1797146953115.jpg',
        '/images/luxury_wedding_stage_1797146246209.jpg',
        '/images/grand_sangeet_chandelier_ballroom_1797146952497.jpg',
        '/images/hero_royal_wedding_1797146244868.jpg',
        '/images/theme_floral_pastel_wedding_1797146374561.jpg',
        '/images/theme_white_gold_modern_1797146374749.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Royal Wedding & Engagement planning.',
    },
    {
      id: 'birthday-anniversary',
      title: 'Birthday & Anniversary Celebrations',
      subtitle: 'Milestone evenings & intimate suites',
      description:
        'From black-and-gold milestone birthdays and fairytale kids celebrations to candlelit 25th and 50th jubilee anniversaries.',
      highlights: [
        'Themed Backdrops & Custom Photo Walls',
        'Candlelit Family Dining & Floral Styling',
        'Curated Entertainment, DJ & Cake Staging',
      ],
      imageUrl: '/images/birthday_black_gold_1797146245965.jpg',
      galleryImages: [
        '/images/birthday_black_gold_1797146245965.jpg',
        '/images/romantic_anniversary_dinner_1797146547650.jpg',
        '/images/royal_kids_birthday_1797146547220.jpg',
        '/images/theme_crystal_candlelight_1797146375351.jpg',
        '/images/fine_dining_royal_banquet_1797146954269.jpg',
        '/images/yacht_honeymoon_luxury_1797146247666.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about a Birthday or Anniversary celebration.',
    },
    {
      id: 'bhajan-kirtan',
      title: 'Bhajan Kirtan & Mandali',
      subtitle: 'Serene devotional & spiritual setups',
      description:
        'Respectful temple-inspired stages, fragrant marigold and mogra florals, brass lamp lighting, and comfortable seating for satsangs and Mata Ki Chowki.',
      highlights: [
        'Radha Krishna Jhula & Altar Styling',
        'Acoustic Sound Balancing & Mandali Stage',
        'Elder-Friendly Seating & Prasad Desk Setup',
      ],
      imageUrl: '/images/bhajan_kirtan_setup_1797146247315.jpg',
      galleryImages: [
        '/images/bhajan_kirtan_setup_1797146247315.jpg',
        '/images/theme_radha_krishna_jhula_1797146376863.jpg',
        '/images/theme_rajwada_heritage_1797146376050.jpg',
        '/images/bridal_mehendi_courtyard_lounge_1797146955000.jpg',
        '/images/service_haldi_mehendi_1797146795233.jpg',
        '/images/royal_mandap_floral_canopy_1797146953115.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about a Bhajan Kirtan / Mandali setup.',
    },
    {
      id: 'corporate-events',
      title: 'Corporate Events',
      subtitle: 'Executive galas, launches & conferences',
      description:
        'Polished five-star staging for product launches, dealer meets, annual awards nights, and leadership conferences across India and global hubs.',
      highlights: [
        'Branded Stage, LED & AV Coordination',
        'VIP Gala Dining & Media Photo Zones',
        'Delegate Registration & Hospitality Desk',
      ],
      imageUrl: '/images/theme_corporate_gala_1797146375774.jpg',
      galleryImages: [
        '/images/theme_corporate_gala_1797146375774.jpg',
        '/images/grand_sangeet_chandelier_ballroom_1797146952497.jpg',
        '/images/fine_dining_royal_banquet_1797146954269.jpg',
        '/images/theme_white_gold_modern_1797146374749.jpg',
        '/images/luxury_private_jet_1797146545393.jpg',
        '/images/luxury_sports_car_arrival_1797146244763.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about a Corporate Event.',
    },
    {
      id: 'baby-showers',
      title: 'Baby Showers & Godh Bharai',
      subtitle: 'Graceful pastel welcomes for new beginnings',
      description:
        'Soft floral lounges, traditional Godh Bharai seating, bespoke dessert displays, and warm photography corners designed for joyful family mornings.',
      highlights: [
        'Pastel Floral Arches & Plush Lounge Seating',
        'Custom Welcome Signage & Return Favours',
        'Daytime Lighting Ideal for Family Portraits',
      ],
      imageUrl: '/images/baby_shower_godh_bharai_1797146547935.jpg',
      galleryImages: [
        '/images/baby_shower_godh_bharai_1797146547935.jpg',
        '/images/theme_floral_pastel_wedding_1797146374561.jpg',
        '/images/royal_kids_birthday_1797146547220.jpg',
        '/images/service_invitations_hampers_1797146795450.jpg',
        '/images/bridal_mehendi_courtyard_lounge_1797146955000.jpg',
        '/images/theme_white_gold_modern_1797146374749.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about a Baby Shower / Godh Bharai celebration.',
    },
    {
      id: 'haldi-mehendi',
      title: 'Haldi & Mehendi Celebrations',
      subtitle: 'Vibrant sunlit rituals & carnival courtyards',
      description:
        'Marigold-draped courtyards, colourful silk parasols, artisanal seating, folk dhol ensembles, and joyful floral shower styling.',
      highlights: [
        'Custom Marigold & Floral Seating Canopies',
        'Bridal Mehendi Artists & Guest Henna Lounges',
        'Live Dhol, Folk Music & Daytime Photo Corners',
      ],
      imageUrl: '/images/bridal_mehendi_courtyard_lounge_1797146955000.jpg',
      galleryImages: [
        '/images/bridal_mehendi_courtyard_lounge_1797146955000.jpg',
        '/images/service_haldi_mehendi_1797146795233.jpg',
        '/images/theme_rajwada_heritage_1797146376050.jpg',
        '/images/theme_floral_pastel_wedding_1797146374561.jpg',
        '/images/bhajan_kirtan_setup_1797146247315.jpg',
        '/images/destination_beach_wedding_1797146549571.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Haldi & Mehendi celebration decor.',
    },
    {
      id: 'gourmet-catering',
      title: 'Royal Catering & Culinary Concepts',
      subtitle: 'Five-star banquet feasts & live counters',
      description:
        'Curated Indian regional spreads, heritage Awadhi & Rajasthani counters, international live stations, and bespoke dessert galleries.',
      highlights: [
        'Heritage Royal Buffets & Regional Tasting Menus',
        'Live Chaat, Tandoor & International Counters',
        'White-Glove Service & Custom Bar Styling',
      ],
      imageUrl: '/images/fine_dining_royal_banquet_1797146954269.jpg',
      galleryImages: [
        '/images/fine_dining_royal_banquet_1797146954269.jpg',
        '/images/service_destination_catering_1797146792345.jpg',
        '/images/romantic_anniversary_dinner_1797146547650.jpg',
        '/images/theme_crystal_candlelight_1797146375351.jpg',
        '/images/theme_corporate_gala_1797146375774.jpg',
        '/images/grand_sangeet_chandelier_ballroom_1797146952497.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Royal Catering & Culinary menus.',
    },
    {
      id: 'artist-entertainment',
      title: 'Celebrity Artists & Sangeet Production',
      subtitle: 'Live Sufi nights, concert stages & DJs',
      description:
        'Booking renowned singers, Sufi ensembles, live bands, anchors, and celebrity DJs paired with concert-grade lighting and sound.',
      highlights: [
        'Live Singers, Sufi Qawwali & Fusion Bands',
        'Sangeet Choreography & Stage LED Direction',
        'Concert-Grade Audio, Beams & Dance Floors',
      ],
      imageUrl: '/images/service_artist_entertainment_1797146792628.jpg',
      galleryImages: [
        '/images/service_artist_entertainment_1797146792628.jpg',
        '/images/grand_sangeet_chandelier_ballroom_1797146952497.jpg',
        '/images/birthday_black_gold_1797146245965.jpg',
        '/images/theme_corporate_gala_1797146375774.jpg',
        '/images/theme_crystal_candlelight_1797146375351.jpg',
        '/images/hero_royal_wedding_1797146244868.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Celebrity Artist & Sangeet entertainment.',
    },
    {
      id: 'photography-cinema',
      title: 'Luxury Photography & Wedding Cinema',
      subtitle: 'Fine-art storytelling & editorial films',
      description:
        'Discreet fine-art photographers, drone crews, and cinematic filmmakers capturing every ritual and candid family emotion worldwide.',
      highlights: [
        'Candid Editorial & Heritage Portrait Coverage',
        '4K Cinematic Wedding Films & Drone Shots',
        'Heirloom Linen Albums & Same-Day Highlights',
      ],
      imageUrl: '/images/service_photography_cinema_1797146795190.jpg',
      galleryImages: [
        '/images/service_photography_cinema_1797146795190.jpg',
        '/images/royal_mandap_floral_canopy_1797146953115.jpg',
        '/images/vintage_royal_baraat_car_1797146953406.jpg',
        '/images/luxury_wedding_stage_1797146246209.jpg',
        '/images/destination_beach_wedding_1797146549571.jpg',
        '/images/luxury_honeymoon_villa_pool_1797146953680.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Luxury Photography & Wedding Cinema.',
    },
    {
      id: 'bridal-styling',
      title: 'Bridal Styling & Makeup Concierge',
      subtitle: 'Haute couture, heirloom jewellery & glam',
      description:
        'Coordinating celebrated bridal makeup artists, hair stylists, draping specialists, and personal shoppers for brides, grooms, and families.',
      highlights: [
        'Celebrity Bridal & Family Makeup Artists',
        'Couture Saree & Lehenga Draping Specialists',
        'Private Wardrobe & Jewellery Consultation',
      ],
      imageUrl: '/images/service_bridal_styling_1797146795697.jpg',
      galleryImages: [
        '/images/service_bridal_styling_1797146795697.jpg',
        '/images/hero_royal_wedding_1797146244868.jpg',
        '/images/theme_floral_pastel_wedding_1797146374561.jpg',
        '/images/bridal_mehendi_courtyard_lounge_1797146955000.jpg',
        '/images/service_invitations_hampers_1797146795450.jpg',
        '/images/vintage_royal_baraat_car_1797146953406.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Bridal Styling & Makeup Concierge.',
    },
    {
      id: 'invitations-hampers',
      title: 'Royal Invitations & Return Hampers',
      subtitle: 'Bespoke stationery, trousseau & gifting',
      description:
        'Custom velvet-and-gold invitation suites, digital e-invites, hotel welcome hampers, and curated return gifts for Indian and NRI guests.',
      highlights: [
        'Velvet Boxed Invitations & Custom Monograms',
        'Luxury Room Welcome Baskets & Artisanal Sweets',
        'Trousseau Packing & Return Gift Curation',
      ],
      imageUrl: '/images/service_invitations_hampers_1797146795450.jpg',
      galleryImages: [
        '/images/service_invitations_hampers_1797146795450.jpg',
        '/images/fine_dining_royal_banquet_1797146954269.jpg',
        '/images/service_bridal_styling_1797146795697.jpg',
        '/images/baby_shower_godh_bharai_1797146547935.jpg',
        '/images/theme_white_gold_modern_1797146374749.jpg',
        '/images/theme_crystal_candlelight_1797146375351.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Royal Invitations & Return Hampers.',
    },
    {
      id: 'europe-honeymoons',
      title: 'European Romantic Honeymoons',
      subtitle: 'Paris, Switzerland, Amalfi Coast & Venice',
      description:
        'Bespoke European honeymoon itineraries featuring candlelit Eiffel Tower dinners, Swiss Alpine chalets, private Amalfi Coast yachts, and romantic Venetian canals.',
      highlights: [
        'Paris, Swiss Alps, Venice & Amalfi Coast Routes',
        'Boutique Five-Star Suites & Private Chauffeurs',
        'Candlelit Balcony Dinners & Sunset Cruises',
      ],
      imageUrl: '/images/honeymoon_paris_eiffel_dinner_1797147765895.jpg',
      galleryImages: [
        '/images/honeymoon_paris_eiffel_dinner_1797147765895.jpg',
        '/images/home_editorial_honeymoon_santorini_1797147907627.jpg',
        '/images/honeymoon_swiss_alps_chalet_1797147765334.jpg',
        '/images/honeymoon_amalfi_coast_yacht_1797147766003.jpg',
        '/images/honeymoon_world_tour_venice_1797147765902.jpg',
        '/images/yacht_honeymoon_luxury_1797146247666.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about European Romantic Honeymoon packages (Paris, Switzerland, Italy & more).',
    },
    {
      id: 'world-tour-honeymoons',
      title: 'Global World Tour & Island Escapes',
      subtitle: 'Multi-country luxury holidays & private villas',
      description:
        'Tailor-made post-wedding world tours and island retreats across Bali, Maldives, Dubai, Singapore, Thailand, and Europe — arranged from flights to private transfers.',
      highlights: [
        'Multi-Country World Tour Itineraries & Visas',
        'Overwater & Cliffside Private Pool Villas',
        'First-Class Transfers & 24/7 Concierge Support',
      ],
      imageUrl: '/images/honeymoon_bali_ubud_villa_1797147767119.jpg',
      galleryImages: [
        '/images/honeymoon_bali_ubud_villa_1797147767119.jpg',
        '/images/luxury_honeymoon_villa_pool_1797146953680.jpg',
        '/images/destination_beach_wedding_1797146549571.jpg',
        '/images/luxury_private_jet_1797146545393.jpg',
        '/images/honeymoon_paris_eiffel_dinner_1797147765895.jpg',
        '/images/honeymoon_swiss_alps_chalet_1797147765334.jpg',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like to plan a Global World Tour / International Honeymoon package.',
    },
  ] as ServiceItem[],
  luxuryServices: [
    {
      id: 'hotel-venue',
      title: 'Hotel & Venue Booking',
      description:
        'Negotiated room blocks, palace buyouts, luxury banquet halls, and private resorts across India (Jaipur, Udaipur, Goa, Mumbai, Delhi, Lucknow, Kanpur) and global destinations.',
      availability: 'Pan-India & Worldwide',
      imageUrl: '/images/theme_rajwada_heritage_1797146376050.jpg',
      whatsappText:
        'Hello AURA by Radhe, I need assistance with Luxury Hotel & Venue Booking.',
    },
    {
      id: 'sports-car',
      title: 'Sports & Vintage Car Booking',
      description:
        'Chauffeured luxury sedans, classic vintage wedding cars, and exotic sports cars for memorable baraat arrivals and VIP transfers.',
      availability: 'On-Demand Fleet',
      imageUrl: '/images/vintage_royal_baraat_car_1797146953406.jpg',
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Sports Car & Luxury Baraat Car booking.',
    },
    {
      id: 'private-jet',
      title: 'Private Jet Booking',
      description:
        'Discreet charter coordination for families, NRI guests, and executive hosts travelling directly to destination wedding cities.',
      availability: 'India & Global Destinations',
      imageUrl: '/images/luxury_private_jet_1797146545393.jpg',
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Private Jet charter coordination.',
    },
    {
      id: 'yacht-parties',
      title: 'Yacht Party Arrangements',
      description:
        'Private sunset yacht charters with curated floral styling, dining, and live music for proposals, cocktail nights, and celebrations in Goa or Dubai.',
      availability: 'Goa · Mumbai · Dubai',
      imageUrl: '/images/yacht_honeymoon_luxury_1797146247666.jpg',
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Yacht Party arrangements.',
    },
    {
      id: 'helicopter-entry',
      title: 'Helicopter Entry Arrangements',
      description:
        'Complete aviation permissions, helipad coordination, and safety supervision for grand royal wedding helicopter entries.',
      availability: 'Subject to Local Permissions',
      imageUrl: '/images/luxury_helicopter_entry_1797146547742.jpg',
      whatsappText:
        'Hello AURA by Radhe, I would like to enquire about Helicopter Entry arrangements.',
    },
    {
      id: 'honeymoon-foreign-trips',
      title: 'Honeymoon & Foreign Trips',
      description:
        'Tailor-made post-wedding escapes to Maldives, Bali, Europe, Switzerland, and Dubai — including flights, boutique resorts, and private transfers.',
      availability: 'Worldwide Itineraries',
      imageUrl: '/images/luxury_honeymoon_villa_pool_1797146953680.jpg',
      whatsappText:
        'Hello AURA by Radhe, I would like to plan a Honeymoon / Foreign Trip package.',
    },
  ] as LuxuryServiceItem[],
  packages: [
    {
      id: 'silver',
      name: 'Silver',
      startingPrice: '₹49,999',
      idealFor: 'Intimate birthdays, home kirtans & baby showers',
      features: [
        'Curated backdrop & focal stage styling',
        'Fresh seasonal floral or balloon accents',
        'Warm ambient lighting setup',
        'Dedicated setup & teardown supervisor',
        'Customised colour palette matching your venue',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like a free quote for the Silver Package (Starting From ₹49,999).',
    },
    {
      id: 'gold',
      name: 'Gold',
      startingPrice: '₹1,25,000',
      idealFor: 'Engagements, anniversaries & grand family events',
      features: [
        'Designer floral & drape stage architecture',
        'Welcome entrance gate & photo wall corner',
        'Coordinated lighting & table centrepieces',
        'Vendor coordination support on event day',
        'Priority WhatsApp planning concierge',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like a free quote for the Gold Package (Starting From ₹1,25,000).',
    },
    {
      id: 'royal',
      name: 'Royal',
      startingPrice: '₹2,75,000',
      idealFor: 'Royal weddings, sangeet nights & corporate galas',
      featured: true,
      features: [
        'Signature royal mandap or grand reception stage',
        'Crystal chandeliers & theatrical lighting cues',
        'Premium exotic florals & pathway installations',
        'Dedicated on-site production manager & crew',
        'Optional luxury car & venue booking assistance',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like a free quote for the Royal Package (Starting From ₹2,75,000).',
    },
    {
      id: 'complete-wedding',
      name: 'Complete Wedding',
      startingPrice: '₹5,50,000',
      idealFor: 'Multi-day weddings & NRI destination celebrations',
      features: [
        'End-to-end Haldi, Mehendi, Sangeet & Wedding planning',
        'Custom theme direction across every ceremony',
        'Hotel room block & guest hospitality management',
        'Luxury transport, helicopter or yacht coordination',
        'Bespoke honeymoon itinerary consultation included',
      ],
      whatsappText:
        'Hello AURA by Radhe, I would like a free quote for the Complete Wedding Package (Starting From ₹5,50,000).',
    },
  ] as PackageItem[],
  gallery: [
    {
      id: 'g-varmala-kanpur',
      title: 'Twilight Courtyard Varmala',
      category: 'Weddings & Rituals',
      location: 'Kanpur, Uttar Pradesh',
      venue: 'Royal Heritage Courtyard',
      season: 'Winter Celebration',
      guestScale: '480 Guests',
      productionNote:
        'Open-air circular oakwood phera deck ringed in fresh white jasmine, peach garden roses, and suspended warm-tungsten filament strings timed to twilight pyrotechnics.',
      imageUrl: '/images/gallery_real_varmala_kanpur.jpg',
    },
    {
      id: 'g-haldi-lucknow',
      title: 'Sunlit Haveli Phoolon Ki Haldi',
      category: 'Weddings & Rituals',
      location: 'Lucknow, Uttar Pradesh',
      venue: 'Sandstone Haveli Courtyard',
      season: 'Spring Morning',
      guestScale: '140 Guests',
      productionNote:
        'Hand-strung vivid marigold garlands framing carved sandstone arches, antique hammered brass urli bowls, and traditional woven carpets styled for candid family rituals.',
      imageUrl: '/images/gallery_real_haldi_lucknow.jpg',
    },
    {
      id: 'g-sangeet-udaipur',
      title: 'Lakeside Sufi & Lantern Sangeet',
      category: 'Sangeet & Galas',
      location: 'Udaipur, Rajasthan',
      venue: 'Lakefront Terrace Pavilion',
      season: 'Autumn Gala',
      guestScale: '320 Guests',
      productionNote:
        'Overhead geometric truss draped with 600 brass glass lanterns and mogra curtains above a custom inlaid black-and-gold dance floor with live Sufi stage acoustics.',
      imageUrl: '/images/gallery_real_sangeet_udaipur.jpg',
    },
    {
      id: 'g-estate-dinner-delhi',
      title: 'Candlelit Estate Jubilee Table',
      category: 'Private Soirées',
      location: 'New Delhi NCR',
      venue: 'Private Manor Lawn',
      season: 'Dusk Soirée',
      guestScale: '45 Guests',
      productionNote:
        'Single uninterrupted teakwood banquet table dressed in ivory linen runners, hand-blown crystal stemware, beeswax tapers in brushed brass holders, and white ranunculus.',
      imageUrl: '/images/gallery_real_estate_dinner_delhi.jpg',
    },
    {
      id: 'g-vintage-baraat-jaipur',
      title: 'Heritage Rolls-Royce Porte-Cochère',
      category: 'Luxury Arrivals & Travel',
      location: 'Jaipur, Rajasthan',
      venue: 'Palace Sandstone Portico',
      season: 'Golden Hour Arrival',
      guestScale: 'Baraat Procession',
      productionNote:
        '1930s cream-and-burgundy open-top Rolls-Royce dressed in fresh white tuberose, mogra, and blush rose garlands orchestrated with uniformed concierge stewards.',
      imageUrl: '/images/gallery_real_vintage_baraat_jaipur.jpg',
    },
    {
      id: 'g-yacht-soiree-dubai',
      title: 'Marina Sunset Superyacht Lounge',
      category: 'Luxury Arrivals & Travel',
      location: 'Dubai Marina, UAE',
      venue: 'Private Tri-Deck Charter',
      season: 'Sunset Cruise',
      guestScale: '35 Guests',
      productionNote:
        'Custom cream linen sun-deck seating, travertine low tables with brass hurricane lanterns, apricot garden roses, and bespoke maritime hospitality off Dubai Marina.',
      imageUrl: '/images/gallery_real_yacht_soiree_dubai.jpg',
    },
    {
      id: 'g-palace-mandap',
      title: 'Royal Palace Sacred Mandap',
      category: 'Weddings & Rituals',
      location: 'Jaipur & Kanpur',
      venue: 'Darbar Lawn Courtyard',
      season: 'Royal Wedding',
      guestScale: '550 Guests',
      productionNote:
        'Four-pillared carved heritage mandap crowned with cascading Mogra and crimson rose installations, warm amber pin-spotting, and tiered family amphitheatre seating.',
      imageUrl: '/images/hero_royal_wedding_1797146244868.jpg',
    },
    {
      id: 'g-floral-aisle',
      title: 'Secret Garden Rose Processional',
      category: 'Weddings & Rituals',
      location: 'Mussoorie & Delhi NCR',
      venue: 'Botanical Estate Lawn',
      season: 'Daylight Pheras',
      guestScale: '220 Guests',
      productionNote:
        'Organic pastel English rose meadows lining a mirrored stone walkway leading toward an open-sky floral canopy framed by mature heritage trees.',
      imageUrl: '/images/home_editorial_floral_aisle_1797147906758.jpg',
    },
    {
      id: 'g-bride-portrait',
      title: 'Couture Bridal Dressing Suite',
      category: 'Weddings & Rituals',
      location: 'Udaipur, Rajasthan',
      venue: 'Palace Royal Chambers',
      season: 'Afternoon Portrait',
      guestScale: 'Bridal Hospitality',
      productionNote:
        'Curated heritage wardrobe styling, heirloom jewellery coordination, and calm natural-light bridal suite preparation before the twilight entry.',
      imageUrl: '/images/home_editorial_royal_bride_portrait_1797147908933.jpg',
    },
    {
      id: 'g-crystal-reception',
      title: 'Crystal Chandelier Grand Reception',
      category: 'Sangeet & Galas',
      location: 'Mumbai & Delhi NCR',
      venue: 'Five-Star Grand Ballroom',
      season: 'Black-Tie Reception',
      guestScale: '600 Guests',
      productionNote:
        'Architectural mirrored backdrop framed by tiered Bohemian crystal chandeliers, warm stage washes, and white-glove plated course service.',
      imageUrl: '/images/home_editorial_crystal_reception_1797147906319.jpg',
    },
    {
      id: 'g-mughal-stage',
      title: 'Mughal Scalloped Arch Stage',
      category: 'Sangeet & Galas',
      location: 'Lucknow, Uttar Pradesh',
      venue: 'Awadhi Heritage Lawn',
      season: 'Winter Reception',
      guestScale: '450 Guests',
      productionNote:
        'Custom scalloped Mughal arches layered in ivory silk draping, gilded architectural reliefs, and deep crimson velvet royal lounge seating.',
      imageUrl: '/images/luxury_wedding_stage_1797146246209.jpg',
    },
    {
      id: 'g-kirtan-altar',
      title: 'Sacred Marigold & Brass Altar',
      category: 'Bhajan & Devotional',
      location: 'Kanpur, Uttar Pradesh',
      venue: 'Private Residence & Ashram',
      season: 'Evening Sandhya',
      guestScale: '180 Guests',
      productionNote:
        'Serene temple-carved sanctum glowing with traditional brass diyas, fragrant marigold garlands, acoustic mandali audio, and elder-friendly bolster seating.',
      imageUrl: '/images/bhajan_kirtan_setup_1797146247315.jpg',
    },
    {
      id: 'g-radha-krishna-jhula',
      title: 'Divine Radha Krishna Jhula',
      category: 'Bhajan & Devotional',
      location: 'Kanpur & Vrindavan',
      venue: 'Heritage Mandap Hall',
      season: 'Janmashtami & Satsang',
      guestScale: '240 Guests',
      productionNote:
        'Hand-woven fresh mogra and rose swing altar accented with peacock-toned silk drapes, gentle incense choreography, and organised prasad hospitality.',
      imageUrl: '/images/theme_radha_krishna_jhula_1797146376863.jpg',
    },
    {
      id: 'g-rajwada-devotional',
      title: 'Rajwada Devotional Courtyard',
      category: 'Bhajan & Devotional',
      location: 'Lucknow & Jaipur',
      venue: 'Haveli Verandah',
      season: 'Morning Mata Ki Chowki',
      guestScale: '160 Guests',
      productionNote:
        'Regal crimson and antique-gold backdrops paired with traditional brass bells, diyas, and seamless sound balancing for devotional singers.',
      imageUrl: '/images/theme_rajwada_heritage_1797146376050.jpg',
    },
    {
      id: 'g-black-gold-soiree',
      title: 'Noir & Burnished Gold Milestone',
      category: 'Private Soirées',
      location: 'Kanpur, Uttar Pradesh',
      venue: 'Private Club Ballroom',
      season: '50th Birthday Gala',
      guestScale: '130 Guests',
      productionNote:
        'Sculptural black matte paneling contrasted with brushed champagne gold arcs, candlelit cocktail islands, and bespoke lounge zones.',
      imageUrl: '/images/birthday_black_gold_1797146245965.jpg',
    },
    {
      id: 'g-mehendi-courtyard',
      title: 'Sun-Dappled Mehendi Bazaar Lounge',
      category: 'Private Soirées',
      location: 'Goa & Kanpur',
      venue: 'Poolside Garden Terrace',
      season: 'Afternoon Celebration',
      guestScale: '190 Guests',
      productionNote:
        'Artisanal block-print cushions, hand-embroidered parasols, cane canopies, and chilled botanical welcome counters for a relaxed afternoon gathering.',
      imageUrl: '/images/bridal_mehendi_courtyard_lounge_1797146955000.jpg',
    },
    {
      id: 'g-helicopter-entry',
      title: 'Royal Helicopter Baraat Entry',
      category: 'Luxury Arrivals & Travel',
      location: 'Jaipur & Udaipur',
      venue: 'Private Resort Helipad',
      season: 'Grand Procession',
      guestScale: 'Full Aviation Protocol',
      productionNote:
        'Complete DGCA airspace clearances, floral-rimmed temporary landing pad preparation, wind-coordinated petal showers, and ground security.',
      imageUrl: '/images/luxury_helicopter_entry_1797146547742.jpg',
    },
    {
      id: 'g-amalfi-honeymoon',
      title: 'Amalfi Coast Private Yacht Escape',
      category: 'Luxury Arrivals & Travel',
      location: 'Positano & Amalfi, Italy',
      venue: 'Mediterranean Coastal Charter',
      season: 'Post-Wedding Honeymoon',
      guestScale: 'Bespoke Couple Itinerary',
      productionNote:
        'Tailor-made post-wedding European escape uniting private coastal charters, cliffside five-star suites, and seamless concierge transfers.',
      imageUrl: '/images/honeymoon_amalfi_coast_yacht_1797147766003.jpg',
    },
  ] as GalleryItem[],
};

export function getWhatsAppLink(customMessage?: string): string {
  const defaultMsg = `Hello ${SITE_CONFIG.brandName}, I would like to book a free consultation for my upcoming event.`;
  const cleanPhone = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}
