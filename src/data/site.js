import { DETAILS } from './tour-details.js';
import { EXTRA_TOURS } from './tours-extra.js';

// Site-wide settings. Every WhatsApp button and email link uses these.
export const WHATSAPP_NUMBER = '817090726590'; // country code + number, digits only
export const EMAIL = 'booking@japangrouptours.in';

// Shown to search engines and AI agents on every page. Left out while empty: never fill these with a guess.
// Example: { streetAddress: '1-2-3 Example', addressLocality: 'Shinjuku-ku', addressRegion: 'Tokyo', postalCode: '160-0000', addressCountry: 'JP' }
export const BUSINESS_ADDRESS = null;
// Full links to the business's own pages, such as Instagram, Facebook or Google Business Profile.
export const PROFILES = [];

// Still the dummy number? Then the build prints a warning (see astro.config.mjs).
export const CONTACT_READY = !/^910+$/.test(WHATSAPP_NUMBER);

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Photos. Local files live in public/images/. A name with a "-small" copy
// (see SMALL below) is served small when the requested width fits.
// STOCK photos come from Unsplash (free licence). Each has an 840px "-small" copy and a 1600px file.
const STOCK = ['bamboo-grove', 'chureito-pagoda', 'dotonbori', 'enoshima', 'ginkakuji', 'gion-lane', 'himeji-castle', 'hiroshima-dome', 'kamakura-buddha', 'kasuga-lanterns', 'kawagoe-dusk', 'kawagoe-street', 'kegon-falls', 'kinkakuji', 'kobe-port', 'lake-ashi-ship', 'miyajima-torii', 'nijo-gate', 'oishi-park', 'owakudani', 'rainbow-bridge', 'rice-tray', 'sensoji-gate', 'sensoji-pagoda', 'shibuya-crossing', 'shibuya-neon', 'shinkyo-bridge', 'shinsekai', 'takoyaki', 'teamlab-lamps', 'tofu', 'hachimangu', 'hasedera-gate', 'kiyomizu', 'kiyomizu-autumn', 'meiji-gate', 'nara-buddha', 'oshino-hakkai', 'shinkansen', 'todaiji', 'umeda-sky', 'yasaka-shrine',
  'nakamise', 'togetsukyo', 'philosophers-path', 'philosophers-walk', 'odaiba-liberty', 'hakone-torii', 'kawaguchiko-dawn', 'senbon-torii', 'toshogu-hall', 'hozenji-lanterns'];
const SMALL = { 'torii-path': 840, 'hero-torii': 480, 'hero-tokyo': 480, 'hero-kyoto': 480, 'hero-fuji': 840, 'day-tokyo': 840, 'day-kyoto': 840, 'day-osaka': 840, 'day-nara': 840, 'day-hakone': 840, ...Object.fromEntries(STOCK.map((id) => [id, 840])) };
export const img = (id, w = 800) => {
  return `/images/${id}${SMALL[id] && w <= SMALL[id] ? '-small' : ''}.webp`;
};

// srcset for local photos that have a "-small" copy, so phones download the smaller file.
const FULL = { 'torii-path': 1086, 'hero-torii': 1086, 'hero-tokyo': 1086, 'hero-kyoto': 1086, 'hero-fuji': 1672, 'day-tokyo': 1672, 'day-kyoto': 1672, 'day-osaka': 1672, 'day-nara': 1086, 'day-hakone': 1086, ...Object.fromEntries(STOCK.map((id) => [id, 1600])) };
export const srcset = (id) => SMALL[id] ? `/images/${id}-small.webp ${SMALL[id]}w, /images/${id}.webp ${FULL[id]}w` : undefined;

// Which part of a photo to keep when it is cropped wide (faces and landmarks sit high in the portrait ones).
const FOCUS = { 'philosophers-path': '50% 100%', 'hakone-torii': '50% 30%', 'odaiba-liberty': '50% 12%', 'shibuya-neon': '50% 100%', 'kamakura-buddha': '50% 12%', 'hero-kyoto': '50% 28%', 'day-nara': '50% 18%', 'day-hakone': '50% 24%', view6: '50% 30%' };
export const focus = (id) => (FOCUS[id] ? `object-position:${FOCUS[id]}` : undefined);

// 1200 x 630 JPG used when a page is shared on WhatsApp, Facebook or X (files in public/og/).
const OG = ['torii-path', 'hero-fuji', 'hero-kyoto', 'hero-torii', 'day-tokyo', 'day-kyoto', 'day-osaka', 'day-nara', 'day-hakone', 'bamboo-grove', 'chureito-pagoda', 'dotonbori', 'ginkakuji', 'gion-lane', 'himeji-castle', 'kamakura-buddha', 'kasuga-lanterns', 'kawagoe-street', 'kegon-falls', 'lake-ashi-ship', 'miyajima-torii', 'rice-tray', 'sensoji-gate', 'shibuya-neon', 'teamlab-lamps', 'tofu', 'shinkansen', 'todaiji', 'umeda-sky'];
export const ogImg = (id) => (OG.includes(id) ? `/og/${id}.jpg` : '/og/hero-fuji.jpg');

export const PHOTOS = {
  heroLeft: 'hero-torii', // Fushimi Inari torii gates
  heroCenter: 'hero-fuji', // Mt Fuji, Lake Kawaguchiko and cherry blossom
  heroRight: 'hero-tokyo', // Tokyo Skytree and Asakusa at night
  tokyo: 'day-tokyo', // Tokyo Tower at sunset
  tokyoCity: 'view2', // Tokyo Skytree street with cherry blossom
  fuji: 'hero-fuji',
  fujiCity: 'view1', // Mt Fuji across the lake
  hakone: 'day-hakone', // Hakone Shrine gate on Lake Ashi
  kyoto: 'day-kyoto', // Kyoto pagoda in spring
  kyotoCity: 'view4', // pagoda with cherry blossom
  torii: 'hero-torii',
  osaka: 'day-osaka', // Osaka Castle with cherry blossom
  osakaCity: 'view5',
  nara: 'day-nara', // deer in Nara Park
  naraCity: 'view6',
  whyMain: 'torii-path', // Fushimi Inari gates, no people
  guideVisa: 'torii-path', // Fushimi Inari gates, no people
  guideSeason: 'hero-fuji', // Fuji and cherry blossom
  guideFood: 'rice-tray', // Japanese meal
  guideTokyoKyoto: 'day-kyoto', // Kyoto street with pagoda
};

export const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>`;

// Tour details. Itineraries, photos and FAQs come from the updated design.
export const TOURS = [
  {
    slug: 'mt-fuji-hakone-day-tour', name: "Mt Fuji & Hakone", city: 'Mt Fuji', citySlug: 'mt-fuji', from: 'From Tokyo',
    photo: PHOTOS.fuji, photoAlt: "Mount Fuji across Lake Kawaguchiko", photo2: 'lake-ashi-ship', photo2Alt: "A sightseeing ship on Lake Ashi in Hakone",
    hours: 11, price: '8,249',
    summary: "Travel from Tokyo to the Fuji Five Lakes region, visit the spring-fed ponds of Oshino Hakkai and finish beside Lake Ashi in Hakone.",
    meeting: "Shinjuku Station", start: '07:15', end: '18:15',
    dayTitle: "Your day in Fuji and Hakone",
    highlights: ["Lake Kawaguchiko with views across to Mt Fuji", "Oshino Hakkai spring-fed ponds and thatched village", "Lake Ashi in Hakone", "Shared transport from Shinjuku and back"],
    itinerary: [["07:15", "Shinjuku Station", "Meet your group at the station. Confirm the exact exit and meeting landmark on WhatsApp before travelling."], ["09:30", "Lake Kawaguchiko", "Walk along the northern shore for views across the lake. On clear mornings the mountain rises directly beyond the water."], ["11:15", "Oshino Hakkai", "Follow the paths between spring-fed ponds and thatched buildings. Leave time for the village lunch break."], ["14:30", "Lake Ashi, Hakone", "Explore the lakeside before the return drive. A sightseeing cruise requires separate confirmation."], ["18:15", "Return to Shinjuku Station", "Allow extra time for traffic before booking onward connections."]],
    included: "The shared tour price covers shared transport from Shinjuku Station, a group guide and the return journey. Budget separately for meals, entry tickets, optional activities and travel to the meeting point.",
    faq: [["Will Mount Fuji be visible?", "Clouds can hide the summit in any season. Visibility is never guaranteed, and road conditions can change the route."], ["Can I request vegetarian or Jain meals?", "Send your dietary requirements when enquiring. Tell us if you avoid fish stock, onion, garlic or root vegetables. We’ll check available options before you confirm."], ["Is Hindi or Tamil support available?", "Request Hindi or Tamil assistance on WhatsApp. Confirm your guide’s spoken language for the selected departure."], ["How do I confirm or change my booking?", "Ask for available seats and the final price on WhatsApp. An enquiry does not reserve seats or collect payment. Once your booking is confirmed, payments are not refunded, so please check your dates first."]],
  },
  {
    slug: 'tokyo-city-tour', name: "Tokyo City Tour", city: 'Tokyo', citySlug: 'tokyo', from: 'From Tokyo',
    photo: PHOTOS.tokyo, photoAlt: "Tokyo Tower above the city", photo2: PHOTOS.heroRight, photo2Alt: "Tokyo Skytree at dusk",
    hours: 10, price: '6,599',
    summary: "Explore Tokyo in one day, from the incense and lanterns of Asakusa to the evening crowds at Shibuya Crossing.",
    meeting: "Tokyo Station", start: '08:30', end: '18:30',
    dayTitle: "Your day in Tokyo",
    highlights: ["Kaminarimon gate, Nakamise street and Sensō-ji in Asakusa", "Lunch break in Asakusa (veg and Jain options on request)", "Tokyo Tower photo stop", "Shibuya Crossing and the Hachikō statue"],
    itinerary: [["08:30", "Tokyo Station", "Meet your group at the station. Confirm the exact exit and meeting landmark on WhatsApp before travelling."], ["09:15", "Asakusa and Sensō-ji", "Walk through the Kaminarimon gate, browse Nakamise shopping street and visit the temple grounds."], ["12:00", "Lunch in Asakusa", "Use the break to try a local restaurant. Ask in advance if you need a vegetarian or Jain meal."], ["14:00", "Tokyo Tower", "Take photos from the park around the tower. This stop allows time for the exterior only."], ["16:00", "Shibuya Crossing", "Meet by the Hachikō statue, cross the scramble and explore the surrounding streets before regrouping."], ["18:30", "Return to Tokyo Station", "Allow extra time for traffic before booking onward connections."]],
    included: "The shared tour price covers shared transport from Tokyo Station, a group guide and the return journey. Budget separately for meals, entry tickets, optional activities and travel to the meeting point.",
    faq: [["Does the tour include the Tokyo Tower observation deck?", "The route includes a street-level photo stop. Ask about admission and extra time if you want to go up the tower."], ["Can I request vegetarian or Jain meals?", "Send your dietary requirements when enquiring. Tell us if you avoid fish stock, onion, garlic or root vegetables. We’ll check available options before you confirm."], ["Is Hindi or Tamil support available?", "Request Hindi or Tamil assistance on WhatsApp. Confirm your guide’s spoken language for the selected departure."], ["How do I confirm or change my booking?", "Ask for available seats and the final price on WhatsApp. An enquiry does not reserve seats or collect payment. Once your booking is confirmed, payments are not refunded, so please check your dates first."]],
  },
  {
    slug: 'kyoto-highlights-day-tour', name: "Kyoto Highlights", city: 'Kyoto', citySlug: 'kyoto', from: 'From Kyoto',
    photo: PHOTOS.kyoto, photoAlt: "Kyoto pagoda in spring", photo2: 'kiyomizu-autumn', photo2Alt: "The pagoda of Kiyomizu-dera among red maple leaves",
    hours: 9, price: '7,149',
    summary: "Walk through the vermilion gates of Fushimi Inari, climb the historic streets of Higashiyama and explore Gion on a shared day tour from Kyoto.",
    meeting: "Kyoto Station", start: '08:00', end: '17:00',
    dayTitle: "Your day in Kyoto",
    highlights: ["Torii gate tunnels at Fushimi Inari Taisha", "Kiyomizu-dera and the Higashiyama hillside", "Craft shops on Ninenzaka and Sannenzaka", "Historic wooden streets of Gion"],
    itinerary: [["08:00", "Kyoto Station", "Meet your group at the station. Confirm the exact exit and meeting landmark on WhatsApp before travelling."], ["08:30", "Fushimi Inari Taisha", "Follow the lower path through rows of torii gates. The full summit hike is outside this itinerary."], ["11:00", "Kiyomizu-dera", "Walk uphill through Higashiyama to the temple approach and take in the hillside views."], ["13:00", "Lunch and craft shops", "Browse local ceramics and stop for lunch near the traditional lanes of Ninenzaka and Sannenzaka."], ["15:00", "Gion", "Walk the public streets near the historic wooden townhouses. Respect private lanes and local photography rules."], ["17:00", "Return to Kyoto Station", "Allow extra time for traffic before booking onward connections."]],
    included: "The shared tour price covers shared transport from Kyoto Station, a group guide and the return journey. Budget separately for meals, entry tickets, optional activities and travel to the meeting point.",
    faq: [["How much walking is involved?", "This route includes slopes, uneven paving and stairs. Let us know about mobility needs before booking so we can check alternatives."], ["Can I request vegetarian or Jain meals?", "Send your dietary requirements when enquiring. Tell us if you avoid fish stock, onion, garlic or root vegetables. We’ll check available options before you confirm."], ["Is Hindi or Tamil support available?", "Request Hindi or Tamil assistance on WhatsApp. Confirm your guide’s spoken language for the selected departure."], ["How do I confirm or change my booking?", "Ask for available seats and the final price on WhatsApp. An enquiry does not reserve seats or collect payment. Once your booking is confirmed, payments are not refunded, so please check your dates first."]],
  },
  {
    slug: 'osaka-nara-day-tour', name: "Osaka & Nara", city: 'Osaka', alsoCity: 'Nara', citySlug: 'osaka', from: 'From Osaka',
    photo: PHOTOS.osaka, photoAlt: "Osaka Castle", photo2: 'nara-buddha', photo2Alt: "The Great Buddha inside Tōdai-ji in Nara",
    hours: 10, price: '7,699',
    summary: "Start at Osaka Castle, meet the deer of Nara Park and visit Tōdai-ji before returning to the neon signs of Dotonbori.",
    meeting: "Osaka Station", start: '08:30', end: '18:30',
    dayTitle: "Your day in Osaka and Nara",
    highlights: ["Osaka Castle grounds and moats", "Nara Park and its free-roaming deer", "Tōdai-ji temple approach", "Evening walk in Dotonbori"],
    itinerary: [["08:30", "Osaka Station", "Meet your group at the station. Confirm the exact exit and meeting landmark on WhatsApp before travelling."], ["09:00", "Osaka Castle grounds", "Walk beside the moats and photograph the castle exterior before departing for Nara."], ["11:30", "Nara Park", "Watch the deer from a safe distance and take a lunch break near the park. Keep food and paper maps tucked away."], ["14:00", "Tōdai-ji", "Walk through the temple approach. Confirm entry to the Great Buddha Hall when arranging your visit."], ["17:00", "Dotonbori", "Return to Osaka for a walk beside the canal and photos at the famous neon signs."], ["18:30", "Return to Osaka Station", "Allow extra time for traffic before booking onward connections."]],
    included: "The shared tour price covers shared transport from Osaka Station, a group guide and the return journey. Budget separately for meals, entry tickets, optional activities and travel to the meeting point.",
    faq: [["Is the deer park suitable for children?", "Keep children close and give the deer space. They are wild animals and can push or nip, particularly around food."], ["Can I request vegetarian or Jain meals?", "Send your dietary requirements when enquiring. Tell us if you avoid fish stock, onion, garlic or root vegetables. We’ll check available options before you confirm."], ["Is Hindi or Tamil support available?", "Request Hindi or Tamil assistance on WhatsApp. Confirm your guide’s spoken language for the selected departure."], ["How do I confirm or change my booking?", "Ask for available seats and the final price on WhatsApp. An enquiry does not reserve seats or collect payment. Once your booking is confirmed, payments are not refunded, so please check your dates first."]],
  },
];

// Merge the extra page detail (pricing for shared, private and group tours, costs on the day, FAQs).
const COMMON_FAQ = [
  ["Can I request vegetarian or Jain meals?", "Send your dietary requirements when enquiring. Tell us if you avoid fish stock, onion, garlic or root vegetables. We’ll check available options before you confirm."],
  ["Is Hindi or Tamil support available?", "Request Hindi or Tamil assistance on WhatsApp. Confirm your guide’s spoken language for the selected departure."],
  ["How do I confirm or change my booking?", "Ask for available seats and the final price on WhatsApp. An enquiry does not reserve seats or collect payment. Once your booking is confirmed, payments are not refunded, so please check your dates first."],
];
const rupees = (n) => '₹' + n.toLocaleString('en-IN');
for (const x of EXTRA_TOURS) {
  const { d } = x;
  const price = Number(x.price.replace(/,/g, ''));
  const unit = d.unit ?? (d.walking ? 'group' : 'vehicle');
  const tourName = /tour|walk/i.test(x.name) ? x.name : `${x.name} tour`;
  const lc = (w) => (/^(Lunch|Dinner|Train|Metro|Return|Snacks|Extra|Deer|Tea|Black)\b/.test(w) ? w[0].toLowerCase() + w.slice(1) : w);
  const yen = (n) => '¥' + n.toLocaleString('en-IN');
  const onDay = d.payOnDay.filter((r) => r[1] > 0).map((r) => `${lc(r[0].replace(/ \([^)]*\)/g, '').replace(/^Lunch: .*/, 'Lunch'))} (${r[1] === r[2] ? yen(r[1]) : `${yen(r[1])} to ${yen(r[2])}`})`).slice(0, 2).join(' and ');
  // Price question first, built from the numbers so it always matches the tables.
  d.faq = [[`How much does the ${tourName} cost?`, `The guide price for the shared tour is ${rupees(price)} per adult and ${rupees(d.childPrice)} per child (3 to 11). A private tour for up to ${d.private[0].guests[1]} guests is ${rupees(d.private[0].total)} per ${unit}, and groups of 10 to 45 pay from ${rupees(d.group[d.group.length - 1].pp)} per person.${onDay ? ` Not included, paid on the day: ${onDay}.` : ''}`]];
  d.keyword = x.d.h1;
  x.faq = [...x.faq, ...COMMON_FAQ];
  TOURS.push(x);
}
// Tours shown first on the home page and the Tours page ("Recommended"). The rest follow in the order above.
const FIRST = ['mt-fuji-kawaguchiko-day-tour', 'tokyo-city-tour', 'kamakura-enoshima-day-tour', 'tokyo-vegetarian-food-tour', 'mt-fuji-hakone-day-tour', 'kyoto-highlights-day-tour', 'osaka-nara-day-tour', 'kyoto-nara-day-tour'];
const rank = (t) => (FIRST.includes(t.slug) ? FIRST.indexOf(t.slug) : FIRST.length);
TOURS.sort((a, b) => rank(a) - rank(b));
for (const t of TOURS) Object.assign(t, { d: t.d ?? DETAILS[t.slug], priceNum: Number(t.price.replace(/,/g, '')) });

export const INCLUDED = ['Group guide for the day', 'Shared transport from the meeting point', 'Return journey to the meeting point'];
export const NOT_INCLUDED = ['Meals and snacks (we suggest veg and Jain places)', 'Entry tickets and optional activities', 'Travel to the meeting point and hotel transfers', 'Personal shopping'];

export const CITIES = [
  { slug: 'tokyo', name: 'Tokyo', photo: PHOTOS.tokyoCity, banner: PHOTOS.tokyo, hero: 'shibuya-neon',
    intro: 'Tokyo is where most Indian travellers start their Japan trip. It mixes quiet temples and shrines with neon streets, great shopping and some of the easiest vegetarian food in Japan.',
    facts: { stay: ['3 to 4 nights', 'With one day trip'], reach: ['Fly in', 'To Haneda or Narita airport', 'plane'], months: ['Late March to April', 'Also good in November'], veg: ['Easy to find', 'Many Indian restaurants'] },
    sights: [
      { name: 'Asakusa and Sensō-ji', photo: 'sensoji-gate', alt: 'Gate at Sensō-ji temple in Asakusa', text: 'The oldest temple in Tokyo, with a street of snack and gift shops.', fee: 'Free', time: '1 to 1.5 hours' },
      { name: 'Shibuya Crossing', photo: 'shibuya-crossing', alt: 'People on the Shibuya scramble crossing at night', text: 'The famous crossing, best after dark when the signs light up.', fee: 'Free', time: 'About 1 hour' },
      { name: 'Meiji Shrine', photo: 'meiji-gate', alt: 'The wooden torii gate at Meiji Shrine', text: 'A forest walk to a calm shrine, right beside busy Harajuku.', fee: 'Free', time: 'About 1 hour' },
      { name: 'Tokyo Tower', photo: 'day-tokyo', alt: 'Tokyo Tower at sunset', text: 'The red tower and its city view. From January 2027 you may see scaffolding.', fee: '¥1,500 to go up', time: '1 to 1.5 hours' },
      { name: 'teamLab Planets', photo: 'teamlab-lamps', alt: 'Glowing lights in a teamLab digital art room', text: 'Digital art you walk through barefoot. Book your time slot early.', fee: 'From ¥3,800', time: 'About 2 hours' },
      { name: 'Odaiba and Rainbow Bridge', photo: 'rainbow-bridge', alt: 'Rainbow Bridge and Tokyo Bay at night', text: 'A seaside park with city views across the bay.', fee: 'Free', time: 'About 2 hours' },
    ],
    bestFor: 'First-time visitors, shopping, food and city life' },
  { slug: 'mt-fuji', name: 'Mt Fuji', photo: PHOTOS.fujiCity, banner: PHOTOS.fuji,
    intro: "Mt Fuji is Japan's highest and most famous mountain. A day trip from Tokyo takes you to the lakes and viewpoints at its base, with Hakone's hot springs nearby.",
    facts: { stay: ['Day trip', 'Or stay 1 night'], reach: ['About 2 hours', 'By road from Tokyo', 'car'], months: ['Nov to Feb', 'For clear views of Mt Fuji'], veg: ['Few choices', 'Plan ahead'] },
    sights: [
      { name: 'Chureito Pagoda', photo: 'chureito-pagoda', alt: 'Chureito Pagoda with Mt Fuji behind', text: 'The classic pagoda and mountain view, up about 400 steps.', fee: 'Free', time: '1 to 1.5 hours' },
      { name: 'Lake Kawaguchiko', photo: 'oishi-park', alt: 'Mt Fuji from Oishi Park on Lake Kawaguchiko', text: 'Lakeside gardens at Oishi Park, with lavender in summer.', fee: 'Free', time: '1 to 2 hours' },
      { name: 'Oshino Hakkai', photo: 'oshino-hakkai', alt: 'Spring ponds and thatched houses at Oshino Hakkai with Mt Fuji', text: 'Clear spring ponds and thatched houses in a small village.', fee: 'Free', time: 'About 1 hour' },
      { name: 'Lake Ashi cruise', photo: 'lake-ashi-ship', alt: 'A pirate ship cruise boat on Lake Ashi', text: 'Cross the lake in Hakone on a pirate ship.', fee: '¥1,700 one way', time: 'About 1 hour' },
      { name: 'Hakone Shrine', photo: 'day-hakone', alt: 'The red gate of Hakone Shrine in Lake Ashi', text: 'A forest shrine with a red gate standing in the water.', fee: 'Free', time: 'About 45 minutes' },
      { name: 'Owakudani', photo: 'owakudani', alt: 'Steam rising from Owakudani valley', text: 'A steaming volcanic valley. The ropeway gives the best view.', fee: 'Ropeway ¥2,000 one way', time: 'About 1 hour' },
    ],
    bestFor: 'Nature, photos and a break from the city' },
  { slug: 'kamakura', name: 'Kamakura', photo: 'kamakura-buddha', banner: 'kamakura-buddha',
    intro: 'Kamakura is a seaside town about an hour by train from Tokyo, known for its 13-metre Great Buddha. Old temples, a lively snack street and the island of Enoshima fit into one day.',
    facts: { stay: ['Day trip', 'From Tokyo'], reach: ['About 1 hour', 'By train from Tokyo', 'train'], months: ['June', 'Also November to February'], veg: ['Tofu and curry', 'And sweet potato snacks'] },
    sights: [
      { name: 'The Great Buddha', photo: 'kamakura-buddha', alt: 'The Great Buddha of Kamakura', text: 'A 13-metre bronze Buddha that sits in the open air.', fee: '¥300', time: 'About 45 minutes' },
      { name: 'Hase-dera temple', photo: 'hasedera-gate', alt: 'The lantern and pine tree at the gate of Hase-dera', text: 'Gardens, a cave and a view over the sea.', fee: '¥400', time: 'About 1 hour' },
      { name: 'Tsurugaoka Hachimangu', photo: 'hachimangu', alt: 'Stone steps up to Tsurugaoka Hachimangu shrine', text: 'The main shrine of the town, near the shops of Komachi street.', fee: 'Free', time: 'About 1 hour' },
      { name: 'Enoshima island', photo: 'enoshima', alt: 'Enoshima island at sunset', text: 'A small island with shrines, sea air and sunset views.', fee: 'Free', time: 'About 2 hours' },
    ],
    bestFor: 'Temples, the sea and an easy day out of Tokyo' },
  { slug: 'kyoto', name: 'Kyoto', photo: PHOTOS.kyotoCity, banner: PHOTOS.kyoto,
    intro: "Kyoto was Japan's capital for over a thousand years. Its temples, shrines and old wooden streets make it the best place to see traditional Japan.",
    facts: { stay: ['2 to 3 nights', 'With a day in Nara'], reach: ['2 h 15 min', 'By bullet train from Tokyo', 'train'], months: ['Early April', 'Also good in November'], veg: ['Good', 'Plus temple food'] },
    sights: [
      { name: 'Fushimi Inari shrine', photo: 'torii-path', alt: 'Red torii gates at Fushimi Inari', text: 'Thousands of red gates up a hillside. Quietest before 8 am.', fee: 'Free', time: '1 to 2 hours' },
      { name: 'Kiyomizu-dera temple', photo: 'kiyomizu', alt: 'The red halls and pagoda of Kiyomizu-dera', text: 'A wooden temple stage above the city, with old shopping lanes below.', fee: '¥500', time: 'About 1.5 hours' },
      { name: 'Kinkaku-ji, the Golden Pavilion', photo: 'kinkakuji', alt: 'The Golden Pavilion beside its pond', text: 'A gold-covered pavilion reflected in a pond.', fee: '¥500', time: 'About 45 minutes' },
      { name: 'Arashiyama bamboo grove', photo: 'bamboo-grove', alt: 'The path through the Arashiyama bamboo grove', text: 'A path through tall bamboo, close to the river and a Zen garden.', fee: 'Free', time: '1 to 2 hours' },
      { name: 'Gion district', photo: 'gion-lane', alt: 'A lane of wooden houses in Gion in the evening', text: 'Old wooden teahouse streets, at their best in the evening.', fee: 'Free', time: 'About 1 hour' },
      { name: 'Ginkaku-ji, the Silver Pavilion', photo: 'ginkakuji', alt: 'Moss garden and pond at Ginkaku-ji', text: 'A quiet moss garden at the start of the Philosopher’s Path.', fee: '¥1,000', time: 'About 1 hour' },
    ],
    bestFor: 'Temples, culture and history' },
  { slug: 'osaka', name: 'Osaka', photo: PHOTOS.osakaCity, banner: PHOTOS.osaka,
    intro: "Osaka is Japan's food capital and a lively, friendly city. It is also the easiest base for day trips to Kyoto and Nara.",
    facts: { stay: ['1 to 2 nights', 'Easy base for Nara and Kyoto'], reach: ['30 minutes', 'By train from Kyoto', 'train'], months: ['Early April', 'Also good in November'], veg: ['Indian restaurants', 'Ask first at food stalls'] },
    sights: [
      { name: 'Osaka Castle', photo: 'view5', alt: 'Osaka Castle above its stone walls', text: 'A grand castle in a large park. The park is free.', fee: 'Tower ¥1,200', time: 'About 1.5 hours' },
      { name: 'Dotonbori', photo: 'dotonbori', alt: 'Neon signs along Dotonbori in Osaka', text: 'Bright signs, a canal and street food. Go in the evening.', fee: 'Free', time: '1 to 2 hours' },
      { name: 'Shinsekai', photo: 'shinsekai', alt: 'Shinsekai street and Tsūtenkaku tower', text: 'A colourful old quarter around Tsūtenkaku tower.', fee: 'Free', time: 'About 1 hour' },
      { name: 'Umeda Sky Building', photo: 'umeda-sky', alt: 'The twin towers of the Umeda Sky Building', text: 'Two towers joined at the top by an open-air viewing deck.', fee: '¥2,000', time: 'About 1 hour' },
    ],
    bestFor: 'Food, nightlife and day trips' },
  { slug: 'nara', name: 'Nara', photo: PHOTOS.naraCity, banner: PHOTOS.nara,
    intro: "Nara was Japan's first permanent capital. Today it is loved for the deer that roam its park and for some of the country's oldest temples.",
    facts: { stay: ['Half or full day', 'Sights are close together'], reach: ['Under 1 hour', 'By train from Osaka or Kyoto', 'train'], months: ['April', 'Also good in November'], veg: ['Few choices', 'Ask first'] },
    sights: [
      { name: 'Nara Park and its deer', photo: 'view6', alt: 'A deer in Nara Park', text: 'Hundreds of deer walk freely here. Deer crackers cost ¥200.', fee: 'Free', time: '1 to 1.5 hours' },
      { name: 'Tōdai-ji and the Great Buddha', photo: 'todaiji', alt: 'The Great Buddha Hall of Tōdai-ji', text: 'A giant wooden hall with one of the largest Buddhas in Japan.', fee: '¥800', time: 'About 1 hour' },
      { name: 'Kasuga Taisha shrine', photo: 'kasuga-lanterns', alt: 'Bronze lanterns at Kasuga Taisha', text: 'A forest shrine with 3,000 lanterns.', fee: 'Inner area ¥700', time: 'About 1 hour' },
    ],
    bestFor: 'Families, kids and history' },
];

export const GUIDES = [
  { slug: 'japan-7-day-plan', tours: ['tokyo-city-tour', 'mt-fuji-kawaguchiko-day-tour', 'kamakura-enoshima-day-tour', 'kyoto-highlights-day-tour'], title: 'Your first Japan trip: a 7-night plan', photo: 'chureito-pagoda', desc: 'A day-by-day first trip from India with Tokyo, Mt Fuji, Kamakura, Kyoto and Osaka: what to book first, which days are easy alone and where a guide helps.' },
  { slug: 'japan-trip-cost-from-india', tours: ['mt-fuji-kawaguchiko-day-tour', 'kamakura-enoshima-day-tour', 'asakusa-ueno-half-day-tour'], title: 'Japan trip cost from India', photo: 'sensoji-gate', desc: 'What a week in Japan costs per person in rupees: flights, visa, hotels, food, trains and day tours, for a careful and a comfortable budget.' },
  { slug: 'japan-visa-for-indians', tours: ['tokyo-city-tour', 'mt-fuji-hakone-day-tour', 'kyoto-highlights-day-tour'], title: 'Japan visa for Indians', photo: PHOTOS.guideVisa, desc: 'How Indian passport holders apply for a Japan tourist visa, what documents you need and how early to apply.' },
  { slug: 'best-time-to-visit-japan', tours: ['mt-fuji-kawaguchiko-day-tour', 'nikko-day-tour', 'kyoto-temples-gardens-tour'], title: 'When to visit Japan', photo: PHOTOS.guideSeason, desc: 'Cherry blossoms, summer festivals, autumn colours or snow: the best months to visit Japan, with dates to know for April and May 2027.' },
  { slug: 'vegetarian-food-in-japan', tours: ['tokyo-vegetarian-food-tour', 'osaka-street-food-night-tour', 'kyoto-arashiyama-kinkakuji-tour'], title: 'Vegetarian food in Japan', photo: PHOTOS.guideFood, desc: 'How to eat veg and Jain food in Japan, which dishes to watch out for and the words that help when you order.' },
  { slug: 'tokyo-or-kyoto', tours: ['tokyo-city-tour', 'kyoto-highlights-day-tour', 'kyoto-nara-day-tour'], title: 'Tokyo or Kyoto?', photo: PHOTOS.guideTokyoKyoto, desc: 'Short on days? How Tokyo and Kyoto compare, and how to split your time between them.' },
  { slug: 'money-and-taxes-in-japan', tours: ['tokyo-city-tour', 'asakusa-ueno-half-day-tour', 'osaka-city-tour'], title: 'Money and taxes in Japan', photo: 'shibuya-neon', desc: 'Cash, cards, train cards, the new airport tax refund, the ¥3,000 departure tax and hotel taxes, explained for Indian travellers.' },
  { slug: 'trains-and-luggage-in-japan', tours: ['tokyo-city-tour', 'asakusa-ueno-half-day-tour', 'hiroshima-miyajima-day-tour'], title: 'Trains and luggage in Japan', photo: 'shinkansen', desc: 'Train cards, bullet train tickets, big suitcase rules, luggage delivery and child fares, explained for Indian families.' },
];
