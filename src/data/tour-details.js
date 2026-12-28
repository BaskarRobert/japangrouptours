// Extra detail for each tour page: the three ways to book (shared, private, own group),
// costs paid on the day, practical notes and extra FAQs.
//
// HOW PRICES WORK
// - Shared: per person, joining other travellers. Child = age 3 to 11. Under 3 travel free on a lap.
// - Private: per vehicle, for your party only. Includes guide, driver, fuel, tolls and parking.
// - Own group: per person for 10 to 45 guests, with a private coach and guide just for your group.
// Prices are guide prices in rupees worked out from Japanese yen rates seen in Dec 2026
// (about ¥1 = ₹0.57). Replace them with your real operator costs and margin.

export const YEN_TO_INR = 0.571; // 18 Dec 2026 market rate, used only for the "approx ₹" hints
export const RATE_DATE = 'Dec 2026';

export const BOOKING_TYPES = {
  shared: {
    label: 'Shared tour',
    short: 'Join a small group',
    basis: 'per person',
    bestFor: 'Couples, solo travellers and small families on a budget',
  },
  private: {
    label: 'Private tour',
    short: 'Just your family or friends',
    basis: 'per vehicle',
    bestFor: 'Families with elders or kids, honeymooners and anyone who wants their own pace',
  },
  group: {
    label: 'Your own group',
    short: '10 to 45 guests',
    basis: 'per person',
    bestFor: 'Extended families, friends, office trips, clubs and wedding parties',
  },
};

// Shown in the comparison table on every tour page and on /tours/.
export const COMPARE_ROWS = [
  ['How you pay', 'Per person', 'Per vehicle (up to 9 guests)', 'Per person (10 to 45 guests)'],
  ['Who you travel with', 'Other travellers, up to 24 per group', 'Only your party', 'Only your group'],
  ['Pick-up', 'Fixed meeting point at a main station', 'Your hotel in the city', 'Your hotel or one meeting point'],
  ['Route and timing', 'Fixed itinerary', 'Change stops and timing on the day', 'Planned with you in advance'],
  ['Guide', 'English guide, Hindi or Tamil help on WhatsApp', 'Your own English guide (Hindi guide on request)', 'Your own guide (Hindi guide on request)'],
  ['Book ahead', '2 days or more', '7 days or more', '21 days or more'],
];

export const CANCELLATION = {
  short: 'No refunds after your booking is confirmed.',
  guest: 'Payments are not refunded once your booking is confirmed. This covers cancelling, arriving late and not turning up, for shared, private and group tours. Please check your dates, visa and flights before you confirm.',
  operator: 'If the operator cancels a tour, for example for a typhoon, heavy snow or road closures, we message you straight away to arrange another date.',
};

export const DETAILS = {
  'mt-fuji-hakone-day-tour': {
    h1: 'Mt Fuji & Hakone Day Tour from Tokyo',
    seoTitle: 'Mt Fuji & Hakone Day Tour from Tokyo, Prices in ₹',
    keyword: 'Mt Fuji day tour from Tokyo',
    duration: '11 hours',
    durationAdj: 'an 11-hour',
    distance: 'About 250 km round trip by road',
    groupSize: 'Up to 24 guests on the shared tour',
    languages: 'English guide · Hindi and Tamil help on WhatsApp',
    childPrice: 5499,
    private: [
      { guests: [1, 3], vehicle: 'Toyota Alphard or similar', total: 85999 },
      { guests: [4, 6], vehicle: 'Alphard or Hiace (6 seats)', total: 99999 },
      { guests: [7, 9], vehicle: 'Toyota Hiace van', total: 114999 },
    ],
    group: [
      { guests: [10, 19], vehicle: 'Microbus', pp: 10999 },
      { guests: [20, 29], vehicle: 'Medium coach', pp: 8499 },
      { guests: [30, 45], vehicle: 'Large coach', pp: 6999 },
    ],
    payOnDay: [
      ['Lunch at Oshino Hakkai or Hakone', 1500, 2500, 'Rice sets and snacks. Noodle soups usually contain fish stock, so tell us your diet'],
      ['Lake Ashi sightseeing cruise (optional)', 1700, 1700, 'One way, adult fare'],
      ['Oshino Hakkai ponds and Lake Kawaguchiko', 0, 0, 'Free to visit'],
    ],
    privateExtras: ['Add Chureito Pagoda or the Hakone Ropeway', 'Start from your hotel anywhere in central Tokyo', 'Child seats on request'],
    bring: ['Warm layer: it is 8 to 10°C colder at the lakes than in Tokyo', 'Comfortable walking shoes', 'Some cash in yen for small shops', 'Passport, needed for tax-free shopping'],
    access: 'Mostly flat paths with a few slopes. Suitable for elders who can walk 20 minutes at a time. Tell us about wheelchairs so we can check the vehicle.',
    bestTime: 'November to February has the clearest views of Mt Fuji. Late March to mid April adds cherry blossom.',
    faq: [
      ['How much does a Mt Fuji day tour from Tokyo cost?', 'The guide price for the shared tour is ₹7,499 per adult and ₹5,499 per child (3 to 11). A private tour for up to 3 guests is ₹85,999 per vehicle, which includes the guide, driver, tolls and parking. Lunch and the optional Lake Ashi cruise are paid on the day.'],
      ['Does this tour go to the Mt Fuji 5th Station?', 'No. This tour stays around the lakes, where you can see the whole mountain. On a private tour you can ask for the 5th Station, but the road can close for snow or ice, mostly from December to early April.'],
      ['What if Mt Fuji is hidden by clouds?', 'The tour still runs, and we cannot refund a cloudy day. November to February has the clearest skies. Check the forecast a few days ahead and keep Mt Fuji on a flexible day of your trip before you confirm.'],
      ['Is it better to take a shared or private Mt Fuji tour?', 'Shared is the cheapest way to go at ₹7,499 per adult. A private tour costs more (about ₹17,000 to ₹25,000 per person for 4 to 6 guests) but gives you hotel pick-up, your own car and your own pace, which helps a lot with elders and small children.'],
    ],
  },
  'tokyo-city-tour': {
    h1: 'Tokyo City Day Tour',
    seoTitle: 'Tokyo City Day Tour: Asakusa to Shibuya, Prices in ₹',
    keyword: 'Tokyo city tour',
    duration: '10 hours',
    durationAdj: 'a 10-hour',
    distance: 'Across central Tokyo by road',
    groupSize: 'Up to 24 guests on the shared tour',
    languages: 'English guide · Hindi and Tamil help on WhatsApp',
    childPrice: 4499,
    private: [
      { guests: [1, 3], vehicle: 'Toyota Alphard or similar', total: 74999 },
      { guests: [4, 6], vehicle: 'Alphard or Hiace (6 seats)', total: 84999 },
      { guests: [7, 9], vehicle: 'Toyota Hiace van', total: 97999 },
    ],
    group: [
      { guests: [10, 19], vehicle: 'Microbus', pp: 8999 },
      { guests: [20, 29], vehicle: 'Medium coach', pp: 6999 },
      { guests: [30, 45], vehicle: 'Large coach', pp: 5499 },
    ],
    payOnDay: [
      ['Lunch in Asakusa', 1200, 2000, 'Veg and Jain friendly places on request'],
      ['Tokyo Tower deck (optional)', 1500, 1500, 'Adult ticket, if you want to go up'],
      ['Sensō-ji temple, Shibuya Crossing', 0, 0, 'Free to visit'],
    ],
    privateExtras: ['Add Meiji Shrine, teamLab or Akihabara', 'Pick-up from your hotel anywhere in central Tokyo', 'Shopping stops at Ginza or Shinjuku'],
    bring: ['Comfortable walking shoes: you will walk 8,000 to 12,000 steps', 'A light scarf or shawl for temples', 'Some cash in yen for street snacks', 'Passport for tax-free shopping (the tax is refunded at the airport)'],
    access: 'Pavements are flat and smooth. Stations and Tokyo Tower have lifts. Good for elders and pushchairs.',
    bestTime: 'Any time of year. Late March to early April for cherry blossom, November for autumn colours.',
    faq: [
      ['How much is a Tokyo city tour for Indian travellers?', 'The guide price for the shared Tokyo city tour is ₹5,999 per adult and ₹4,499 per child. A private tour by car for up to 3 guests is ₹74,999 per vehicle. Lunch and the optional Tokyo Tower ticket are extra.'],
      ['Is Tokyo Tower covered for repair work in 2027?', 'It may be, in part. Tokyo Tower has steel painting work planned from January 2027, with no end date announced yet. You may see scaffolding and nets on the outside. We have not seen any notice that the viewing deck will close. If tower photos matter to you, ask us before you book.'],
      ['Can we do the Tokyo tour with elderly parents?', 'Yes. The route is flat and well paved. For elders, a private tour is easier because the car waits near each stop and you can rest whenever you like.'],
    ],
  },
  'kyoto-highlights-day-tour': {
    h1: 'Kyoto Highlights Day Tour',
    seoTitle: 'Kyoto Day Tour: Fushimi Inari & Kiyomizu-dera',
    keyword: 'Kyoto day tour',
    duration: '9 hours',
    durationAdj: 'a 9-hour',
    distance: 'Around eastern and southern Kyoto',
    groupSize: 'Up to 24 guests on the shared tour',
    languages: 'English guide · Hindi and Tamil help on WhatsApp',
    childPrice: 4799,
    private: [
      { guests: [1, 3], vehicle: 'Toyota Alphard or similar', total: 69999 },
      { guests: [4, 6], vehicle: 'Alphard or Hiace (6 seats)', total: 79999 },
      { guests: [7, 9], vehicle: 'Toyota Hiace van', total: 92999 },
    ],
    group: [
      { guests: [10, 19], vehicle: 'Microbus', pp: 8499 },
      { guests: [20, 29], vehicle: 'Medium coach', pp: 6499 },
      { guests: [30, 45], vehicle: 'Large coach', pp: 5299 },
    ],
    payOnDay: [
      ['Kiyomizu-dera entry', 500, 500, 'Adult. Children ¥200'],
      ['Lunch near Ninenzaka', 1200, 2000, 'Tofu set meals are common in Kyoto. Ask for no fish stock'],
      ['Fushimi Inari, Gion', 0, 0, 'Free to visit'],
    ],
    privateExtras: ['Add Kinkaku-ji or the Arashiyama bamboo grove', 'Pick-up from Kyoto or Osaka hotels', 'Kimono rental stop on request'],
    bring: ['Shoes with good grip for slopes and stone steps', 'Socks without holes: some halls ask you to remove shoes', 'Some cash in yen for entry tickets', 'Umbrella in June and September'],
    access: 'Slopes and steps at Fushimi Inari and Kiyomizu-dera. A private tour can drop elders close to each entrance.',
    bestTime: 'Late March to early April for cherry blossom and mid to late November for autumn leaves. Go early in the day to avoid crowds.',
    faq: [
      ['How much does a Kyoto day tour cost?', 'The guide price for the shared Kyoto tour is ₹6,499 per adult and ₹4,799 per child. A private tour by car for up to 3 guests is ₹69,999 per vehicle. Kiyomizu-dera entry (¥500) and lunch are paid on the day.'],
      ['Can I do this Kyoto tour from Osaka?', 'Yes. Kyoto Station is 15 minutes from Osaka by Shinkansen or 30 minutes by JR Special Rapid. A private tour can pick you up from your Osaka hotel.'],
    ],
  },
  'osaka-nara-day-tour': {
    h1: 'Osaka & Nara Day Tour',
    seoTitle: 'Osaka & Nara Day Tour: Castle, Deer, Tōdai-ji',
    keyword: 'Osaka and Nara day tour',
    duration: '10 hours',
    durationAdj: 'a 10-hour',
    distance: 'About 80 km round trip by road',
    groupSize: 'Up to 24 guests on the shared tour',
    languages: 'English guide · Hindi and Tamil help on WhatsApp',
    childPrice: 5199,
    private: [
      { guests: [1, 3], vehicle: 'Toyota Alphard or similar', total: 77999 },
      { guests: [4, 6], vehicle: 'Alphard or Hiace (6 seats)', total: 87999 },
      { guests: [7, 9], vehicle: 'Toyota Hiace van', total: 99999 },
    ],
    group: [
      { guests: [10, 19], vehicle: 'Microbus', pp: 9499 },
      { guests: [20, 29], vehicle: 'Medium coach', pp: 7499 },
      { guests: [30, 45], vehicle: 'Large coach', pp: 5999 },
    ],
    payOnDay: [
      ['Tōdai-ji Great Buddha Hall', 800, 800, 'Adult. Children 6 to 12 ¥400'],
      ['Osaka Castle main tower (optional)', 1200, 1200, 'Adult. Under 15 free with passport'],
      ['Deer crackers in Nara Park', 200, 200, 'Optional, one bundle'],
      ['Lunch in Nara', 1200, 2000, 'Rice sets and cafés near the park. Tell us if you are vegetarian'],
    ],
    privateExtras: ['Go inside Osaka Castle or add Kasuga Taisha shrine', 'Pick-up from Osaka or Kyoto hotels', 'Evening street food walk in Dotonbori'],
    bring: ['Comfortable walking shoes', 'A bag that closes: deer will try to eat paper and snacks', 'Some cash in yen for entry tickets', 'Hand wipes after feeding the deer'],
    access: 'Mostly flat. The castle grounds have a long walk from the car park. Nara Park paths are gravel in places.',
    bestTime: 'Spring and autumn are the most pleasant. In summer, start early: Nara Park has little shade.',
    faq: [
      ['How much is an Osaka and Nara day tour?', 'The guide price for the shared tour is ₹6,999 per adult and ₹5,199 per child. A private tour for up to 3 guests is ₹77,999 per vehicle. Tōdai-ji entry (¥800), deer crackers and lunch are paid on the day.'],
      ['How much time do we get in Nara?', 'About four and a half hours, from 11:30 to about 16:00. That covers lunch, Nara Park and the deer, and Tōdai-ji, before the one-hour drive back to Dotonbori.'],
    ],
  },
};

const fmt = (n) => n.toLocaleString('en-IN');
export const inr = (n) => '₹' + fmt(n);
export const yenToInr = (y) => Math.round((y * YEN_TO_INR) / 10) * 10;

// The lowest price per person for each booking type, for headings, cards and schema.
export const fromPrices = (d, sharedAdult) => ({
  shared: sharedAdult,
  private: Math.round(d.private[d.private.length - 1].total / d.private[d.private.length - 1].guests[1]),
  privateVehicle: d.private[0].total,
  group: d.group[d.group.length - 1].pp,
});
