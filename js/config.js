// Site settings: change these before going online.
export const CONFIG = {
  SITE_NAME: 'Rolled Legends',
  SITE_URL: 'https://theethereus.com', // your final address (used for share links)
  // AI text: '/api/story' uses the Vercel function with your free Gemini key (recommended).
  // Leave '' to use only the free public Pollinations service.
  AI_ENDPOINT: '/api/story',
  POLLINATIONS_REFERRER: 'theethereus', // name of your site for Pollinations
  AI_DAILY_LIMIT: 5, // AI generations per visitor per day
  // Google AdSense: put your publisher id (ca-pub-...) and slot ids. Empty = grey placeholders.
  ADSENSE_CLIENT: 'ca-pub-6695179470716723',
  ADSENSE_SLOTS: { top: '', side: '', middle: '', bottom: '' },
};
