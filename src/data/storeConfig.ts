export type StoreCategory = 'items' | 'boosts';

export type RarityKey =
  | 'COSMIC'
  | 'SECRET'
  | 'MYTHIC'
  | 'LEGENDARY'
  | 'EPIC'
  | 'RARE'
  | 'BOOST'
  | 'SPEED'
  | 'CASH';

export interface StoreItem {
  id: string;
  name: string;
  category: StoreCategory;
  rarity: RarityKey;
  /** Optional available quantity shown as "xN in Stock" */
  stock?: number;
  /** Optional custom subtitle when stock is not configured (e.g., "Boost Active") */
  subtitle?: string;
  /** Easy-to-replace image URL or local asset path */
  image: string;
  /** Optional short description displayed inside the Claim modal */
  description?: string;
}

export interface Announcement {
  id: string;
  icon: 'zap' | 'egg' | 'sparkles' | 'trophy' | 'shield' | 'flame';
  tag: string;
  message: string;
  accent: 'cyan' | 'purple' | 'amber' | 'emerald';
}

export const SITE_CONFIG = {
  brandName: 'STEAL AN EGG',
  logoImage: '/assets/items/hero-logo.webp',
  heroHeadline: 'GET YOUR FREE STEAL AN EGG ITEMS',
  heroSubtitle: 'For Roblox players. Tap claim and unlock your unique drop.',
  liveIndicatorText: 'PLAYERS CLAIMING RIGHT NOW',
  footerNote: 'Fan-made Steal An Egg rewards showcase. Not affiliated with Roblox Corporation.',
};

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'featured-egg',
    icon: 'egg',
    tag: 'Featured Egg',
    message: 'Nightflame Egg & Holloween Egg now in catalog',
    accent: 'cyan',
  },
  {
    id: 'cosmic-drop',
    icon: 'sparkles',
    tag: 'Cosmic Tier',
    message: 'Shattered Colossus & Shattered Drake rewards available',
    accent: 'purple',
  },
  {
    id: 'boosts-live',
    icon: 'zap',
    tag: 'Boosts Tab',
    message: 'X2 Growth, X2 Money & Speed boosts ready to browse',
    accent: 'amber',
  },
  {
    id: 'safety-tip',
    icon: 'shield',
    tag: 'Safety First',
    message: 'Only enter your public Roblox username — never passwords',
    accent: 'emerald',
  },
  {
    id: 'mythic-alert',
    icon: 'flame',
    tag: 'Mythic Drop',
    message: 'Arch Angel, Void Dragon & Eternal Mosasaurus featured',
    accent: 'cyan',
  },
  {
    id: 'secret-trails',
    icon: 'trophy',
    tag: 'Rare Trails',
    message: 'Explore Secret Trail, Moonbloom Trail & Divine Trail',
    accent: 'purple',
  },
];

export const RARITY_STYLES: Record<
  RarityKey,
  {
    badge: string;
    borderHover: string;
    glow: string;
  }
> = {
  COSMIC: {
    badge:
      'border border-violet-500/35 bg-violet-500/12 text-violet-700 dark:border-violet-400/35 dark:bg-violet-500/15 dark:text-violet-300',
    borderHover: 'hover:border-violet-400/60 dark:hover:border-violet-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(139,92,246,0.45)]',
  },
  SECRET: {
    badge:
      'border border-fuchsia-500/35 bg-fuchsia-500/12 text-fuchsia-700 dark:border-fuchsia-400/35 dark:bg-fuchsia-500/15 dark:text-fuchsia-300',
    borderHover: 'hover:border-fuchsia-400/60 dark:hover:border-fuchsia-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(217,70,239,0.42)]',
  },
  MYTHIC: {
    badge:
      'border border-amber-500/35 bg-amber-500/12 text-amber-700 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300',
    borderHover: 'hover:border-amber-400/60 dark:hover:border-amber-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(245,158,11,0.4)]',
  },
  LEGENDARY: {
    badge:
      'border border-sky-500/35 bg-sky-500/12 text-sky-700 dark:border-sky-400/35 dark:bg-sky-500/15 dark:text-sky-300',
    borderHover: 'hover:border-sky-400/60 dark:hover:border-sky-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(14,165,233,0.42)]',
  },
  EPIC: {
    badge:
      'border border-indigo-500/35 bg-indigo-500/12 text-indigo-700 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-300',
    borderHover: 'hover:border-indigo-400/60 dark:hover:border-indigo-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(99,102,241,0.4)]',
  },
  RARE: {
    badge:
      'border border-cyan-500/35 bg-cyan-500/12 text-cyan-700 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300',
    borderHover: 'hover:border-cyan-400/60 dark:hover:border-cyan-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(6,182,212,0.4)]',
  },
  BOOST: {
    badge:
      'border border-sky-500/35 bg-sky-500/12 text-sky-700 dark:border-sky-400/35 dark:bg-sky-500/15 dark:text-sky-300',
    borderHover: 'hover:border-sky-400/60 dark:hover:border-sky-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(14,165,233,0.42)]',
  },
  SPEED: {
    badge:
      'border border-blue-500/35 bg-blue-500/12 text-blue-700 dark:border-blue-400/35 dark:bg-blue-500/15 dark:text-blue-300',
    borderHover: 'hover:border-blue-400/60 dark:hover:border-blue-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(59,130,246,0.42)]',
  },
  CASH: {
    badge:
      'border border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300',
    borderHover: 'hover:border-emerald-400/60 dark:hover:border-emerald-400/55',
    glow: 'group-hover:shadow-[0_14px_34px_-16px_rgba(16,185,129,0.4)]',
  },
};

/**
 * Centralized catalog array — easily add, remove, reorder, or swap images here.
 */
export const STORE_ITEMS: StoreItem[] = [
  // -------------------- ITEMS (37) --------------------
  {
    id: 'alien-treadmill',
    name: 'ALIEN TREADMILL',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 4,
    image: '/assets/items/alien-treadmill.webp',
    description: 'Extraterrestrial speed treadmill for accelerated training runs.',
  },
  {
    id: 'guardian-treadmill',
    name: 'GUARDIAN TREADMILL',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 4,
    image: '/assets/items/guardian-treadmill.webp',
    description: 'Glowing cyan portal treadmill forged for top speed builders.',
  },
  {
    id: 'astral-treadmill',
    name: 'ASTRAL TREADMILL',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 4,
    image: '/assets/items/astral-treadmill.webp',
    description: 'Starlit treadmill deck infused with astral momentum.',
  },
  {
    id: 'angelic-treadmill',
    name: 'ANGELIC TREADMILL',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 4,
    image: '/assets/items/angelic-treadmill.webp',
    description: 'Golden winged treadmill designed for high-tier egg runs.',
  },
  {
    id: '100k-candycorn',
    name: '100K CANDYCORN',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 4,
    image: '/assets/items/100k-candycorn.webp',
    description: 'Seasonal event currency bundle for unlocking limited drops.',
  },
  {
    id: 'pumpkin-king',
    name: 'PUMPKIN KING',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 4,
    image: '/assets/items/pumpkin-king.webp',
    description: 'Crowned harvest monarch pet glowing with autumn energy.',
  },
  {
    id: 'voidseer-pumking',
    name: 'VOIDSEER PUMPKING',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 6,
    image: '/assets/items/voidseer-pumking.webp',
    description: 'Mystic purple void orb radiating spectral flames.',
  },
  {
    id: 'curse-monarch',
    name: 'CURSE MONARCH',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 8,
    image: '/assets/items/curse-monarch.webp',
    description: 'Armored royal phantom with crystalline violet spikes.',
  },
  {
    id: 'zombigied',
    name: 'ZOMBIGIED',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 3,
    image: '/assets/items/zombigied.webp',
    description: 'Winged undead ruler crowned in blazing ember armor.',
  },
  {
    id: 'spirit-world-guardian',
    name: 'SPIRIT WORLD GUARDIAN',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 3,
    image: '/assets/items/spirit-world-guardian.webp',
    description: 'Mystic beast watching over the neon spirit realm.',
  },
  {
    id: 'pumpkin-golem',
    name: 'PUMPKIN GOLEM',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 3,
    image: '/assets/items/pumpkin-golem.webp',
    description: 'Heavy vine-bound guardian carved with glowing embers.',
  },
  {
    id: 'soul-phantom',
    name: 'SOUL PHANTOM',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 6,
    image: '/assets/items/soul-phantom.webp',
    description: 'Shadowy multi-limbed specter drifting from the abyss.',
  },
  {
    id: '67',
    name: '67',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 11,
    image: '/assets/items/67.webp',
    description: 'Collectible frosty blue numeric golem companion.',
  },
  {
    id: 'royal-skywhale',
    name: 'ROYAL SKYWHALE',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 9,
    image: '/assets/items/royal-skywhale.webp',
    description: 'Soaring celestial whale carrying a floating island.',
  },
  {
    id: 'divine-gorillastein',
    name: 'DIVINE GORILLASTEIN',
    category: 'items',
    rarity: 'EPIC',
    stock: 5,
    image: '/assets/items/divine-gorillastein.webp',
    description: 'Charged teal giant pulsing with arcane lightning.',
  },
  {
    id: 'voidseer-pumpkin-egg',
    name: 'VOIDSEER PUMPKIN EGG',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 6,
    image: '/assets/items/voidseer-pumpkin-egg.webp',
    description: 'Horned violet egg wreathed in swirling dark flames.',
  },
  {
    id: 'octophant',
    name: 'OCTOPHANT',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 3,
    image: '/assets/items/octophant.webp',
    description: 'Rare cosmic elephant crowned with glowing nebula tentacles.',
  },
  {
    id: 'arch-angel',
    name: 'ARCH ANGEL',
    category: 'items',
    rarity: 'MYTHIC',
    stock: 1,
    image: '/assets/items/arch-angel.webp',
    description: 'Ultra-rare golden seraph with radiant feathered wings.',
  },
  {
    id: 'arch-angel-egg',
    name: 'ARCH ANGEL EGG',
    category: 'items',
    rarity: 'EPIC',
    stock: 5,
    image: '/assets/items/arch-angel-egg.webp',
    description: 'Halo-crowned gilded egg brimming with celestial light.',
  },
  {
    id: 'world-burner',
    name: 'WORLD BURNER',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 2,
    image: '/assets/items/world-burner.webp',
    description: 'Crimson-winged titan forged in volcanic fury.',
  },
  {
    id: 'holloween-egg',
    name: 'HALLOWEEN EGG',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 8,
    image: '/assets/items/holloween-egg.webp',
    description: 'Spooky glowing pumpkin egg tied with twisted vines.',
  },
  {
    id: 'bone-emperor',
    name: 'BONE EMPEROR',
    category: 'items',
    rarity: 'LEGENDARY',
    stock: 6,
    image: '/assets/items/bone-emperor.webp',
    description: 'Gilded skeletal sovereign wielding dark violet power.',
  },
  {
    id: 'world-burner-egg',
    name: 'WORLD BURNER EGG',
    category: 'items',
    rarity: 'COSMIC',
    stock: 5,
    image: '/assets/items/world-burner-egg.webp',
    description: 'Obsidian winged egg pulsing with an eclipse core.',
  },
  {
    id: 'skeleton-horse',
    name: 'SKELETON HORSE',
    category: 'items',
    rarity: 'COSMIC',
    stock: 2,
    image: '/assets/items/skeleton-horse.webp',
    description: 'Ember-maned cosmic steed ready for rapid escapes.',
  },
  {
    id: 'shattered-colossus',
    name: 'SHATTERED COLOSSUS',
    category: 'items',
    rarity: 'COSMIC',
    stock: 4,
    image: '/assets/items/shattered-colossus.webp',
    description: 'Towering amethyst titan fractured by void singularity energy.',
  },
  {
    id: 'shattered-drake',
    name: 'SHATTERED DRAKE',
    category: 'items',
    rarity: 'COSMIC',
    stock: 4,
    image: '/assets/items/shattered-drake.webp',
    description: 'Crystalline violet dragon soaring from the rift.',
  },
  {
    id: 'divine-unicorn',
    name: 'DIVINE UNICORN',
    category: 'items',
    rarity: 'SECRET',
    stock: 3,
    image: '/assets/items/divine-unicorn.webp',
    description: 'Secret-tier prismatic unicorn with a luminous rainbow mane.',
  },
  {
    id: 'nightflame',
    name: 'NIGHTFLAME',
    category: 'items',
    rarity: 'SECRET',
    stock: 4,
    image: '/assets/items/nightflame.webp',
    description: 'Four-armed shadow beast burning with cold starlight.',
  },
  {
    id: 'nightflame-egg',
    name: 'NIGHTFLAME EGG',
    category: 'items',
    rarity: 'SECRET',
    stock: 7,
    image: '/assets/items/nightflame-egg.webp',
    description: 'Winged ancient relic egg entwined with emerald ivy.',
  },
  {
    id: 'void-dragon',
    name: 'VOID DRAGON',
    category: 'items',
    rarity: 'MYTHIC',
    stock: 6,
    image: '/assets/items/void-dragon.webp',
    description: 'Midnight-winged mythic wyvern with neon magenta scales.',
  },
  {
    id: 'eternal-mosasaurus',
    name: 'ETERNAL MOSASAURUS',
    category: 'items',
    rarity: 'MYTHIC',
    stock: 3,
    image: '/assets/items/eternal-mosasaurus.webp',
    description: 'Deep-sea mythic leviathan with razor fins and glowing maw.',
  },
  {
    id: 'alien-trail',
    name: 'ALIEN TRAIL',
    category: 'items',
    rarity: 'RARE',
    stock: 9,
    image: '/assets/items/alien-trail.webp',
    description: 'Electric green and violet plasma trail for high-speed sprints.',
  },
  {
    id: 'moonbloom-trail',
    name: 'MOONBLOOM TRAIL',
    category: 'items',
    rarity: 'RARE',
    stock: 6,
    image: '/assets/items/moonbloom-trail.webp',
    description: 'Luminous cyan ribbon trail inspired by moonlit waves.',
  },
  {
    id: 'secret-trail',
    name: 'SECRET TRAIL',
    category: 'items',
    rarity: 'SECRET',
    stock: 2,
    image: '/assets/items/secret-trail.webp',
    description: 'Monochrome zebra-striped speed trail with ultra-low stock.',
  },
  {
    id: 'eternal-trail',
    name: 'ETERNAL TRAIL',
    category: 'items',
    rarity: 'EPIC',
    stock: 4,
    image: '/assets/items/eternal-trail.webp',
    description: 'Vibrant neon pink silk trail leaving a sleek afterglow.',
  },
  {
    id: 'devine-trail',
    name: 'DIVINE TRAIL',
    category: 'items',
    rarity: 'RARE',
    stock: 6,
    image: '/assets/items/devine-trail.webp',
    description: 'Full-spectrum rainbow trail gleaming across every run.',
  },
  {
    id: 'stars-x10',
    name: 'STARS X10',
    category: 'items',
    rarity: 'RARE',
    stock: 6,
    image: '/assets/items/stars-x10.webp',
    description: 'Pack of ten smiling golden stars for special store rewards.',
  },

  // -------------------- BOOSTS (6) --------------------
  {
    id: 'x2-growth',
    name: 'X2 GROWTH',
    category: 'boosts',
    rarity: 'BOOST',
    subtitle: 'Boost Active',
    image: '/assets/items/x2-growth.webp',
    description: 'Double egg hatching and pet growth pace during active sessions.',
  },
  {
    id: 'x2-money',
    name: 'X2 MONEY',
    category: 'boosts',
    rarity: 'BOOST',
    subtitle: 'Boost Active',
    image: '/assets/items/x2-money.webp',
    description: 'Double in-game cash earnings multiplier boost.',
  },
  {
    id: 'speed-500m',
    name: '+500M SPEED',
    category: 'boosts',
    rarity: 'SPEED',
    subtitle: 'Instant Reward',
    image: '/assets/items/speed-500m.webp',
    description: 'Massive 500M speed boost pack for outrunning guardians.',
  },
  {
    id: 'speed-1b',
    name: '+1B SPEED',
    category: 'boosts',
    rarity: 'SPEED',
    subtitle: 'Instant Reward',
    image: '/assets/items/speed-1b.webp',
    description: 'Chest containing a +1B sprint speed bonus.',
  },
  {
    id: 'cash-drop-4',
    name: '$4 CASH DROP',
    category: 'boosts',
    rarity: 'CASH',
    subtitle: 'Limited',
    image: '/assets/items/cash-drop-4.webp',
    description: 'Featured $4,000,000 in-game cash reward bag.',
  },
  {
    id: 'cash-drop-8',
    name: '$8 CASH DROP',
    category: 'boosts',
    rarity: 'CASH',
    subtitle: 'Limited',
    image: '/assets/items/cash-drop-8.webp',
    description: 'Featured $8,000,000 treasure chest cash drop.',
  },
];

/**
 * Centralized configuration for the two-step claim modal.
 * Leave nextStepUrl empty to show the saved local request summary on CONTINUE,
 * or set it to your verified destination URL (https://...).
 */
export const CLAIM_FLOW_CONFIG = {
  modalTitle: 'Steal An EGG Free Drop',
  step1Prompt: 'Enter your Roblox username to start your reward request.',
  securityNote: 'Secure connection • No password required.',
  step2Heading: 'REQUEST STATUS',
  step2Sublabel: 'Demo Mode • Local Username-Format Check',
  nextStepUrl: '',
};

