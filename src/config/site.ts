// Site configuration — replace placeholders before going live
// All secrets (Razorpay keys, webhook secret) live in Cloudflare environment
// variables, NEVER here.

export const site = {
  name: 'Matra Haus',
  studioName: 'Matra Haus Studio',
  tagline: 'Crafted Details. Elevated Spaces.',
  domain: 'matrahaus.com',
  url: 'http://localhost:4321',
  mediaBase: '/media',
  phone: '9189306600',
  phoneDisplay: '+91 9189306600',
  whatsapp: '919189306600',
  supportEmail: 'studio.matrahaus@gmail.com',
  address: 'Lakshmi Chak, Near D.A.V School , New Jhain chak, Patna, Bihar',
  addressShort: 'Lakshmi Chak, Near D.A.V School, Patna, Bihar',
  gstin: '29ABCDE1234F1Z5',
  instagram: 'https://instagram.com/matrahaus',
  facebook: 'https://facebook.com/matrahaus',
  youtube: 'https://youtube.com/@matrahaus',
  pinterest: 'https://pinterest.com/matrahaus',
};

export const shipping = {
  freeAbovePaise: 99900,        // ₹999 — free shipping threshold
  flatRatePaise: 8900,          // ₹89 flat shipping
  codLimitPaise: 5000000,       // ₹50,000 — full Cash on Delivery threshold
  codWithAdvanceLimitPaise: 10000000, // ₹1,00,000 — COD with advance threshold
  advancePercent: 30,           // % of total paid online for COD+advance
  codEnabled: true,
  estimatedDispatchDays: 3,     // business days to dispatch
  estimatedDeliveryDays: 7,     // business days to deliver
};

export const nav = {
  wallArt: [
    { label: 'Mandala Wall Art', slug: 'mandala-wall-art' },
    { label: 'Nature & Wildlife', slug: 'nature-wildlife' },
    { label: 'Figures & Portraits', slug: 'figures-portraits' },
    { label: 'Spiritual & Devotional', slug: 'spiritual-devotional' },
    { label: 'Maps & Abstract', slug: 'maps-abstract' },
  ],
  lighting: [
    { label: 'Pendant Lamps', slug: 'pendant-lamps' },
    { label: 'Table & Floor Lamps', slug: 'table-floor-lamps' },
    { label: 'Night Lights', slug: 'night-lights' },
  ],
  clocks: [
    { label: 'Wall Clocks', slug: 'wall-clocks' },
    { label: 'Desk Clocks', slug: 'desk-clocks' },
  ],
  spaces: [
    { label: 'Living Room', slug: 'living-room' },
    { label: 'Bedroom', slug: 'bedroom' },
    { label: 'Pooja Room', slug: 'pooja-room' },
    { label: 'Entrance & Hallway', slug: 'entrance-hallway' },
    { label: 'Office', slug: 'office' },
    { label: 'Gifting', slug: 'gifting' },
  ],
  priceBands: [
    { label: 'Under ₹2,000', slug: 'under-2000', max: 200000 },
    { label: '₹2,000 – ₹5,000', slug: '2000-5000', min: 200000, max: 500000 },
    { label: '₹5,000 – ₹10,000', slug: '5000-10000', min: 500000, max: 1000000 },
    { label: 'Above ₹10,000', slug: 'above-10000', min: 1000000 },
  ],
};

export const trustStrip = [
  { icon: '🪵', text: 'Handcrafted in India' },
  { icon: '✨', text: 'Quality you can trust' },
  { icon: '💬', text: 'Dedicated customer care' },
];

export const seo = {
  defaultTitle: 'Matra Haus — Handcrafted 3D Wooden Wall Art, Lamps & Clocks',
  defaultDescription:
    'Matra Haus Studio — Shop premium handcrafted 3D multi-layered wooden wall art, custom designs, acrylic LED decor, and wall art clocks. Made in India. Free shipping above ₹999.',
  twitterHandle: '@matrahaus',
};
