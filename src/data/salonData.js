/**
 * Central configuration file for SK SALON.
 * Update contact numbers, email, address, map embed, and social links here.
 *
 * IMPORTANT: Only the 9 approved services are listed below.
 */

export const SALON_INFO = {
  brandName: 'SK SALON',
  monogram: 'SK',
  tagline: 'Luxury Hair & Grooming Atelier',
  established: 'EST. 2018',
  phoneDisplay: '+91 84509 96119',
  phoneHref: '+918450996119',
  whatsappNumber: '918450996119', // Digits only, including country code
  email: 'concierge@sksalon.com',
  addressLine1: 'Gorakhpur Chawl, Sangam Nagar, Antop Hill',
  addressLine2: 'Wadala, Mumbai, Maharashtra 400037',
  fullAddress:
    'SK Salon Wadala, Gorakhpur Chawl, Sangam Nagar, Antop Hill, Mumbai, Maharashtra 400037',
  mapsUrl: 'https://maps.app.goo.gl/CHgyE7BFXFfV3ZUSA?g_st=aw',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=SK+Salon+Wadala,+Gorakhpur+Chawl,+Sangam+Nagar,+Antop+Hill,+Mumbai,+Maharashtra+400037&output=embed',
  hours: [
    { days: 'Tuesday – Friday', time: '10:00 AM – 8:30 PM' },
    { days: 'Saturday – Sunday', time: '9:30 AM – 9:00 PM' },
    { days: 'Monday', time: 'By Private Appointment' },
  ],
};

export const HERO_IMAGE = '/images/hero-salon.jpg';
export const ABOUT_IMAGE = '/images/about-atelier.jpg';

/**
 * Strictly the 9 requested services — do not add any other services.
 */
export const SERVICES = [
  {
    id: 'haircut',
    index: '01',
    name: 'Haircut',
    category: 'Cut & Groom',
    duration: '45 min',
    description:
      'Architectural cutting tailored to your bone structure, natural texture, and effortless daily silhouette.',
    image: '/images/service-haircut.jpg',
    alt: 'Master stylist performing a precision luxury haircut at SK SALON',
  },
  {
    id: 'hair-colouring',
    index: '02',
    name: 'Hair Colouring',
    category: 'Colour & Care',
    duration: '90 min',
    description:
      'Bespoke multi-tonal colour formulated with high-gloss pigments for rich depth and luminous longevity.',
    image: '/images/service-colouring.jpg',
    objectPosition: 'object-[35%_center]',
    alt: 'Bespoke luxury hair colouring application at SK SALON',
  },
  {
    id: 'hair-highlighting',
    index: '03',
    name: 'Hair Highlighting',
    category: 'Colour & Care',
    duration: '120 min',
    description:
      'Hand-painted dimension and sunlit ribbons blended seamlessly from root to tip for natural movement.',
    image: '/images/service-highlighting.jpg',
    alt: 'Dimensional honey-gold hair highlighting result at SK SALON',
  },
  {
    id: 'shampoo-conditioning',
    index: '04',
    name: 'Shampoo & Conditioning',
    category: 'Colour & Care',
    duration: '30 min',
    description:
      'A restorative cleansing ritual pairing botanical emulsions with deep hydration for weightless softness.',
    image: '/images/service-shampoo.jpg',
    alt: 'Serene luxury shampoo and conditioning ritual at SK SALON',
  },
  {
    id: 'hair-straightening',
    index: '05',
    name: 'Hair Straightening',
    category: 'Finish & Texture',
    duration: '120 min',
    description:
      'Precision thermal refinement delivering glass-smooth alignment, sleek shine, and humidity control.',
    image: '/images/service-straightening.jpg',
    objectPosition: 'object-top',
    alt: 'Sleek glass-smooth hair straightening finish at SK SALON',
  },
  {
    id: 'hairstyling',
    index: '06',
    name: 'Hairstyling',
    category: 'Finish & Texture',
    duration: '60 min',
    description:
      'Sculpted editorial waves, sleek blow-dries, and refined occasion finishes designed to hold gracefully.',
    image: '/images/service-hairstyling.jpg',
    objectPosition: 'object-top',
    alt: 'Editorial luxury hairstyling finish at SK SALON',
  },
  {
    id: 'keratin-treatments',
    index: '07',
    name: 'Keratin Treatments',
    category: 'Finish & Texture',
    duration: '150 min',
    description:
      'Intensive protein-smoothing infusion that eliminates frizz and restores liquid-silk manageability for weeks.',
    image: '/images/service-keratin.jpg',
    objectPosition: 'object-top',
    alt: 'Silky frizz-free keratin treatment application at SK SALON',
  },
  {
    id: 'shaving',
    index: '08',
    name: 'Shaving',
    category: 'Cut & Groom',
    duration: '35 min',
    description:
      'A timeless hot-towel straight-razor shave performed with soothing balms for a crisp, immaculate finish.',
    image: '/images/service-shaving.jpg',
    alt: 'Luxury hot-towel straight-razor shave at SK SALON',
  },
  {
    id: 'childrens-cuts',
    index: '09',
    name: "Children's Cuts",
    category: 'Cut & Groom',
    duration: '30 min',
    description:
      'Calm, patient, and stylish haircuts crafted for our youngest guests in a welcoming luxury setting.',
    image: '/images/service-childrens-cuts.jpg',
    objectPosition: 'object-[42%_20%]',
    alt: "Gentle modern children's haircut at SK SALON",
  },
];

export const SERVICE_CATEGORIES = [
  'All',
  'Cut & Groom',
  'Colour & Care',
  'Finish & Texture',
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    index: '01',
    title: 'SK SALON Studio',
    category: 'Interior',
    subtitle: 'Styling Stations & Mirrors',
    image: '/images/gallery-clean-studio.jpg',
    alt: 'SK SALON Wadala interior featuring black styling chairs and illuminated mirrors',
    objectPosition: 'object-center',
  },
  {
    id: 'g2',
    index: '02',
    title: 'The Signature SK Wall',
    category: 'Interior',
    subtitle: 'Wadala Flagship',
    image: '/images/gallery-clean-sk-wall.jpg',
    alt: 'Glowing golden SK sign mounted on the lush green feature wall inside SK SALON',
    objectPosition: 'object-center',
  },
  {
    id: 'g3',
    index: '03',
    title: 'Mullet Fade Cut',
    category: 'Haircuts',
    subtitle: 'Precision Taper & Finish',
    image: '/images/gallery-clean-mullet.jpg',
    alt: 'Precision mullet fade haircut crafted at SK SALON',
    objectPosition: 'object-top',
  },
  {
    id: 'g4',
    index: '04',
    title: 'Inside the Sanctuary',
    category: 'Interior',
    subtitle: 'Full Atelier View',
    image: '/images/gallery-clean-lounge.jpg',
    alt: 'Wide interior view of SK SALON showing styling bays and signature wall',
    objectPosition: 'object-center',
  },
];

export const PILLARS = [
  'Precision Artistry',
  'Bespoke Consultations',
  'Premium Formulations',
  'Master Stylists',
  'Refined Hospitality',
  'Quiet Luxury Sanctuary',
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
