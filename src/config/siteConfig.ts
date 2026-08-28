// ============================================================
// CENTRAL CONFIGURATION
// Change any value here to customize the entire website.
// ============================================================

export const siteConfig = {
  // --- Birthday Person ---
  celebrant: {
    name: 'Naomi Chepchirchir',
    shortName: 'Naomi',
    birthday: '1997-08-29', // YYYY-MM-DD
    photo: '/images/naomi.jpg',
    message: `Dear Naomi,

Today is more than just another day on the calendar.
It is a celebration of you, your beautiful journey, and the amazing person you have become.

May this new chapter bring you happiness, peace, success, beautiful memories and everything your heart desires.

May you continue to shine, grow and become everything you dream of becoming.

Happy Birthday, Naomi! 🎂❤️

May your smile never fade and may this year give you countless reasons to smile.

Enjoy your special day! 💕`,
  },

  // --- Music ---
  music: {
    src: '/music/birthday-song.mp3',
    volume: 0.7,
    loop: true,
  },

  // --- WhatsApp (Celebrant) ---
  whatsapp: {
    number: '+254704323856',
    defaultMessage:
      'Happy Birthday Naomi! 🎂❤️ Wishing you an amazing birthday filled with happiness, love and beautiful memories!',
  },

  // --- Developer ---
  developer: {
    name: 'Denolion',
    whatsappNumber: '+254799816557',
    defaultMessage:
      "Hello Denolion 👋 I'm interested in having a website like this created. I'd like to know more about your services.",
    description:
      'Want a beautiful personalized website for a birthday, anniversary, wedding, business, event or special occasion? I can create one for you.',
  },

  // --- Paystack ---
  // IMPORTANT: Only the PUBLIC key belongs in the frontend.
  // The SECRET key must ONLY live server-side (environment variable on your backend/serverless function).
  paystack: {
    // Read from Vite env var; falls back to empty string if not set.
    // Add this to your .env file: VITE_PAYSTACK_PUBLIC_KEY=your_public_key_here
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY ?? '',
    // The email used as the Paystack customer email when a gift sender doesn't provide one.
    fallbackEmail: 'gifts@naomi-birthday.example',
    currency: 'KES',
  },

  // --- SEO ---
  seo: {
    title: 'Happy Birthday Naomi Chepchirchir 🎂❤️',
    description: 'A special birthday surprise created especially for Naomi Chepchirchir.',
    ogImage: '/images/naomi.jpg',
  },
} as const;

export type SiteConfig = typeof siteConfig;
