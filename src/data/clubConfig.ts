export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceCard {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
  targetSection: string;
}

export interface FacilityShowcaseItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  span: 'hero' | 'tall' | 'wide' | 'square';
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface ProgramItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  goalValue: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  layout: 'landscape' | 'portrait' | 'wide';
}

export const clubConfig = {
  brand: {
    name: 'OCTANE WELLNESS CLUB',
    shortName: 'OCTANE',
    subtitle: 'WELLNESS CLUB',
    branch: 'Sector 17, Chandigarh',
    motto: "DON'T STOP HUSTLING.",
    coreMessage: 'Your Lifestyle, Upgraded.',
    footerStatement: 'FOR THE HUSTLERS. FOR THE DREAMERS. FOR THE UNSTOPPABLE.',
    copyright: '© 2026 Octane Wellness Club. All rights reserved.',
  },

  location: {
    city: 'Chandigarh',
    sector: 'Sector 17',
    fullAddress: 'SCO 73–79, Shopping Plaza, 17D, Sector 17, Chandigarh, 160017, India',
    addressLines: [
      'OCTANE WELLNESS CLUB',
      'SCO 73–79, Shopping Plaza,',
      '17D, Sector 17, Chandigarh,',
      '160017, India',
    ],
    coordinates: {
      lat: 30.7410961,
      lng: 76.7820211,
    },
    googleMapsUrl:
      'https://www.google.com/maps/place/Octane+Wellness+Club+Sector+17/data=!4m7!3m6!1s0x390fed47cd0b326b:0x505cbe81872e1df0!8m2!3d30.7410961!4d76.7820211',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=30.7410961,76.7820211+(Octane%20Wellness%20Club%20Sector%2017)&hl=en&z=17&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=30.7410961,76.7820211',
  },

  contact: {
    phoneDisplay: '+91 72680 90909',
    phoneHref: 'tel:+917268090909',
    whatsappNumber: '917268090909',
    whatsappUrl: 'https://wa.me/917268090909',
  },

  socials: [
    {
      label: 'Instagram (@theoctanefitness)',
      handle: '@theoctanefitness',
      url: 'https://www.instagram.com/theoctanefitness/',
    },
    {
      label: 'Official Brand Website',
      handle: 'theoctanefitness.com',
      url: 'https://theoctanefitness.com/',
    },
  ],

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'The Club', href: '#the-club' },
    { label: 'Experience', href: '#experience' },
    { label: 'Training', href: '#training' },
    { label: 'Wellness', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],

  media: {
    heroVideo: '/videos/octane-hero.mp4',
    trainingVideo: '/videos/octane-training.mp4',
    heroPoster: '/images/hero-poster.jpg',
    clubInterior: '/images/club-interior.jpg',
    strengthTraining: '/images/strength-training.jpg',
    groupFitness: '/images/group-fitness.jpg',
    wellness: '/images/wellness.jpg',
    functional: '/images/functional.jpg',
    weights: '/images/weights.jpg',
    cardio: '/images/cardio.jpg',
    studioArchitecture: '/images/studio-architecture.jpg',
    clubCommunity: '/images/club-community.jpg',
  },

  hero: {
    kicker: 'OCTANE WELLNESS CLUB | SECTOR 17',
    headlineLine1: 'BUILT FOR',
    headlineLine2: 'THE RELENTLESS.',
    supportingText:
      'More than a workout. A lifestyle designed around performance, ambition, and unstoppable energy.',
    primaryCta: 'JOIN THE CLUB',
    secondaryCta: 'EXPLORE THE EXPERIENCE',
    bottomLabel: "DON'T STOP HUSTLING.",
  },

  brandIntro: {
    eyebrow: '01 · THE CLUB',
    headline: 'THIS IS MORE THAN FITNESS.',
    floatingLabel: 'THE OCTANE EXPERIENCE',
    copy: 'Octane is built for individuals who expect more from their fitness journey. A place where design, discipline, training, and wellness come together to create an elevated experience.',
    cta: 'DISCOVER OCTANE',
    principles: [
      { code: '01', label: 'PERFORMANCE' },
      { code: '02', label: 'PRECISION' },
      { code: '03', label: 'COMMUNITY' },
    ],
  },

  experience: {
    eyebrow: '02 · THE OCTANE EXPERIENCE',
    headline: 'ONE CLUB. MULTIPLE DIMENSIONS OF WELLNESS.',
    cards: [
      {
        id: 'performance-training',
        index: '01',
        title: 'PERFORMANCE TRAINING',
        tagline: 'Strength & Athletic Precision',
        description:
          'Train with purpose in an environment built to support consistency and performance.',
        image: '/images/strength-training.jpg',
        alt: 'Athlete preparing for a barbell lift on a performance training floor',
        targetSection: '#training',
      },
      {
        id: 'group-fitness',
        index: '02',
        title: 'GROUP FITNESS',
        tagline: 'Collective Momentum',
        description:
          'Bring energy, motivation, and community into your fitness routine.',
        image: '/images/group-fitness.jpg',
        alt: 'Members performing synchronized group floor training in a sunlit studio',
        targetSection: '#training',
      },
      {
        id: 'recovery-wellness',
        index: '03',
        title: 'RECOVERY & WELLNESS',
        tagline: 'Restorative Architecture',
        description: 'Explore the wellness side of your fitness journey.',
        image: '/images/studio-architecture.jpg',
        alt: 'Minimalist sunlit wellness and mobility studio with warm oak and calm lighting',
        targetSection: '#facilities',
      },
      {
        id: 'lifestyle-community',
        index: '04',
        title: 'LIFESTYLE & COMMUNITY',
        tagline: 'Driven Culture',
        description:
          'More than a place to train. A community built around an active lifestyle.',
        image: '/images/club-community.jpg',
        alt: 'Members and trainer conversing inside a luxury modern wellness club lounge',
        targetSection: '#membership',
      },
    ] as ExperienceCard[],
  },

  facilities: {
    eyebrow: '03 · ENVIRONMENT & ZONES',
    headline: 'EVERY DETAIL. DESIGNED TO PERFORM.',
    note: 'Editorial visual atmosphere representing Octane training, movement, and wellness disciplines.',
    items: [
      {
        id: 'club-interiors',
        category: 'CLUB INTERIORS',
        title: 'ARCHITECTURAL TRAINING FLOOR',
        description:
          'Clean spatial flow, balanced lighting, and dedicated zones built for uninterrupted focus.',
        image: '/images/club-interior.jpg',
        alt: 'Bright minimalist gym interior with indoor cycling stations and strength racks',
        span: 'hero',
      },
      {
        id: 'strength-zone',
        category: 'STRENGTH TRAINING',
        title: 'FREE WEIGHTS & BARBELL BAY',
        description:
          'Precision dumbbells, racks, and progressive resistance stations engineered for daily discipline.',
        image: '/images/hero-poster.jpg',
        alt: 'Row of commercial dumbbells in a bright modern fitness club',
        span: 'square',
      },
      {
        id: 'cardio-zone',
        category: 'CARDIO TRAINING',
        title: 'ENDURANCE & CONDITIONING',
        description:
          'Commercial-grade treadmills and rowing ergometers aligned for aerobic capacity and stamina.',
        image: '/images/cardio.jpg',
        alt: 'Sleek treadmills and rowing machines beside floor-to-ceiling windows',
        span: 'square',
      },
      {
        id: 'functional-zone',
        category: 'FUNCTIONAL TRAINING',
        title: 'ATHLETIC MOVEMENT & CORE',
        description:
          'Open movement space tailored for mobility, bodyweight control, and rotational power.',
        image: '/images/functional.jpg',
        alt: 'Athlete performing core conditioning in a sunlit studio',
        span: 'wide',
      },
      {
        id: 'wellness-yoga',
        category: 'YOGA & RECOVERY SPACES',
        title: 'MINDFULNESS & RESTORATION',
        description:
          'Calm architectural spaces designed to support breathwork, flexibility, and post-session recovery.',
        image: '/images/studio-architecture.jpg',
        alt: 'Calm luxury yoga and wellness studio with mats and warm natural light',
        span: 'tall',
      },
    ] as FacilityShowcaseItem[],
  },

  philosophy: {
    eyebrow: '04 · FITNESS PHILOSOPHY',
    headline: "DON'T STOP. DON'T SETTLE.",
    supportingCopy:
      "Progress isn't created in a single workout. It is built through consistency, discipline, and the decision to keep moving forward.",
    principles: [
      {
        number: '01',
        title: 'SHOW UP.',
        detail: 'Every breakthrough begins with presence and unbreakable daily routine.',
      },
      {
        number: '02',
        title: 'PUSH YOUR LIMITS.',
        detail: 'Controlled effort, deliberate progression, and standards that rise each week.',
      },
      {
        number: '03',
        title: 'KEEP EVOLVING.',
        detail: 'Strength, endurance, and recovery aligned for a lifestyle that lasts.',
      },
    ] as PhilosophyPrinciple[],
  },

  programs: {
    eyebrow: '05 · TRAINING & PROGRAMS',
    headline: 'FIND YOUR WAY TO STRONGER.',
    subtext:
      'Explore structured training modalities designed around strength, stamina, mobility, and total wellness.',
    items: [
      {
        id: 'strength-conditioning',
        code: '01',
        title: 'STRENGTH & CONDITIONING',
        subtitle: 'Foundational Power',
        description:
          'Progressive resistance training combining compound movements and structured conditioning to build durable strength.',
        image: '/images/strength-training.jpg',
        alt: 'Athlete setting up for a heavy barbell deadlift',
        goalValue: 'Strength Training',
      },
      {
        id: 'personal-training',
        code: '02',
        title: 'PERSONAL TRAINING',
        subtitle: 'Tailored Guidance',
        description:
          'Individualized coaching support focused on clean movement mechanics, goal alignment, and consistent progression.',
        image: '/images/club-community.jpg',
        alt: 'Trainer consulting with club members in a modern fitness lounge',
        goalValue: 'Performance Training',
      },
      {
        id: 'cardio-endurance',
        code: '03',
        title: 'CARDIO & ENDURANCE',
        subtitle: 'Aerobic Capacity',
        description:
          'Heart-rate and pacing work across treadmills, bikes, and rowers to elevate stamina and metabolic conditioning.',
        image: '/images/cardio.jpg',
        alt: 'Runner training on commercial treadmills in a sunlit studio',
        goalValue: 'Weight Loss',
      },
      {
        id: 'functional-fitness',
        code: '04',
        title: 'FUNCTIONAL FITNESS',
        subtitle: 'Multi-Planar Control',
        description:
          'Dynamic full-body movement patterns targeting balance, core bracing, athletic agility, and everyday resilience.',
        image: '/images/functional.jpg',
        alt: 'Athlete performing core and functional mat work',
        goalValue: 'General Fitness',
      },
      {
        id: 'group-fitness-prog',
        code: '05',
        title: 'GROUP FITNESS',
        subtitle: 'Shared Intensity',
        description:
          'High-energy collective sessions built to spark accountability, rhythm, and steady momentum.',
        image: '/images/group-fitness.jpg',
        alt: 'Group fitness workout class inside a bright studio',
        goalValue: 'General Fitness',
      },
      {
        id: 'mobility-flexibility',
        code: '06',
        title: 'MOBILITY & FLEXIBILITY',
        subtitle: 'Joint Longevity',
        description:
          'Guided stretching, yoga-inspired flow, and active recovery sessions to keep your body moving freely.',
        image: '/images/wellness.jpg',
        alt: 'Outdoor-lit flexibility and yoga lunge stretch at dusk',
        goalValue: 'Wellness',
      },
    ] as ProgramItem[],
  },

  gallery: {
    eyebrow: '06 · THE CLUB GALLERY',
    headline: 'INSIDE THE OCTANE WORLD.',
    subtext:
      'Editorial lifestyle imagery capturing movement, architecture, equipment, and recovery.',
    photos: [
      {
        id: 'gal-1',
        src: '/images/hero-poster.jpg',
        alt: 'Precision dumbbell rack and bright modern training floor',
        caption: 'Precision Free Weights & Performance Floor',
        category: 'Equipment',
        layout: 'landscape',
      },
      {
        id: 'gal-2',
        src: '/images/weights.jpg',
        alt: 'Athlete performing strict pull-ups in monochrome contrast',
        caption: 'Upper-Body Discipline & Pull-Up Rig',
        category: 'Strength',
        layout: 'portrait',
      },
      {
        id: 'gal-3',
        src: '/images/studio-architecture.jpg',
        alt: 'Minimalist white and oak yoga and wellness studio',
        caption: 'Mind-Body Studio & Recovery Environment',
        category: 'Wellness',
        layout: 'landscape',
      },
      {
        id: 'gal-4',
        src: '/images/club-interior.jpg',
        alt: 'Bright architectural club floor with spin bikes and racks',
        caption: 'Light-Filled Endurance & Squat Bay',
        category: 'Club Interior',
        layout: 'landscape',
      },
      {
        id: 'gal-5',
        src: '/images/club-community.jpg',
        alt: 'Members and trainer inside a warm architectural lounge',
        caption: 'Lounge & Membership Consultation',
        category: 'Community',
        layout: 'wide',
      },
      {
        id: 'gal-6',
        src: '/images/cardio.jpg',
        alt: 'Row of black treadmills and rowers against sunlit glass',
        caption: 'Cardio Line & Conditioning Studio',
        category: 'Cardio',
        layout: 'landscape',
      },
    ] as GalleryItem[],
  },

  membership: {
    eyebrow: '07 · MEMBERSHIP ENQUIRY',
    headline: 'YOUR NEXT LEVEL STARTS HERE.',
    copy: 'Ready to experience Octane? Connect with our team and explore the membership experience.',
    goals: [
      'Muscle Building',
      'Weight Loss',
      'Strength Training',
      'General Fitness',
      'Performance Training',
      'Wellness',
      'Other',
    ],
    preferredTimes: ['Morning', 'Evening', 'Flexible'],
    primaryCta: 'REQUEST MEMBERSHIP INFORMATION',
    visitCta: 'ASK ABOUT A CLUB VISIT',
  },

  finalCta: {
    headline: 'THE HUSTLE NEVER STOPS.',
    supportingText: 'Step into an environment designed to move you forward.',
    cta: 'EXPERIENCE OCTANE',
  },
} as const;
