export const wedding = {
  groom: 'Ebrahim',
  bride: 'Menna',
  coupleDisplay: 'Ebrahim & Menna',

date: {
  full: 'Sunday, Aug 9',
  short: '9 · 08 · 2026',
  iso: '2026-08-09T21:00:00',
  day: 'Sunday',
  month: 'August',
  dayNumber: 9,
  year: 2026,
},

  time: '9:00 PM',
  timeLabel: '9:00 PM — Evening Celebration',

  venue: {
  name: 'Sonesta (Elkamb)',
  city: 'Luxor',
  country: 'Esna',
  fullAddress: 'Sonesta (Elkamb), Luxor, Esna',
  tagline: 'Where the Nile meets timeless elegance',
   mapsUrl: 'https://maps.app.goo.gl/8x77iiJyWRWDbgNE6?g_st=ic',
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.842767970484!2d32.5625965!3d25.3094862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1449a52d0a840f15%3A0xfb5ec6c4dc3a57b6!2sSanosta%20club!5e0!3m2!1sen!2seg!4v1785356926307!5m2!1sen!2seg',
},

  dressCode: {
    title: 'Formal Elegance',
    description: 'We invite our guests to dress in refined evening attire. Soft neutrals, champagne tones, and subtle gold accents are warmly welcomed.',
    suggestions: ['Evening Gowns & Suits', 'Champagne & Ivory Tones', 'Elegant Heels & Loafers'],
  },

  quote: {
    text: "﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ﴾",
    source: 'Quran – Surah Ar-Rum (30:21)',
  },

  timeline: [
    { title: 'Guest Arrival', description: 'Welcome drinks and soft music as we gather to celebrate.', icon: 'wine' as const },
    { title: 'The Ceremony', description: 'The moment we have been dreaming of — our wedding begins.', icon: 'heart' as const },
    { title: 'Dinner & Toasts', description: 'An elegant feast shared with those we love most.', icon: 'utensils' as const },
    { title: 'Dancing & Celebration', description: 'Music, joy, and memories that will last forever.', icon: 'sparkles' as const },
  ],

  details: [
   { label: 'Date', value: 'Sunday, August 9, 2026', icon: 'calendar' as const },
    { label: 'Time', value: '9:00 PM', icon: 'clock' as const },
    { label: 'Venue', value: 'Sonesta (Elkamb)', icon: 'map' as const },
    { label: 'City', value: 'Luxor, Esna', icon: 'pin' as const },
  ],

  gallery: [
    '/WhatsApp Image 2026-07-07 at 3.38.02 PM.jpeg',
    '/WhatsApp Image 2026-07-08 at 9.21.10 PM (1).jpeg',
    '/WhatsApp Image 2026-07-08 at 9.21.10 PM.jpeg',
    '/WhatsApp Image 2026-07-07 at 9.29.54 PM.jpeg',
   
    
  ],

  heroImage: '/ChatGPT Image May 13, 2026, 10_51_34 PM.png',
  coupleImage: '/m&a.jpeg',

  envelope: {
    tagline: 'A celebration of love awaits',
    cardTitle: 'Together, Forever',
    cardBody: 'Two hearts united in love,\none beautiful journey ahead.\nWe would be honored to have you\nshare our wedding day with us.',
    backgroundImage: '/opening.jpeg',
  },

  rsvp: {
    deadline: 'Please respond by Aug 9, 2026',
    message: 'Your presence would mean the world to us. Kindly let us know if you will be joining our celebration.',
  },

  footer: {
    message: 'Your love, prayers, and presence are the greatest gifts we could receive. Thank you for being part of our special day.',
    credit: 'Rawan',
  },

  music: '/edsheeran._-_photograph.mp3',
};

export function getWeddingCountdown() {
  const target = new Date(wedding.date.iso);
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}
