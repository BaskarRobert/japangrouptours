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

export const TOURS = [
  { name: 'Tokyo City Tour', city: 'Tokyo', photo: PHOTOS.tokyo, hours: 10, rating: '4.9', reviews: '1,200+', price: '5,999' },
  { name: 'Mt Fuji & Hakone', city: 'Mt Fuji', photo: PHOTOS.fuji, hours: 11, rating: '4.9', reviews: '980+', price: '7,499' },
  { name: 'Kyoto Highlights', city: 'Kyoto', photo: PHOTOS.kyoto, hours: 10, rating: '4.8', reviews: '870+', price: '6,499' },
  { name: 'Osaka & Nara', city: 'Osaka', photo: PHOTOS.osaka, hours: 10, rating: '4.8', reviews: '760+', price: '6,999' },
];

export const CITIES = [
  { name: 'Tokyo', photo: PHOTOS.tokyoCity },
  { name: 'Mt Fuji', photo: PHOTOS.fujiCity },
  { name: 'Kyoto', photo: PHOTOS.kyotoCity },
  { name: 'Osaka', photo: PHOTOS.osakaCity },
  { name: 'Nara', photo: PHOTOS.nara },
];
