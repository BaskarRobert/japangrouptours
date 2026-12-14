// Site-wide settings. Replace the WhatsApp number and email with your real ones.
export const WHATSAPP_NUMBER = '910000000000'; // country code + number, digits only
export const EMAIL = 'hello@japangrouptours.in';

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Sample photos from Unsplash (free licence). Replace with your own tour photos later.
export const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const PHOTOS = {
  heroLeft: 'photo-1772233478771-a92d55fe27fa', // Fushimi Inari torii gates
  heroCenter: 'photo-1777283948119-dccc815648d2', // Mt Fuji, lake and cherry blossom
  heroRight: 'photo-1617870435601-4a5d43be4bd7', // Tokyo street at night
  tokyo: 'photo-1767675294054-35a551a7ea16', // Tokyo Tower skyline
  tokyoCity: 'photo-1767675294054-35a551a7ea16',
  fuji: 'photo-1777283948119-dccc815648d2', // Fuji, lake and cherry blossom
  fujiCity: 'photo-1777283948119-dccc815648d2',
  kyoto: 'photo-1770387795112-e2b476b15f71', // pagoda with cherry blossom
  kyotoCity: 'photo-1761141954458-70e87a4a8943',
  osaka: 'photo-1623508580339-1664cc29b0a7', // Osaka Castle with cherry blossom
  osakaCity: 'photo-1680061337399-a175cebe51b1',
  nara: 'photo-1599699457071-d68f05503cf0', // Nara deer
  travellers: 'photo-1630001722538-a9a540da549b', // group of Indian travellers
  storyPriya: 'photo-1767607740661-05e668190cdc',
  storyRohan: 'photo-1757744705465-ea08b0ddc38a',
  guideSeason: 'photo-1762018824220-d4a9ebda2b28', // pagoda, Fuji, cherry blossom
  guideFood: 'photo-1547559101-69ffc8762cb2', // Japanese meal
  guideTokyoKyoto: 'photo-1705923401054-b06daf310fc3', // Kyoto street with pagoda
};

export const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>`;

// Sample tour details. Replace itineraries, prices and inclusions with the
// real ones from the tour operators you book with.
export const TOURS = [
  {
    slug: 'tokyo-city-tour', name: 'Tokyo City Tour', city: 'Tokyo', citySlug: 'tokyo',
    photo: PHOTOS.tokyo, hours: 10, rating: '4.9', reviews: '1,200+', price: '5,999',
    summary: 'See old and new Tokyo in one day: Senso-ji temple in Asakusa, Meiji Shrine, Harajuku and the famous Shibuya Crossing, with a guide who knows what Indian travellers need.',
    meeting: 'Central Tokyo (exact point shared on WhatsApp)', start: '8:30 AM',
    highlights: ['Senso-ji temple and Nakamise shopping street in Asakusa', 'Views of Tokyo Skytree from the Sumida River', 'Imperial Palace outer gardens', 'Meiji Shrine in its forest park', 'Takeshita Street in Harajuku', 'Shibuya Crossing and the Hachiko statue'],
    itinerary: [['8:30 AM', 'Meet the group and guide in central Tokyo'], ['9:30 AM', 'Asakusa: Senso-ji temple and Nakamise street'], ['11:30 AM', 'Sumida River and Skytree photo stop'], ['1:00 PM', 'Lunch break (veg options suggested)'], ['2:30 PM', 'Meiji Shrine and Harajuku'], ['5:00 PM', 'Shibuya Crossing, then the tour ends']],
  },
  {
    slug: 'mt-fuji-hakone-day-tour', name: 'Mt Fuji & Hakone', city: 'Mt Fuji', citySlug: 'mt-fuji',
    photo: PHOTOS.fuji, hours: 11, rating: '4.9', reviews: '980+', price: '7,499',
    summary: 'A full day trip from Tokyo to Lake Kawaguchi, the Chureito Pagoda and Hakone, with the best Mt Fuji viewpoints on a clear day.',
    meeting: 'Shinjuku, Tokyo (exact point shared on WhatsApp)', start: '8:00 AM',
    highlights: ['Lake Kawaguchi with Mt Fuji views', 'Chureito Pagoda and its famous Fuji photo spot', 'Oshino Hakkai spring-fed ponds', 'Lake Ashi in Hakone', 'Travel by coach from Tokyo and back'],
    itinerary: [['8:00 AM', 'Coach leaves Shinjuku'], ['10:30 AM', 'Chureito Pagoda viewpoint'], ['12:00 PM', 'Lake Kawaguchi and lunch break'], ['2:00 PM', 'Oshino Hakkai village'], ['4:00 PM', 'Lake Ashi, Hakone'], ['7:00 PM', 'Back in Tokyo']],
  },
  {
    slug: 'kyoto-highlights-day-tour', name: 'Kyoto Highlights', city: 'Kyoto', citySlug: 'kyoto',
    photo: PHOTOS.kyoto, hours: 10, rating: '4.8', reviews: '870+', price: '6,499',
    summary: 'The Kyoto everyone dreams of: thousands of red torii gates at Fushimi Inari, Kiyomizu-dera temple, the old Gion district and the Golden Pavilion.',
    meeting: 'Kyoto or Osaka (exact point shared on WhatsApp)', start: '8:30 AM',
    highlights: ['Fushimi Inari shrine and its torii gate tunnels', 'Kiyomizu-dera temple and its wooden stage', 'Walk through the Gion geisha district', 'Kinkaku-ji, the Golden Pavilion', 'Arashiyama bamboo grove'],
    itinerary: [['8:30 AM', 'Meet the group and guide'], ['9:00 AM', 'Fushimi Inari shrine'], ['11:00 AM', 'Kiyomizu-dera and the old lanes around it'], ['1:00 PM', 'Lunch break (veg options suggested)'], ['2:30 PM', 'Kinkaku-ji, the Golden Pavilion'], ['4:00 PM', 'Arashiyama bamboo grove, then the tour ends']],
  },
  {
    slug: 'osaka-nara-day-tour', name: 'Osaka & Nara', city: 'Osaka', alsoCity: 'Nara', citySlug: 'osaka',
    photo: PHOTOS.osaka, hours: 10, rating: '4.8', reviews: '760+', price: '6,999',
    summary: 'Osaka Castle and the lights of Dotonbori, plus the friendly deer of Nara Park and the giant Buddha of Todai-ji, all in one easy day.',
    meeting: 'Osaka (exact point shared on WhatsApp)', start: '8:30 AM',
    highlights: ['Osaka Castle and its park', 'Nara Park and its free-roaming deer', 'Todai-ji temple and the Great Buddha', 'Kasuga Taisha shrine and its lanterns', 'Evening in Dotonbori'],
    itinerary: [['8:30 AM', 'Meet the group in Osaka'], ['9:00 AM', 'Osaka Castle'], ['11:00 AM', 'Travel to Nara'], ['12:00 PM', 'Lunch break (veg options suggested)'], ['1:00 PM', 'Nara Park, Todai-ji and Kasuga Taisha'], ['5:00 PM', 'Back to Osaka for Dotonbori, then the tour ends']],
  },
];

export const INCLUDED = ['Professional tour guide', 'Transport during the tour', 'Entry tickets listed in the itinerary'];
export const NOT_INCLUDED = ['Lunch and snacks (we suggest veg and Jain places)', 'Hotel pickup and drop', 'Personal shopping'];

export const CITIES = [
  { slug: 'tokyo', name: 'Tokyo', photo: PHOTOS.tokyoCity,
    intro: 'Tokyo is where most Indian travellers start their Japan trip. It mixes quiet temples and shrines with neon streets, great shopping and some of the easiest vegetarian food in Japan.',
    sights: ['Senso-ji temple, Asakusa', 'Shibuya Crossing', 'Meiji Shrine and Harajuku', 'Tokyo Skytree and Tokyo Tower', 'Imperial Palace gardens'],
    bestFor: 'First-time visitors, shopping, food and city life' },
  { slug: 'mt-fuji', name: 'Mt Fuji', photo: PHOTOS.fujiCity,
    intro: "Mt Fuji is Japan's highest and most famous mountain. A day trip from Tokyo takes you to the lakes and viewpoints at its base, with Hakone's hot springs nearby.",
    sights: ['Lake Kawaguchi', 'Chureito Pagoda', 'Oshino Hakkai', 'Hakone and Lake Ashi'],
    bestFor: 'Nature, photos and a break from the city' },
  { slug: 'kyoto', name: 'Kyoto', photo: PHOTOS.kyotoCity,
    intro: "Kyoto was Japan's capital for over a thousand years. Its temples, shrines and old wooden streets make it the best place to see traditional Japan.",
    sights: ['Fushimi Inari shrine', 'Kiyomizu-dera temple', 'Gion district', 'Kinkaku-ji, the Golden Pavilion', 'Arashiyama bamboo grove'],
    bestFor: 'Temples, culture and history' },
  { slug: 'osaka', name: 'Osaka', photo: PHOTOS.osakaCity,
    intro: "Osaka is Japan's food capital and a lively, friendly city. It is also the easiest base for day trips to Kyoto and Nara.",
    sights: ['Osaka Castle', 'Dotonbori', 'Shinsekai', 'Umeda Sky Building'],
    bestFor: 'Food, nightlife and day trips' },
  { slug: 'nara', name: 'Nara', photo: PHOTOS.nara,
    intro: "Nara was Japan's first permanent capital. Today it is loved for its gentle deer that roam the park and for some of the country's oldest temples.",
    sights: ['Nara Park and its deer', 'Todai-ji and the Great Buddha', 'Kasuga Taisha shrine', 'Naramachi old town'],
    bestFor: 'Families, kids and history' },
];

export const GUIDES = [
  { slug: 'japan-visa-for-indians', title: 'Japan visa for Indians', photo: PHOTOS.heroLeft, desc: 'How Indian passport holders apply for a Japan tourist visa, what documents you need and how early to apply.' },
  { slug: 'best-time-to-visit-japan', title: 'When to visit Japan', photo: PHOTOS.guideSeason, desc: 'Cherry blossoms, summer festivals, autumn colours or snow: the best months to visit Japan for each kind of trip.' },
  { slug: 'vegetarian-food-in-japan', title: 'Vegetarian food in Japan', photo: PHOTOS.guideFood, desc: 'How to eat veg and Jain food in Japan, which dishes to watch out for and the words that help when you order.' },
  { slug: 'tokyo-or-kyoto', title: 'Tokyo or Kyoto?', photo: PHOTOS.guideTokyoKyoto, desc: 'Short on days? How Tokyo and Kyoto compare, and how to split your time between them.' },
];
