import workstationImg from '../assets/images/salon-workstation.jpg';
import storefrontImg from '../assets/images/salon-storefront.jpg';
import receptionImg from '../assets/images/salon-reception.jpg';

export const BUSINESS_INFO = {
  name: "Scissors Magic Men's Beauty Salon",
  shortName: 'SCISSORS MAGIC',
  tagline: "MEN'S BEAUTY SALON",
  subTagline: 'HAIR • BEAUTY • GROOMING • HAIR FIXING',
  address:
    'New 85, Vetrilaikara Street, Opposite Sriniivasaa Medicals, Peelamedu, Coimbatore, Tamil Nadu – 641004',
  addressShort: 'New 85, Vetrilaikara Street, Peelamedu, Coimbatore – 641004',
  landmark: 'Opposite Sriniivasaa Medicals, Peelamedu',
  phoneDisplay: '+91 98941 32074',
  phoneHref: 'tel:+919894132074',
  whatsappNumber: '919894132074',
  rating: '4.8',
  reviewCount: 142,
  closingTime: '9:30 PM',
  mapsUrl: 'https://maps.app.goo.gl/d3cJ1BEx2goVJTvr5',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Scissors+Magic+Men%27s+Beauty+Salon+New+85+Vetrilaikara+Street+Peelamedu+Coimbatore+641004&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: 'mens-haircut',
    number: '01',
    title: "Men's Haircut",
    iconName: 'Scissors',
    pricing: 'Contact for Pricing',
    description:
      'Tailored precision cuts crafted carefully around your face shape, hair texture, and exact styling instructions.',
  },
  {
    id: 'hair-styling',
    number: '02',
    title: 'Hair Styling',
    iconName: 'Sparkles',
    pricing: 'Contact for Pricing',
    description:
      'Clean finishing, natural texture shaping, and polished setting for everyday confidence or special occasions.',
  },
  {
    id: 'beard-trimming',
    number: '03',
    title: 'Beard Trimming',
    iconName: 'Ruler',
    pricing: 'Contact for Pricing',
    description:
      'Balanced length control and crisp neckline detailing to keep your beard neat, even, and comfortable.',
  },
  {
    id: 'beard-styling',
    number: '04',
    title: 'Beard Styling',
    iconName: 'SlidersHorizontal',
    pricing: 'Contact for Pricing',
    description:
      'Sharp cheek contours, sculpted symmetry, and clean transitions matched seamlessly to your haircut.',
  },
  {
    id: 'hair-wash',
    number: '05',
    title: 'Hair Wash',
    iconName: 'Droplets',
    pricing: 'Contact for Pricing',
    description:
      'Refreshing scalp cleansing and soothing rinse that leaves hair clean, light, and ready for styling.',
  },
  {
    id: 'hair-colouring',
    number: '06',
    title: 'Hair Colouring',
    iconName: 'Palette',
    pricing: 'Contact for Pricing',
    description:
      'Natural-looking grey coverage and rich, even colour application using salon-grade care products.',
  },
  {
    id: 'facial-and-grooming',
    number: '07',
    title: 'Facial and Grooming',
    iconName: 'UserCheck',
    pricing: 'Contact for Pricing',
    description:
      'Rejuvenating skin cleansing and complete personal grooming designed to leave you feeling fresh and sharp.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Attention to Customer Instructions',
    description:
      'We listen carefully before the first snip—delivering the exact length, fade, and finish you ask for.',
    iconName: 'Ear',
  },
  {
    title: 'Personalised Grooming Experience',
    description:
      'Every haircut and beard service is adapted to your individual hair growth, head shape, and routine.',
    iconName: 'Sliders',
  },
  {
    title: 'Professional Haircutting',
    description:
      'Unhurried, detail-oriented technique across modern styles, classic cuts, and clean finishing.',
    iconName: 'Scissors',
  },
  {
    title: 'Convenient Peelamedu Location',
    description:
      'Easy to reach on Vetrilaikara Street opposite Sriniivasaa Medicals, open until 9:30 PM.',
    iconName: 'MapPin',
  },
  {
    title: 'Positive Customer Feedback',
    description:
      'Trusted by Peelamedu locals with a 4.8/5 Google rating across 142 genuine customer reviews.',
    iconName: 'Award',
  },
];

export const SALON_GALLERY = [
  {
    id: 'workstation',
    src: workstationImg,
    alt: 'Scissors Magic styling workstation with olive-moss barber chair, fluted sage-slate wall, tall mirror, and natural oak shelf',
    category: 'Barber Workstation',
    title: 'Precision Styling Station',
    caption:
      'Olive-moss hydraulic styling chairs, tall illuminated mirrors, and fluted sage-slate paneling for a calm, focused grooming session.',
    featured: true,
  },
  {
    id: 'reception',
    src: receptionImg,
    alt: 'Scissors Magic reception desk with glossy white counter, fluted sage front, oak trim, indoor greenery, and crimson brand plaque',
    category: 'Interior & Reception',
    title: 'Welcoming Reception Desk',
    caption:
      'Clean white-and-oak counter, fluted sage paneling, indoor greenery, and our signature crimson interior emblem.',
    featured: false,
  },
  {
    id: 'storefront',
    src: storefrontImg,
    alt: 'Scissors Magic Men’s Beauty Salon storefront signage in crimson red and white on Vetrilaikara Street, Peelamedu',
    category: 'Peelamedu Storefront',
    title: 'Vetrilaikara Street Entrance',
    caption:
      'Our recognizable crimson-and-white storefront opposite Sriniivasaa Medicals in Peelamedu, Coimbatore.',
    featured: false,
  },
];

export const SALON_PALETTE_SWATCHES = [
  {
    name: 'Fluted Sage Slate',
    hex: '#6D8282',
    source: 'Interior Wall & Reception Panels',
  },
  {
    name: 'Signage Crimson',
    hex: '#9E2226',
    source: 'Storefront & Wall Emblem',
  },
  {
    name: 'Olive Moss',
    hex: '#5C643B',
    source: 'Hydraulic Barber Chairs',
  },
  {
    name: 'Warm Oak',
    hex: '#C4A47C',
    source: 'Workstation & Counter Trim',
  },
  {
    name: 'Studio Alabaster',
    hex: '#F7F8F7',
    source: 'Gloss Reception & Arched Niche',
  },
];

export const FEATURED_REVIEW = {
  rating: '4.8',
  totalReviews: 142,
  quote:
    "I've been staying in Peelamedu for more than 2 years but I didn't get any good barbers. But here I tried once, he cuts as per our instructions. Unfortunately I found him just before leaving Coimbatore. This is the best!",
  source: 'Google Review · Verified Local Customer',
};
