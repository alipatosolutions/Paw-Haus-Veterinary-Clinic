export const clinic = {
  name: 'Paw Haus Veterinary Clinic',
  shortName: 'Paw Haus',
  acronym: 'PHVC',
  formerName: 'Bubble Berry Veterinary Clinic',
  tagline: 'Compassion in every care. Family in every pet.',
  motto: 'Care. Comfort. Compassion.',
  heroTitleLine1: 'Gentle care',
  heroTitleLine2: 'for pets & exotics',
  heroSubtitle:
    'Thoughtful, board-certified veterinary medicine for dogs, cats, birds, reptiles, and small mammals — open 24/7 in Makati.',
  facebookUrl: 'https://www.facebook.com/pawhausmakati',
  messengerUrl: 'https://www.facebook.com/messages/t/pawhausmakati/',
  ratingPercent: '96%',
  reviewCount: '33+',
  followers: '5.3K',
  languages: ['English', 'Tagalog', 'Chinese', 'Thai', 'Bisaya'],
  accreditations: [
    { code: 'BAI', label: 'Bureau of Animal Industry' },
    { code: 'PDEA', label: 'Philippine Drug Enforcement Agency' },
    { code: 'PRC', label: 'Licensed Board-Certified Vets' },
  ],
  serviceAreas: [
    'Makati',
    'Manila',
    'Mandaluyong',
    'Pasay',
    'Pasig',
    'Taguig',
    'Quezon City',
    'Muntinlupa',
  ],
  stats: [
    { value: '24/7', label: 'Makati\nopen hours' },
    { value: '96%', label: 'client\nrecommended' },
    { value: '5+', label: 'languages\nspoken' },
  ],
  branches: [
    {
      id: 'makati',
      name: 'Makati Branch',
      badge: 'Main Clinic · Open 24/7',
      address:
        'GF, Argo 11 Bldg., 4740 Salamanca Cor. Eduque St., Brgy. Poblacion, Makati City, 1210',
      mobile: '+63 966 075 3775',
      mobileHref: 'tel:+639660753775',
      landline: '(02) 8830 4021',
      landlineHref: 'tel:+63288304021',
      email: 'phvcmakati@gmail.com',
      hours: 'Open 24 Hours Daily (Urgent & Confinement Ready)',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=14.56522,121.02924',
      coordinates: { lat: 14.56522, lng: 121.02924 },
      highlights: ['24/7 Urgent Care & Confinement', 'Digital X-Ray & In-House Lab', 'Exotic & Wildlife Medicine'],
    },
    {
      id: 'malate',
      name: 'Malate Branch',
      badge: 'Manila Sister Clinic',
      address:
        'GF, Commercial 1, Wynn Plaza, #1674 Leon Guinto Cor. Malvar & Agoncillo St., Brgy. 694, Malate, Manila 1004',
      mobile: '+63 981 598 6666',
      mobileHref: 'tel:+639815986666',
      landline: null,
      landlineHref: null,
      email: 'bbfyvc18@gmail.com',
      hours: 'Daily Clinic Hours — Message on Facebook to confirm walk-in slots',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Wynn+Plaza+1674+Leon+Guinto+Malate+Manila',
      coordinates: { lat: 14.5736, lng: 120.9901 },
      highlights: ['Consultations & Vaccinations', 'Preventive & Exotic Care', 'On-Site Pet Pharmacy'],
    },
  ],
};

export const featuredServices = [
  {
    id: 'consultations',
    title: 'Consultations & Vaccines',
    subtitle: 'Preventive exams, vaccinations, parasite control & dental checks.',
    image: '/images/pomeranian-rattan.jpg',
    imageAlt: 'Happy cream Pomeranian standing on a woven rattan chair at Paw Haus clinic',
    featured: false,
    layout: 'top-left',
    details: [
      'Comprehensive nose-to-tail physical exams for dogs, cats & exotics',
      'Core & lifestyle vaccinations plus flea, tick, and deworming programs',
      'Eye, ear, skin, dental evaluations & tailored nutrition advice',
      'Local pet travel health certificate assessments',
    ],
  },
  {
    id: 'exotic-care',
    title: 'Exotic Pet Medicine',
    subtitle: 'Specialized care & surgery for birds, reptiles, hedgehogs & small mammals.',
    image: '/images/exotic-guinea-pig-exam.jpg',
    imageAlt: 'Veterinarian performing a gentle stethoscope check on a tri-color guinea pig',
    featured: true,
    layout: 'top-center',
    details: [
      'Experienced handling for birds, cockatiels, turtles, snakes & lizards',
      'Dedicated diagnostics for guinea pigs, rabbits, hedgehogs & hamsters',
      'Exotic soft-tissue surgery, husbandry guidance & nutritional medicine',
      'Calm low-stress exams tailored to sensitive wildlife & exotic companions',
    ],
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics & Digital X‑Ray',
    subtitle: 'In-house CBC, 14-parameter blood chemistry, portable ultrasound & imaging.',
    image: '/images/xray-hedgehog.jpg',
    imageAlt: 'Two Paw Haus veterinarians in protective gear positioning an African pygmy hedgehog for a digital X-ray',
    featured: false,
    layout: 'tall-right',
    details: [
      'Whole-body digital X-ray imaging for dogs, cats & tiny exotic patients',
      'Rapid in-house CBC & 14-parameter blood chemistry panels',
      'Portable CHISON ultrasound diagnostics in-clinic or at home',
      'Fecal parasite screening, ear swabs & microscopic cytology',
    ],
  },
  {
    id: 'surgery-confinement',
    title: 'Surgery & 24/7 Confinement',
    subtitle: 'Safe surgical procedures, IV fluid therapy & spotless stainless monitoring wards.',
    image: '/images/confinement-iv.jpg',
    imageAlt: 'Small white dog resting comfortably on IV fluid therapy in a clean stainless-steel confinement ward',
    featured: false,
    layout: 'wide-bottom',
    details: [
      'Safe soft-tissue & routine surgeries with modern anesthesia monitoring',
      'Around-the-clock IV fluid therapy and vital-signs observation',
      'Sanitized, odor-free stainless-steel confinement suites',
      'Urgent & emergency stabilization whenever your pet needs help',
    ],
  },
];

export const additionalServices = [
  {
    title: 'Home Service Vet Visits',
    description:
      'Stress-free house calls across Metro Manila — complete with consultations, vaccinations, and portable ultrasound.',
    icon: 'home',
  },
  {
    title: 'On-Site Vet Pharmacy',
    description:
      'Convenient, vet-prescribed medications, supplements, and recovery diets ready right after your consultation.',
    icon: 'pharmacy',
  },
  {
    title: 'Cozy Cat Boarding',
    description:
      'Clean, quiet, cat-friendly boarding spaces with climbing hammocks and daily monitoring by our clinic staff.',
    icon: 'cat',
  },
  {
    title: 'Pet Travel Certificates',
    description:
      'Thorough pre-travel health assessments and documentation for safe domestic trips with your companion.',
    icon: 'travel',
  },
];

export const trustPillars = [
  {
    title: 'Fair, clear pricing',
    description: 'Honest, upfront rates with no surprise add-ons.',
    icon: 'tag',
  },
  {
    title: 'Board-certified vets',
    description: 'PRC-licensed, BAI & PDEA accredited pros.',
    icon: 'award',
  },
  {
    title: 'Calm-first handling',
    description: 'Patient, gentle care — even for spicy cats & exotics.',
    icon: 'heart',
  },
  {
    title: 'Spotless, sterile rooms',
    description: 'Clean, fresh-smelling spaces & sanitized gear.',
    icon: 'shield',
  },
];

export const wellnessPackage = {
  badge: 'Clinic Special · Walk-In Weekdays 11 AM – 5 PM',
  title: 'Complete Pet Check Package',
  price: '₱1,500',
  note: 'All-in preventive health check for peace of mind',
  items: [
    'Full veterinary consultation & physical exam',
    'Complete Blood Count (CBC)',
    '14-Parameter Blood Chemistry panel',
    'Whole-body digital X-ray',
    'Eye, ear, skin & dental check',
    'Fecal parasite examination',
    'Personalized nutrition & wellness advice',
  ],
};

export const galleryItems = [
  {
    image: '/video/sphynx-checkup.jpg',
    video: '/video/sphynx-checkup.mp4',
    caption: 'Calm, hands-on check-up for a sphynx cat',
    category: 'Dogs & Cats',
  },
  {
    image: '/images/samoyed-handler.jpg',
    caption: 'Relaxed lounge wait for a fluffy Samoyed',
    category: 'Dogs & Cats',
  },
  {
    image: '/images/home-service-vets.jpg',
    caption: 'Our vets during a calm home-service visit',
    category: 'Home Service',
  },
  {
    image: '/images/pomeranian-sofa.jpg',
    caption: 'Warm, homey rattan lounge in Makati',
    category: 'Clinic Space',
  },
  {
    image: '/images/xray-room-vet.jpg',
    caption: 'Precision digital radiology for every size',
    category: 'Diagnostics',
  },
  {
    image: '/images/vet-goat-indoor.jpg',
    caption: 'Gentle care for farm & specialty patients too',
    category: 'All Species',
  },
];

export const reviews = [
  {
    name: 'Yssabelle Calanog',
    pet: 'Cat Parent (Kyomi)',
    date: 'Verified Facebook Review',
    quote:
      "We've been clients of Paw Haus since the Bubble Berry days, and we're always happy to come back. Our cat, Kyomi, is definitely a spicy one, but not once have I ever felt that she was labeled or treated differently. From the staff to Dr. Cid, you can really feel how genuine their care is, regardless of the animal or breed.",
  },
  {
    name: 'Julius Lee',
    pet: 'Exotic & Companion Pet Parent',
    date: 'Verified Facebook Review',
    quote:
      'Magandang karanasan sa PHVC - Makati. Malinis at maayos ang klinika, maingat ang pagpapanatili ng kalinisan sa bawat silid at kagamitan. Propesyonal, magalang, at malinaw ang komunikasyon nila tungkol sa kondisyon at paggamot. Tumatanggap sila ng mga exotic patients at may kakayahan ang staff sa iba’t ibang uri ng hayop.',
  },
  {
    name: 'Yza Cunanan',
    pet: 'Fur Parent',
    date: 'Verified Facebook Review',
    quote:
      'The staff and the veterinarian were very accommodating! They examined my furbaby thoroughly and even did the test twice to confirm, which most clinics would charge extra for. The veterinarian really took the time to explain every single detail to us.',
  },
  {
    name: 'Franchesca Angeline Fernandez',
    pet: 'Pet Parent',
    date: 'Verified Facebook Review',
    quote:
      'They are very caring at mabait. Also, it is very affordable. I usually go to vets na umiiyak wallet ko. Found the perfect vet for my babies.',
  },
  {
    name: 'Alex Arcilla',
    pet: 'Rescued Cockatiel Parent',
    date: 'Verified Facebook Review',
    quote:
      'Everyone was great. The staff was very accommodating, and doc made sure to check everything thoroughly with my rescued cockatiel.',
  },
  {
    name: 'Justine Macapas',
    pet: 'Pet Parent',
    date: 'Verified Facebook Review',
    quote:
      'Nakita ko how they handle patients at alam kong minamahal nila ang mga pasyente nila like family. Maganda dito at mura pa, reliable ang vet at staffs — malinis at mabango sa loob.',
  },
];

export const faqs = [
  {
    question: 'Are you open 24/7 for emergencies and late-night visits?',
    answer:
      'Yes! Our Makati branch in Poblacion (Argo 11 Bldg., Salamanca cor. Eduque St.) operates 24/7 for consultations, urgent treatment, and monitored confinement. For urgent arrivals, you may call +63 966 075 3775 or (02) 8830 4021 so our team can prepare immediately.',
  },
  {
    question: 'What exotic animals do you treat?',
    answer:
      'Paw Haus Veterinary Clinic specializes in exotic and wildlife medicine in addition to dogs and cats. We regularly care for birds (cockatiels, parrots), reptiles (turtles, tortoises, lizards, snakes), small mammals (guinea pigs, rabbits, hedgehogs, hamsters), and even specialty pets like goats.',
  },
  {
    question: 'Do I need an appointment or do you accept walk-ins?',
    answer:
      'Walk-ins are warmly welcomed at both our Makati and Malate branches! Booking ahead via our website form or Facebook Messenger is recommended for surgeries, complete diagnostic packages, exotic specialist consults, and home-service visits to minimize wait time.',
  },
  {
    question: 'Which areas do you cover for Home Service veterinary visits?',
    answer:
      'Our mobile veterinary team serves pet families across Makati, Manila, Mandaluyong, Pasay, Pasig, Taguig, Quezon City, and Muntinlupa — bringing gentle checkups, vaccinations, and even portable ultrasound right to your living room.',
  },
  {
    question: 'What languages does your veterinary team speak?',
    answer:
      'To ensure clear, reassuring communication for every pet parent in Metro Manila, our clinic staff and veterinarians communicate in English, Tagalog, Chinese, Thai, and Bisaya.',
  },
  {
    question: 'Are your clinic and veterinarians officially accredited?',
    answer:
      'Yes. Paw Haus Veterinary Clinic (formerly Bubble Berry Veterinary Clinic) is operated by PRC-licensed, board-certified veterinarians and is accredited by the Bureau of Animal Industry (BAI) and registered with the PDEA.',
  },
];
