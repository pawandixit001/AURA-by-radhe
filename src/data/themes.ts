export type ThemeCategory =
  | 'all'
  | 'weddings'
  | 'engagements'
  | 'birthdays'
  | 'anniversaries'
  | 'kirtan'
  | 'corporate';

export type CollectionId =
  | 'weddings'
  | 'engagements'
  | 'birthdays'
  | 'kirtan'
  | 'corporate';

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface ThemeItem {
  id: string;
  name: string;
  category: Exclude<ThemeCategory, 'all'>;
  categoryLabel: string;
  collectionId: CollectionId;
  shortDescription: string;
  imageUrl: string;
  insp1Key: string;
  insp2Key: string;
  palette: string;
  swatches: PaletteSwatch[];
  stage: string;
  lighting: string;
  custom: string;
}

export interface ThemeCollection {
  id: CollectionId;
  title: string;
  description: string;
  columnsClass: string;
}

const IMG_HERO_PALACE = '/images/hero_royal_wedding_1797146244868.jpg';
const IMG_MUGHAL_STAGE = '/images/luxury_wedding_stage_1797146246209.jpg';
const IMG_RAJWADA = '/images/theme_rajwada_heritage_1797146376050.jpg';
const IMG_FLORAL_PASTEL = '/images/theme_floral_pastel_wedding_1797146374561.jpg';
const IMG_WHITE_GOLD = '/images/theme_white_gold_modern_1797146374749.jpg';
const IMG_CRYSTAL_CANDLE = '/images/theme_crystal_candlelight_1797146375351.jpg';
const IMG_BIRTHDAY_GOLD = '/images/birthday_black_gold_1797146245965.jpg';
const IMG_KIRTAN = '/images/bhajan_kirtan_setup_1797146247315.jpg';
const IMG_RADHA_KRISHNA = '/images/theme_radha_krishna_jhula_1797146376863.jpg';
const IMG_CORPORATE = '/images/theme_corporate_gala_1797146375774.jpg';
const IMG_SPORTS_CAR = '/images/luxury_sports_car_arrival_1797146244763.jpg';
const IMG_YACHT = '/images/yacht_honeymoon_luxury_1797146247666.jpg';
const IMG_PRIVATE_JET = '/images/luxury_private_jet_1797146545393.jpg';
const IMG_HELICOPTER = '/images/luxury_helicopter_entry_1797146547742.jpg';
const IMG_BABY_SHOWER = '/images/baby_shower_godh_bharai_1797146547935.jpg';
const IMG_ANNIVERSARY = '/images/romantic_anniversary_dinner_1797146547650.jpg';
const IMG_BEACH_WEDDING = '/images/destination_beach_wedding_1797146549571.jpg';
const IMG_KIDS_BIRTHDAY = '/images/royal_kids_birthday_1797146547220.jpg';
const IMG_ROYAL_MANDAP = '/images/royal_mandap_floral_canopy_1797146953115.jpg';
const IMG_GRAND_SANGEET = '/images/grand_sangeet_chandelier_ballroom_1797146952497.jpg';
const IMG_FINE_DINING = '/images/fine_dining_royal_banquet_1797146954269.jpg';
const IMG_COURTYARD_FLORAL = '/images/bridal_mehendi_courtyard_lounge_1797146955000.jpg';
const IMG_ARTIST_STAGE = '/images/service_artist_entertainment_1797146792628.jpg';
const IMG_MODERN_MINIMAL = '/images/theme_modern_minimal_wedding_1797147321715.jpg';
const IMG_GARDEN_FAIRY = '/images/theme_garden_fairy_wedding_1797147320618.jpg';
const IMG_ROYAL_RED_GOLD = '/images/theme_royal_red_gold_engagement_1797147322260.jpg';
const IMG_ROYAL_PRINCE = '/images/theme_royal_prince_birthday_1797147321227.jpg';
const IMG_FLORAL_KIRTAN = '/images/theme_floral_kirtan_setup_1797147322616.jpg';
const IMG_EXECUTIVE_CONF = '/images/theme_executive_conference_1797147323025.jpg';

export const FILTER_TABS: { id: CollectionId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Themes' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'engagements', label: 'Engagements' },
  { id: 'birthdays', label: 'Birthdays' },
  { id: 'kirtan', label: 'Devotional' },
  { id: 'corporate', label: 'Corporate' },
];

export const COLLECTIONS: ThemeCollection[] = [
  {
    id: 'weddings',
    title: 'Royal Wedding Themes',
    description:
      'Palace architecture, Mughal arches, Rajwada heritage, and bespoke floral mandaps.',
    columnsClass: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  },
  {
    id: 'engagements',
    title: 'Engagement & Reception Themes',
    description:
      'Crystal glamour, crimson-gold grandeur, candlelight romance, and pastel lounges.',
    columnsClass: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  },
  {
    id: 'birthdays',
    title: 'Birthday & Anniversary Themes',
    description:
      'Milestone black-and-gold soirées, royal family celebrations, and romantic anniversaries.',
    columnsClass: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  },
  {
    id: 'kirtan',
    title: 'Bhajan Kirtan & Mandali Themes',
    description:
      'Respectful, serene, and devotional floral and brass setups for family satsangs.',
    columnsClass: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  },
  {
    id: 'corporate',
    title: 'Corporate Event Themes',
    description:
      'Executive galas, product launches, awards nights, and refined conference staging.',
    columnsClass: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  },
];

export const EXTRA_ASSETS: Record<string, string> = {
  gallery_wedding_stage: IMG_MUGHAL_STAGE,
  luxury_hotels_venues: IMG_HERO_PALACE,
  service_royal_wedding: IMG_MUGHAL_STAGE,
  gallery_floral_decor: IMG_FLORAL_PASTEL,
  hero_royal_wedding: IMG_HERO_PALACE,
  service_baby_shower: IMG_BABY_SHOWER,
  service_luxury_experiences: IMG_PRIVATE_JET,
  service_corporate_events: IMG_CORPORATE,
  luxury_honeymoon_trips: IMG_YACHT,
  luxury_yacht_parties: IMG_YACHT,
  service_birthday_anniversary: IMG_ANNIVERSARY,
  luxury_sports_cars: IMG_SPORTS_CAR,
  service_bhajan_kirtan: IMG_KIRTAN,
};

export const THEMES: ThemeItem[] = [
  // 1. Royal Wedding Themes (8)
  {
    id: 'royal-palace',
    name: 'Royal Palace Wedding',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Grand royal architecture, crystal chandeliers, gold decoration and a majestic mandap.',
    imageUrl: IMG_HERO_PALACE,
    insp1Key: 'gallery_wedding_stage',
    insp2Key: 'rajwada-heritage',
    palette: 'Champagne Gold · Deep Maroon · Warm Ivory',
    swatches: [
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Deep Maroon', hex: '#641C32' },
      { name: 'Warm Ivory', hex: '#F8F4EC' },
    ],
    stage:
      'Carved heritage arches, elevated golden mandap pillars, and velvet ceremonial seating.',
    lighting:
      'Crystal chandeliers paired with warm architectural uplighting and floral cascades.',
    custom:
      'Customisable for indoor five-star ballrooms or open heritage palace lawns.',
  },
  {
    id: 'mughal-luxury',
    name: 'Mughal Luxury Theme',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Mughal-inspired scalloped arches, royal maroon velvet, intricate jali patterns and timeless elegance.',
    imageUrl: IMG_MUGHAL_STAGE,
    insp1Key: 'royal-palace',
    insp2Key: 'rajwada-heritage',
    palette: 'Royal Maroon · Antique Gold · Ivory Marble',
    swatches: [
      { name: 'Royal Maroon', hex: '#641C32' },
      { name: 'Antique Gold', hex: '#9E7B3B' },
      { name: 'Ivory Marble', hex: '#F3EFE6' },
    ],
    stage:
      'Scalloped Mughal arches with intricate jali screens and plush diwan-style seating.',
    lighting:
      'Warm brass lanterns, candlelit pathways, and deep crimson rose floral clusters.',
    custom:
      'Adaptable with custom family crests, qawwali lounges, and traditional dining setups.',
  },
  {
    id: 'rajwada-heritage',
    name: 'Rajwada Heritage Theme',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Rajasthani palace aesthetics, jharokha facades, traditional decor and royal gaddi seating.',
    imageUrl: IMG_RAJWADA,
    insp1Key: 'hero_royal_wedding',
    insp2Key: 'mughal-luxury',
    palette: 'Sandstone · Saffron Gold · Crimson Red',
    swatches: [
      { name: 'Sandstone', hex: '#C9A27E' },
      { name: 'Saffron Gold', hex: '#D49A2A' },
      { name: 'Crimson Red', hex: '#8F1D2C' },
    ],
    stage:
      'Hand-painted jharokha backdrops, brass urlis, and royal velvet bolsters.',
    lighting:
      'Traditional mashal torches, warm amber spots, and fresh marigold-rose garlands.',
    custom:
      'Ideal for destination palace buyouts or transforming Kanpur lawns into a royal courtyard.',
  },
  {
    id: 'floral-luxury',
    name: 'Floral Luxury Wedding',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Lush pastel floral installations, cascading wisteria, and an enchanted floral mandap.',
    imageUrl: IMG_FLORAL_PASTEL,
    insp1Key: 'white-gold',
    insp2Key: 'crystal-glamour',
    palette: 'Blush Rose · Ivory · Sage Green',
    swatches: [
      { name: 'Blush Rose', hex: '#E6B8B8' },
      { name: 'Ivory', hex: '#FAF6F0' },
      { name: 'Sage Green', hex: '#8A9A86' },
    ],
    stage:
      'Abundant fresh flower mandap canopy with suspended floral chandeliers.',
    lighting:
      'Soft daylight filtering through sheer drapes or warm fairy-light canopies at dusk.',
    custom:
      'Seasonal flower selection tailored to your preferred fragrance and colour palette.',
  },
  {
    id: 'white-gold',
    name: 'White & Gold Wedding',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Sophisticated white orchids, champagne gold accents, mirrored aisle and luxurious stage.',
    imageUrl: IMG_WHITE_GOLD,
    insp1Key: 'gallery_wedding_stage',
    insp2Key: 'crystal-glamour',
    palette: 'Pure White · Champagne Gold · Warm Cream',
    swatches: [
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Warm Cream', hex: '#F2EBD9' },
    ],
    stage:
      'Symmetrical white orchid stage with brushed gold framing and reflective aisle.',
    lighting:
      'Crisp warm-white pin-spotting on floral arrangements and soft golden perimeter glow.',
    custom:
      'Works beautifully for both daytime pheras and black-tie evening receptions.',
  },
  {
    id: 'modern-luxury',
    name: 'Modern Luxury Wedding',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Contemporary geometric stage design, artistic lighting and refined minimal luxury.',
    imageUrl: IMG_MODERN_MINIMAL,
    insp1Key: 'corporate-gala',
    insp2Key: 'crystal-glamour',
    palette: 'Obsidian · Brushed Brass · Alabaster',
    swatches: [
      { name: 'Obsidian', hex: '#141414' },
      { name: 'Brushed Brass', hex: '#B59452' },
      { name: 'Alabaster', hex: '#ECE9E1' },
    ],
    stage:
      'Sculptural metallic arches, clean architectural lines, and curated statement florals.',
    lighting:
      'Precision theatrical spotlights and warm linear LED accents.',
    custom:
      'Tailored for couples seeking a sleek, international editorial aesthetic.',
  },
  {
    id: 'garden-wedding',
    name: 'Garden Wedding',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Romantic outdoor garden setting, floral pathways and canopy fairy lighting.',
    imageUrl: IMG_GARDEN_FAIRY,
    insp1Key: 'rajwada-heritage',
    insp2Key: 'yacht_honeymoon_trips',
    palette: 'Botanical Green · Ivory · Soft Gold',
    swatches: [
      { name: 'Botanical Green', hex: '#4F6A4F' },
      { name: 'Ivory', hex: '#F9F6EE' },
      { name: 'Soft Gold', hex: '#D8BC7A' },
    ],
    stage:
      'Open-air wooden or brass gazebo mandap framed by natural trees and floral aisles.',
    lighting:
      'Overhead festoon and fairy-light canopies with lantern-lined walkways.',
    custom:
      'Includes weather-ready transparent marquee options and curated lawn lounge seating.',
  },
  {
    id: 'destination-wedding',
    name: 'Destination Wedding',
    category: 'weddings',
    categoryLabel: 'Royal Wedding Theme',
    collectionId: 'weddings',
    shortDescription:
      'Beachside and scenic destination wedding arrangements crafted for unforgettable travel celebrations.',
    imageUrl: IMG_BEACH_WEDDING,
    insp1Key: 'rajwada-heritage',
    insp2Key: 'luxury_sports_cars',
    palette: 'Sand Ivory · Ocean Mist · Champagne Gold',
    swatches: [
      { name: 'Sand Ivory', hex: '#EDE2CF' },
      { name: 'Ocean Mist', hex: '#7FA1AE' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
    ],
    stage:
      'Breezy draped mandap overlooking scenic waters, hills, or heritage courtyards.',
    lighting:
      'Natural sunset glow transitioning into candlelit seaside dining.',
    custom:
      'Full travel, hotel block, and local vendor coordination for Goa, Udaipur, or abroad.',
  },

  // 2. Engagement & Reception Themes (4)
  {
    id: 'crystal-glamour',
    name: 'Crystal Glamour Theme',
    category: 'engagements',
    categoryLabel: 'Engagement & Reception',
    collectionId: 'engagements',
    shortDescription:
      'Cascading crystal chandeliers, mirrored surfaces, and radiant evening glamour.',
    imageUrl: IMG_CRYSTAL_CANDLE,
    insp1Key: 'white-gold',
    insp2Key: 'gallery_wedding_stage',
    palette: 'Crystal Silver · Champagne · Midnight Black',
    swatches: [
      { name: 'Crystal Silver', hex: '#D4D7DC' },
      { name: 'Champagne', hex: '#D9C08C' },
      { name: 'Midnight Black', hex: '#111113' },
    ],
    stage:
      'Faceted crystal backdrops, mirrored couple seating, and high-gloss dance floor.',
    lighting:
      'Dramatic chandelier reflections with cool-warm balanced stage wash.',
    custom:
      'Customisable monogram projection and champagne tower focal bar.',
  },
  {
    id: 'royal-red-gold',
    name: 'Royal Red & Gold Theme',
    category: 'engagements',
    categoryLabel: 'Engagement & Reception',
    collectionId: 'engagements',
    shortDescription:
      'Rich crimson rose walls, antique gold framing, and regal tufted seating.',
    imageUrl: IMG_ROYAL_RED_GOLD,
    insp1Key: 'royal-palace',
    insp2Key: 'crystal-glamour',
    palette: 'Royal Crimson · Antique Gold · Deep Espresso',
    swatches: [
      { name: 'Royal Crimson', hex: '#7A1626' },
      { name: 'Antique Gold', hex: '#B48A3E' },
      { name: 'Deep Espresso', hex: '#2B1B17' },
    ],
    stage:
      'Dense velvet-and-rose backdrop with gilded mouldings and formal ring ceremony podium.',
    lighting:
      'Warm golden chandeliers and soft amber table lamps.',
    custom:
      'Tailored floral density and custom couple initials in brushed brass.',
  },
  {
    id: 'romantic-candlelight',
    name: 'Romantic Candlelight Theme',
    category: 'engagements',
    categoryLabel: 'Engagement & Reception',
    collectionId: 'engagements',
    shortDescription:
      'Hundreds of pillar candles, long floral runners, and an intimate warm glow.',
    imageUrl: IMG_FINE_DINING,
    insp1Key: 'garden-wedding',
    insp2Key: 'birthday_black_gold',
    palette: 'Amber Glow · Ivory · Antique Brass',
    swatches: [
      { name: 'Amber Glow', hex: '#D48A3B' },
      { name: 'Ivory', hex: '#F9F3E7' },
      { name: 'Antique Brass', hex: '#8F6D34' },
    ],
    stage:
      'Layered glass hurricane candle walls and low-profile floral dining tables.',
    lighting:
      'Candle-first ambience supported by dimmable warm-tungsten pin spots.',
    custom:
      'Ideal for intimate sangeets, cocktail dinners, and outdoor terrace receptions.',
  },
  {
    id: 'elegant-pastel',
    name: 'Elegant Pastel Theme',
    category: 'engagements',
    categoryLabel: 'Engagement & Reception',
    collectionId: 'engagements',
    shortDescription:
      'Soft lavender, blush, and ivory silk drapes with airy cloud-like floral styling.',
    imageUrl: IMG_BABY_SHOWER,
    insp1Key: 'white-gold',
    insp2Key: 'crystal-glamour',
    palette: 'Soft Lavender · Blush Peach · Ivory',
    swatches: [
      { name: 'Soft Lavender', hex: '#C8B8D8' },
      { name: 'Blush Peach', hex: '#F2C9BE' },
      { name: 'Ivory', hex: '#FAF6F0' },
    ],
    stage:
      'Draped pastel lounge pavilion with delicate baby’s breath and rose clouds.',
    lighting:
      'Soft diffused warm lighting ideal for daytime or twilight photography.',
    custom:
      'Pair with artisanal high-tea counters and pastel floral photo corners.',
  },

  // 3. Birthday & Anniversary Themes (6)
  {
    id: 'black-gold-birthday',
    name: 'Luxury Black & Gold Birthday',
    category: 'birthdays',
    categoryLabel: 'Birthday Theme',
    collectionId: 'birthdays',
    shortDescription:
      'Matte black architectural backdrop, champagne gold geometric arches, and VIP lounge.',
    imageUrl: IMG_BIRTHDAY_GOLD,
    insp1Key: 'crystal-glamour',
    insp2Key: 'corporate-gala',
    palette: 'Deep Black · Champagne Gold · Crisp White',
    swatches: [
      { name: 'Deep Black', hex: '#0B0B0B' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Crisp White', hex: '#F7F7F7' },
    ],
    stage:
      'Sleek black-and-gold photo wall with custom neon or brass name signage.',
    lighting:
      'Warm amber uplighting and crystal bar illumination.',
    custom:
      'Perfect for 18th, 21st, 30th, 40th, or 50th milestone evenings.',
  },
  {
    id: 'princess-birthday',
    name: 'Princess Birthday Theme',
    category: 'birthdays',
    categoryLabel: 'Birthday Theme',
    collectionId: 'birthdays',
    shortDescription:
      'Pastel floral carriage arch, delicate gold crown motifs, and fairytale charm.',
    imageUrl: IMG_KIDS_BIRTHDAY,
    insp1Key: 'white-gold',
    insp2Key: 'elegant-pastel',
    palette: 'Blush Pink · Pearl Ivory · Soft Gold',
    swatches: [
      { name: 'Blush Pink', hex: '#F2C6CE' },
      { name: 'Pearl Ivory', hex: '#FBF7F2' },
      { name: 'Soft Gold', hex: '#D4B475' },
    ],
    stage:
      'Sculpted fairytale archways, floral cake pedestal, and royal kids lounge.',
    lighting:
      'Twinkling fairy lights and soft pastel wash.',
    custom:
      'Customisable age numerals, dessert table styling, and curated kids entertainment.',
  },
  {
    id: 'royal-prince',
    name: 'Royal Prince Theme',
    category: 'birthdays',
    categoryLabel: 'Birthday Theme',
    collectionId: 'birthdays',
    shortDescription:
      'Regal navy, ivory, and champagne gold crest backdrop for young milestones.',
    imageUrl: IMG_ROYAL_PRINCE,
    insp1Key: 'royal-palace',
    insp2Key: 'white-gold',
    palette: 'Royal Navy · Ivory · Champagne Gold',
    swatches: [
      { name: 'Royal Navy', hex: '#1B2A4A' },
      { name: 'Ivory', hex: '#F8F4EC' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
    ],
    stage:
      'Velvet crest backdrop with golden pillars and bespoke cake display.',
    lighting:
      'Warm banquet chandeliers and spotlighted cake stage.',
    custom:
      'Custom family monogram, themed return gifts, and interactive games zone.',
  },
  {
    id: 'floral-birthday',
    name: 'Floral Birthday Theme',
    category: 'birthdays',
    categoryLabel: 'Birthday Theme',
    collectionId: 'birthdays',
    shortDescription:
      'Sunlit botanical table runners, seasonal roses, and refined porcelain styling.',
    imageUrl: IMG_COURTYARD_FLORAL,
    insp1Key: 'garden-wedding',
    insp2Key: 'crystal-glamour',
    palette: 'Garden Rose · Botanical Green · Cream',
    swatches: [
      { name: 'Garden Rose', hex: '#D98C97' },
      { name: 'Botanical Green', hex: '#5E7756' },
      { name: 'Cream', hex: '#F8F2E6' },
    ],
    stage:
      'Lush floral arch and long family dining table with bespoke place cards.',
    lighting:
      'Natural garden daylight or warm evening lantern glow.',
    custom:
      'Adaptable for ladies’ luncheons, milestone birthdays, and intimate brunches.',
  },
  {
    id: 'romantic-anniversary',
    name: 'Romantic Anniversary Theme',
    category: 'anniversaries',
    categoryLabel: 'Anniversary Theme',
    collectionId: 'birthdays',
    shortDescription:
      'Rose-petal walkways, candlelit floral arch, and an intimate celebration suite.',
    imageUrl: IMG_ANNIVERSARY,
    insp1Key: 'destination-wedding',
    insp2Key: 'birthday_black_gold',
    palette: 'Rose Crimson · Ivory · Champagne Gold',
    swatches: [
      { name: 'Rose Crimson', hex: '#9E2A3B' },
      { name: 'Ivory', hex: '#FAF4EA' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
    ],
    stage:
      'Private vow-renewal arch and candlelit dinner setup for family and friends.',
    lighting:
      'Warm candlelight and soft golden string lights.',
    custom:
      'Ideal for 1st, 25th Silver, and 50th Golden Jubilee celebrations.',
  },
  {
    id: 'bollywood-glamour',
    name: 'Bollywood Glamour Theme',
    category: 'birthdays',
    categoryLabel: 'Birthday & Celebration',
    collectionId: 'birthdays',
    shortDescription:
      'Red-carpet arrival, golden marquee lights, and high-energy celebration glamour.',
    imageUrl: IMG_GRAND_SANGEET,
    insp1Key: 'birthday-black-gold',
    insp2Key: 'crystal-glamour',
    palette: 'Marquee Gold · Velvet Red · Deep Black',
    swatches: [
      { name: 'Marquee Gold', hex: '#D4A843' },
      { name: 'Velvet Red', hex: '#8B1E2D' },
      { name: 'Deep Black', hex: '#121212' },
    ],
    stage:
      'Starlit stage backdrop, red-carpet photo wall, and DJ dance floor.',
    lighting:
      'Dynamic concert-grade warm beams and sparkling chandeliers.',
    custom:
      'Includes live DJ, dhol welcome, or bespoke paparazzi-style entry experience.',
  },

  // 4. Bhajan Kirtan & Mandali Themes (4)
  {
    id: 'traditional-spiritual',
    name: 'Traditional Spiritual Theme',
    category: 'kirtan',
    categoryLabel: 'Bhajan Kirtan & Mandali',
    collectionId: 'kirtan',
    shortDescription:
      'Marigold and mogra garlands, glowing brass aarti diyas, and peaceful floor seating.',
    imageUrl: IMG_KIRTAN,
    insp1Key: 'radha-krishna',
    insp2Key: 'rajwada-heritage',
    palette: 'Marigold Saffron · Ivory · Antique Brass',
    swatches: [
      { name: 'Marigold Saffron', hex: '#E08B23' },
      { name: 'Ivory', hex: '#F9F4E8' },
      { name: 'Antique Brass', hex: '#9C7A3C' },
    ],
    stage:
      'Traditional mandap with fresh mogra curtains, brass bells, and velvet gaddis.',
    lighting:
      'Warm golden glow accentuating brass lamps and devotional altar.',
    custom:
      'Includes acoustic sound balancing, prasad counters, and elder-friendly seating.',
  },
  {
    id: 'radha-krishna',
    name: 'Divine Radha Krishna Theme',
    category: 'kirtan',
    categoryLabel: 'Bhajan Kirtan & Mandali',
    collectionId: 'kirtan',
    shortDescription:
      'Graceful peacock feather accents, lotus florals, and a flower-adorned jhula.',
    imageUrl: IMG_RADHA_KRISHNA,
    insp1Key: 'traditional-spiritual',
    insp2Key: 'gallery_floral_decor',
    palette: 'Peacock Teal · Lotus Pink · Ivory Gold',
    swatches: [
      { name: 'Peacock Teal', hex: '#1B6B73' },
      { name: 'Lotus Pink', hex: '#DE8CA3' },
      { name: 'Ivory Gold', hex: '#EFE1BE' },
    ],
    stage:
      'Devotional jhula and altar framed with fresh jasmine, lotus, and flute motifs.',
    lighting:
      'Serene warm-gold spotlights creating a deeply respectful temple ambience.',
    custom:
      'Ideal for Janmashtami, Radhashtami, Mata Ki Chowki, and family satsangs.',
  },
  {
    id: 'floral-kirtan',
    name: 'Elegant Floral Kirtan Setup',
    category: 'kirtan',
    categoryLabel: 'Bhajan Kirtan & Mandali',
    collectionId: 'kirtan',
    shortDescription:
      'Cascading rajnigandha and lotus garlands, floating petal urlis, and ivory bolsters.',
    imageUrl: IMG_FLORAL_KIRTAN,
    insp1Key: 'radha-krishna',
    insp2Key: 'floral-luxury',
    palette: 'Rajnigandha White · Lotus Pink · Warm Cream',
    swatches: [
      { name: 'Rajnigandha White', hex: '#FAF8F5' },
      { name: 'Lotus Pink', hex: '#E39EB1' },
      { name: 'Warm Cream', hex: '#F3EAD7' },
    ],
    stage:
      'Fragrant white-and-pink floral backdrop with clean ivory bolster seating.',
    lighting:
      'Soft warm ambient lighting free of harsh glare.',
    custom:
      'Designed for home courtyards, terraces, and intimate banquet halls.',
  },
  {
    id: 'grand-bhajan-sandhya',
    name: 'Grand Bhajan Sandhya Theme',
    category: 'kirtan',
    categoryLabel: 'Bhajan Kirtan & Mandali',
    collectionId: 'kirtan',
    shortDescription:
      'Illuminated temple-inspired hall backdrop with dedicated mandali stage and guest rows.',
    imageUrl: IMG_ROYAL_MANDAP,
    insp1Key: 'royal-palace',
    insp2Key: 'traditional-spiritual',
    palette: 'Royal Maroon · Champagne Gold · Ivory',
    swatches: [
      { name: 'Royal Maroon', hex: '#641C32' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Ivory', hex: '#F8F4EC' },
    ],
    stage:
      'Wide devotional stage for renowned mandali artists with clear sightlines.',
    lighting:
      'Balanced stage wash and warm chandelier illumination across the hall.',
    custom:
      'Scalable for 150 to 1,000+ devotees with organised footwear and prasad desks.',
  },

  // 5. Corporate Event Themes (4)
  {
    id: 'corporate-gala',
    name: 'Premium Corporate Gala',
    category: 'corporate',
    categoryLabel: 'Corporate Event Theme',
    collectionId: 'corporate',
    shortDescription:
      'Five-star banquet styling with ivory linens, gold centerpieces, and grand stage.',
    imageUrl: IMG_CORPORATE,
    insp1Key: 'white-gold',
    insp2Key: 'crystal-glamour',
    palette: 'Deep Black · Champagne Gold · Ivory',
    swatches: [
      { name: 'Deep Black', hex: '#0B0B0B' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Ivory', hex: '#F8F4EC' },
    ],
    stage:
      'Wide LED-ready stage with crisp corporate branding and round banquet seating.',
    lighting:
      'Architectural uplighting and balanced stage key lights.',
    custom:
      'Customisable with executive VIP tables, stage branding, and formal dinner service.',
  },
  {
    id: 'product-launch',
    name: 'Product Launch Theme',
    category: 'corporate',
    categoryLabel: 'Corporate Event Theme',
    collectionId: 'corporate',
    shortDescription:
      'Sleek obsidian backdrop, glowing gold light lines, and illuminated display plinths.',
    imageUrl: IMG_SPORTS_CAR,
    insp1Key: 'black-gold-birthday',
    insp2Key: 'luxury_sports_cars',
    palette: 'Obsidian Black · Champagne Gold · White',
    swatches: [
      { name: 'Obsidian Black', hex: '#0E0E10' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    stage:
      'Reveal-ready centrepiece plinths, media photo wall, and hospitality lounge.',
    lighting:
      'Precision product spotlights and dramatic reveal lighting cues.',
    custom:
      'Includes press registration desk, AV coordination, and branded photo zones.',
  },
  {
    id: 'annual-celebration',
    name: 'Annual Celebration Theme',
    category: 'corporate',
    categoryLabel: 'Corporate Event Theme',
    collectionId: 'corporate',
    shortDescription:
      'Awards night stage with sculpted gold accents and celebratory banquet dining.',
    imageUrl: IMG_ARTIST_STAGE,
    insp1Key: 'crystal-glamour',
    insp2Key: 'black-gold-birthday',
    palette: 'Royal Maroon · Champagne Gold · Charcoal',
    swatches: [
      { name: 'Royal Maroon', hex: '#641C32' },
      { name: 'Champagne Gold', hex: '#C6A15B' },
      { name: 'Charcoal', hex: '#2B2B2E' },
    ],
    stage:
      'Award presentation podium, dual screens, and celebratory photo backdrop.',
    lighting:
      'Dynamic awards-cue spotlighting and warm dining ambience.',
    custom:
      'Tailored for milestone company anniversaries, dealer meets, and team galas.',
  },
  {
    id: 'conference-setup',
    name: 'Elegant Conference Setup',
    category: 'corporate',
    categoryLabel: 'Corporate Event Theme',
    collectionId: 'corporate',
    shortDescription:
      'Executive conference hall with clean presentation stage and refined hospitality.',
    imageUrl: IMG_EXECUTIVE_CONF,
    insp1Key: 'corporate-gala',
    insp2Key: 'royal-palace',
    palette: 'Warm Walnut · Ivory · Brushed Brass',
    swatches: [
      { name: 'Warm Walnut', hex: '#5D432C' },
      { name: 'Ivory', hex: '#F6F2EA' },
      { name: 'Brushed Brass', hex: '#B49454' },
    ],
    stage:
      'Clutter-free keynote stage, panel seating, and crisp acoustic clarity.',
    lighting:
      'Bright, comfortable daylight-balanced illumination for full-day sessions.',
    custom:
      'Includes delegate welcome kits, coffee lounge styling, and breakout rooms.',
  },
];

export const WHATSAPP_BASE = 'https://api.whatsapp.com/send?phone=919569862667';

export function resolveInspirationImage(key: string, fallback: string): string {
  const matchingTheme = THEMES.find((t) => t.id === key);
  if (matchingTheme) return matchingTheme.imageUrl;
  if (EXTRA_ASSETS[key]) return EXTRA_ASSETS[key];
  return fallback;
}

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE}&text=${encodeURIComponent(message)}`;
}
