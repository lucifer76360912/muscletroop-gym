import exteriorImg from '../assets/gym/exterior.jpg';
import interiorPosingImg from '../assets/gym/interior-posing.jpg';
import legPressImg from '../assets/gym/leg-press.jpg';
import logoSignImg from '../assets/gym/logo-sign.jpg';
import posterImg from '../assets/gym/poster.jpg';

import aboutArenaImg from '../assets/editorial/about-arena.jpg';
import philosophyStrengthImg from '../assets/editorial/philosophy-strength.jpg';
import philosophyMuscleImg from '../assets/editorial/philosophy-muscle.jpg';
import philosophyDisciplineImg from '../assets/editorial/philosophy-discipline.jpg';
import motivationBwImg from '../assets/editorial/motivation-bw.jpg';

export interface OpeningHoursRow {
  days: string;
  morning: string;
  evening: string;
  isClosed?: boolean;
}

export interface MuscleGroupData {
  id:
    | 'chest'
    | 'shoulders'
    | 'biceps'
    | 'triceps'
    | 'back'
    | 'core'
    | 'quadriceps'
    | 'hamstrings'
    | 'calves';
  name: string;
  anatomicalRegion: string;
  view: 'front' | 'back';
  focus: string;
  trainingTip: string;
  exercises: string[];
}

export interface TrainingProgramItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
}

export interface FacilityItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  isVerifiedGymPhoto: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span: 'tall' | 'wide' | 'square';
}

export const gymConfig = {
  brand: {
    name: 'MUSCLETROOP GYM',
    shortName: 'MUSCLETROOP',
    monogram: 'MT',
    category: 'Gym / Fitness Centre',
    primaryTagline: 'BUILT NOT BORN.',
    secondaryTaglines: [
      'STRENGTH IS EARNED.',
      'YOUR GRIND. YOUR GLORY.',
      'BUILD THE STRONGER VERSION OF YOU.',
    ],
    copyright: '© 2026 MUSCLETROOP GYM. ALL RIGHTS RESERVED.',
  },

  location: {
    city: 'Kurali',
    state: 'Punjab',
    country: 'India',
    shortLocation: 'KURALI, PUNJAB',
    heroKicker: 'KURALI, PUNJAB | YOUR FITNESS JOURNEY STARTS HERE.',
    fullAddress:
      'Shop No. 130, Near Bus Stand, Opposite Khalsa School, Ward No. 7, Kurali, Punjab 140103, India.',
    floorNote: '2nd Floor, Near Bus Stand (Near SBI Bank), Opposite Khalsa School',
    coordinates: {
      lat: 30.8296938,
      lng: 76.5810664,
    },
    googleMapsUrl:
      'https://www.google.com/maps/place/Muscletroop+Gym/data=!4m7!3m6!1s0x390ffb84b9472c95:0xc49200a90f648e3!8m2!3d30.8296938!4d76.5810664!16s%2Fg%2F11p655p1yx',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=30.8296938,76.5810664+(MUSCLETROOP%20GYM)&hl=en&z=17&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=30.8296938,76.5810664',
  },

  contact: {
    phoneDisplay: '+91 75086 70205',
    phoneHref: 'tel:+917508670205',
    whatsappNumber: '917508670205',
    whatsappUrl: 'https://wa.me/917508670205',
  },

  verifiedListing: {
    googleRating: 4.8,
    totalReviews: 53,
    openingHours: [
      {
        days: 'Monday – Saturday',
        morning: '5:00 AM – 11:00 AM',
        evening: '4:00 PM – 9:00 PM',
      },
      {
        days: 'Sunday',
        morning: 'Closed',
        evening: 'Closed',
        isClosed: true,
      },
    ] as OpeningHoursRow[],
    socials: [
      {
        label: 'Instagram (@muscletroopgym)',
        handle: '@muscletroopgym',
        url: 'https://www.instagram.com/muscletroopgym/',
      },
      {
        label: 'Coach Vishal Parmar (@vp_vishal)',
        handle: '@vp_vishal',
        url: 'https://www.instagram.com/vp_vishal/',
      },
    ],
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Training', href: '#training' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    headlineLines: ['MUSCLE', 'TROOP.'],
    subHeadlineLines: ['BUILT', 'NOT BORN.'],
    supportingText:
      'Strength is not given. It is earned through discipline, consistency and every rep you complete.',
    primaryCta: 'START YOUR JOURNEY',
    secondaryCta: 'EXPLORE THE GYM',
  },

  philosophy: [
    {
      number: '01',
      title: 'BUILD STRENGTH',
      subtitle: 'Progressive Resistance',
      description:
        'Structured compound lifts, controlled mechanical tension, and measurable progression across barbells, racks, and plate-loaded stations.',
    },
    {
      number: '02',
      title: 'BUILD MUSCLE',
      subtitle: 'Targeted Hypertrophy',
      description:
        'Focused hypertrophy training built around clean movement mechanics, balanced volume, and purposeful isolation for lasting physique development.',
    },
    {
      number: '03',
      title: 'BUILD DISCIPLINE',
      subtitle: 'Daily Consistency',
      description:
        '1% daily improvement. Showing up every morning or evening session, locking in your nutrition habits, and honoring the work.',
    },
  ],

  // Verified services from Muscletroop Gym's official Google Maps poster
  trainingPrograms: [
    {
      id: 'muscle-building',
      code: '01',
      title: 'Muscle Building',
      subtitle: 'Hypertrophy & Volume',
      description:
        'Structured hypertrophy splits targeting balanced upper and lower-body development with progressive overload.',
      focusPoints: ['Progressive Overload', 'Compound + Isolation Splits', 'Form & Tempo'],
    },
    {
      id: 'strength-training',
      code: '02',
      title: 'Strength Training',
      subtitle: 'Foundational Power',
      description:
        'Heavy barbell, bench, squat, and leg-press progression designed to build raw functional strength and joint stability.',
      focusPoints: ['Barbell & Free Weights', 'Plate-Loaded Progression', 'Core Bracing'],
    },
    {
      id: 'fat-loss',
      code: '03',
      title: 'Fat Loss & Weight Management',
      subtitle: 'Body Recomposition',
      description:
        'High-effort resistance work paired with sustainable conditioning and practical nutrition habits to support healthy weight loss or gain.',
      focusPoints: ['Weight Loss & Weight Gain', 'Resistance + Conditioning', 'Habit Guidance'],
    },
    {
      id: 'personal-training',
      code: '04',
      title: 'Personal Training',
      subtitle: '1-on-1 Coaching',
      description:
        'Dedicated floor supervision, technique refinement, and tailored training guidance aligned with your goals and schedule.',
      focusPoints: ['Guided Technique', 'Structured Splits', 'Accountability'],
    },
    {
      id: 'competition-prep',
      code: '05',
      title: 'Bodybuilding Competition Prep',
      subtitle: 'Stage Conditioning',
      description:
        'Focused physique sculpting, symmetry refinement, and disciplined conditioning for competitive bodybuilding athletes.',
      focusPoints: ['Symmetry & Proportion', 'Posing Floor & Mirrors', 'Peak Conditioning'],
    },
  ] as TrainingProgramItem[],

  // Verified photographs from the Muscletroop Gym Google Maps listing
  verifiedGymPhotos: {
    exterior: exteriorImg,
    interiorPosing: interiorPosingImg,
    legPress: legPressImg,
    logoSign: logoSignImg,
    poster: posterImg,
  },

  // Atmospheric dark editorial campaign visuals (not represented as interior photos of the gym)
  editorialPhotos: {
    aboutArena: aboutArenaImg,
    philosophyStrength: philosophyStrengthImg,
    philosophyMuscle: philosophyMuscleImg,
    philosophyDiscipline: philosophyDisciplineImg,
    motivationBw: motivationBwImg,
  },

  facilitiesShowcase: [
    {
      id: 'plate-loaded',
      category: 'STRENGTH MACHINES',
      title: 'Plate-Loaded & Leg Press Stations',
      description:
        'Heavy-duty Fitmann angled leg press and plate-loaded lower-body stations built for serious progressive overload.',
      image: legPressImg,
      alt: 'Athlete training on the Fitmann angled leg press machine inside Muscletroop Gym Kurali',
      isVerifiedGymPhoto: true,
    },
    {
      id: 'free-weights',
      category: 'FREE WEIGHTS & CABLES',
      title: 'Cable Towers, Racks & Olympic Plates',
      description:
        'Dedicated barbell racks, cable crossover stacks, benches, and Olympic weight plates arranged across a clean workout floor.',
      image: interiorPosingImg,
      alt: 'Muscletroop Gym training floor with cable towers, weight racks, benches, and mirrors',
      isVerifiedGymPhoto: true,
    },
    {
      id: 'kurali-hub',
      category: 'KURALI LOCATION',
      title: 'Shop No. 130, Opposite Khalsa School',
      description:
        'Conveniently situated on the 2nd Floor near Kurali Bus Stand & SBI Bank with dedicated morning and evening training slots.',
      image: exteriorImg,
      alt: 'Muscletroop Gym exterior signboard near Bus Stand, Opposite Khalsa School, Kurali',
      isVerifiedGymPhoto: true,
    },
    {
      id: 'coaching-culture',
      category: 'TRAINING SERVICES',
      title: 'Strength, Fat Loss & Competition Prep',
      description:
        'Guidance across muscle gain, weight management, personal training, and competitive bodybuilding preparation.',
      image: posterImg,
      alt: 'Muscletroop Gym verified services poster showing strength training, muscle gain, fat loss, and competition prep',
      isVerifiedGymPhoto: true,
    },
  ] as FacilityItem[],

  galleryPhotos: [
    {
      id: 'g-legpress',
      src: legPressImg,
      alt: 'Leg press training in front of the 1% Daily Improvement mural at Muscletroop Gym',
      caption: 'Fitmann Angled Leg Press & Barbell Rack',
      category: 'Equipment',
      span: 'tall',
    },
    {
      id: 'g-floor',
      src: interiorPosingImg,
      alt: 'Inside Muscletroop Gym workout floor showing cable machines, racks, and posing mirrors',
      caption: 'Main Strength & Cable Floor',
      category: 'Training Floor',
      span: 'tall',
    },
    {
      id: 'g-exterior',
      src: exteriorImg,
      alt: 'Muscletroop Gym building facade near Bus Stand, Opposite Khalsa School in Kurali',
      caption: 'Near Bus Stand, Opp. Khalsa School, Kurali',
      category: 'Exterior',
      span: 'wide',
    },
    {
      id: 'g-poster',
      src: posterImg,
      alt: 'Muscletroop Gym verified training services and championship showcase',
      caption: 'Personal Training & Competition Prep',
      category: 'Programs',
      span: 'square',
    },
    {
      id: 'g-logo',
      src: logoSignImg,
      alt: 'Muscletroop Gym emblem wall sign inside the facility',
      caption: 'Muscletroop Gym Emblem',
      category: 'Identity',
      span: 'wide',
    },
  ] as GalleryPhoto[],

  muscleExplorer: [
    {
      id: 'chest',
      name: 'CHEST',
      anatomicalRegion: 'Pectoralis Major & Minor',
      view: 'front',
      focus: 'Upper, mid, and lower pectoral strength and pressing power.',
      trainingTip:
        'Control the eccentric lowering phase for 2–3 seconds and drive through a full range of motion without bouncing at the bottom.',
      exercises: ['Flat Barbell Bench Press', 'Incline Dumbbell Press', 'Cable Chest Fly'],
    },
    {
      id: 'shoulders',
      name: 'SHOULDERS',
      anatomicalRegion: 'Anterior, Lateral & Rear Deltoids',
      view: 'front',
      focus: 'Overhead stability, capped lateral width, and balanced rear-delt posture.',
      trainingTip:
        'Lead lateral raises with your elbows slightly ahead of your torso and avoid swinging momentum on heavy sets.',
      exercises: ['Overhead Barbell / Dumbbell Press', 'Dumbbell Lateral Raises', 'Cable Face Pulls'],
    },
    {
      id: 'biceps',
      name: 'BICEPS',
      anatomicalRegion: 'Biceps Brachii & Brachialis',
      view: 'front',
      focus: 'Elbow flexion strength, arm peak, and controlled supination.',
      trainingTip:
        'Keep your upper arms pinned steady at your sides and focus on full contraction at the top and full stretch at the bottom.',
      exercises: ['Standing Barbell Curl', 'Incline Dumbbell Curl', 'Hammer Curl'],
    },
    {
      id: 'core',
      name: 'CORE',
      anatomicalRegion: 'Rectus Abdominis & Obliques',
      view: 'front',
      focus: 'Spinal bracing under heavy lifts, trunk stability, and midsection control.',
      trainingTip:
        'Exhale firmly during trunk flexion and brace your ribs down toward your pelvis rather than pulling on your neck.',
      exercises: ['Hanging Leg Raises', 'Cable Crunch', 'Weighted Plank'],
    },
    {
      id: 'quadriceps',
      name: 'QUADRICEPS',
      anatomicalRegion: 'Rectus Femoris & Vastus Group',
      view: 'front',
      focus: 'Knee extension power, squat depth, and lower-body mass.',
      trainingTip:
        'Drive evenly through your mid-foot and keep knees tracking smoothly in line with your toes on squats and leg presses.',
      exercises: ['Barbell Back Squat', 'Angled Leg Press', 'Leg Extension'],
    },
    {
      id: 'back',
      name: 'BACK',
      anatomicalRegion: 'Latissimus Dorsi, Rhomboids & Traps',
      view: 'back',
      focus: 'V-taper width, mid-back thickness, and strong pulling posture.',
      trainingTip:
        'Initiate pulls by depressing and retracting your shoulder blades before bending the elbows.',
      exercises: ['Lat Pulldown', 'Bent-Over Barbell Row', 'Seated Cable Row'],
    },
    {
      id: 'triceps',
      name: 'TRICEPS',
      anatomicalRegion: 'Long, Lateral & Medial Heads',
      view: 'back',
      focus: 'Upper-arm thickness and strong bench/overhead lockout power.',
      trainingTip:
        'Include overhead extensions to stretch the long head alongside heavy pressdowns for complete triceps development.',
      exercises: ['Rope Cable Pushdown', 'Overhead Dumbbell Extension', 'Close-Grip Bench Press'],
    },
    {
      id: 'hamstrings',
      name: 'HAMSTRINGS',
      anatomicalRegion: 'Biceps Femoris & Semitendinosus',
      view: 'back',
      focus: 'Posterior-chain hinge power, sprint acceleration, and knee stability.',
      trainingTip:
        'Push your hips straight back with a slight knee bend during RDLs until you feel a deep stretch without rounding your lower back.',
      exercises: ['Romanian Deadlift', 'Seated / Lying Leg Curl', 'Good Mornings'],
    },
    {
      id: 'calves',
      name: 'CALVES',
      anatomicalRegion: 'Gastrocnemius & Soleus',
      view: 'back',
      focus: 'Ankle stability, explosive push-off, and lower-leg symmetry.',
      trainingTip:
        'Pause for a full 1–2 seconds in the stretched bottom position on every rep to take elastic bounce out of the Achilles tendon.',
      exercises: ['Standing Calf Raise', 'Seated Calf Raise', 'Leg Press Calf Press'],
    },
  ] as MuscleGroupData[],

  membershipForm: {
    goals: [
      'Muscle Building',
      'Strength Training',
      'General Fitness',
      'Weight Management',
      'Other',
    ],
    preferredTimes: ['Morning', 'Evening', 'Flexible'],
  },
} as const;
