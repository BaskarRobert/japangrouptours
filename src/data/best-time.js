// "When should you visit Japan?" on the home page (src/components/BestTime.astro).
// Climate: 1991 to 2020 monthly normals from the Japan Meteorological Agency.
// https://www.data.jma.go.jp/stats/data/en/normal/normal.html (credit the source when showing them)
// Each month is [day high °C, night low °C, rain mm, sunshine hours in the month].
// The calendar runs from today for 12 months, so dates here have no year. Check SEASONS, HOLIDAYS and PICKS once a year.

export const PLACES = [
  {
    name: 'Tokyo', at: 'in Tokyo', tours: 'in Tokyo', lat: 35.69, lon: 139.75,
    photos: ["day-tokyo", "day-tokyo", "hero-tokyo", "hero-tokyo", "sensoji-gate", "rainbow-bridge", "sensoji-gate", "sensoji-gate", "rainbow-bridge", "day-tokyo", "day-tokyo", "rainbow-bridge"],
    climate: [[9.8, 1.2, 59.7, 192.6], [10.9, 2.1, 56.5, 170.4], [14.2, 5.0, 116.0, 175.3], [19.4, 9.8, 133.7, 178.8], [23.6, 14.6, 139.7, 179.6], [26.1, 18.5, 167.8, 124.2], [29.9, 22.4, 156.2, 151.4], [31.3, 23.5, 154.7, 174.2], [27.5, 20.3, 224.9, 126.7], [22.0, 14.8, 234.8, 129.4], [16.7, 8.8, 96.3, 149.8], [12.0, 3.8, 57.9, 174.4]],
  },
  {
    name: 'Mt Fuji', at: 'at Lake Kawaguchi', tours: 'for Mt Fuji', lat: 35.5, lon: 138.76,
    photos: ["chureito-pagoda", "oishi-park", "hero-fuji", "hero-fuji", "oishi-park", "oishi-park", "oishi-park", "oishi-park", "oishi-park", "chureito-pagoda", "chureito-pagoda", "chureito-pagoda"],
    climate: [[5.5, -5.7, 60.9, 212.3], [6.6, -4.8, 55.4, 190.7], [10.5, -1.3, 107.6, 185.7], [16.1, 3.7, 106.1, 185.5], [20.6, 8.9, 123.2, 181.0], [23.0, 13.7, 157.1, 122.8], [27.2, 18.0, 178.4, 148.4], [28.1, 18.5, 176.8, 165.2], [23.8, 14.8, 264.7, 122.5], [18.3, 8.7, 230.0, 134.4], [13.8, 2.2, 76.0, 165.8], [8.5, -2.9, 49.8, 199.9]],
    picks: {
      2: [24, 'Cold mornings and clear views. Blossom comes in April here.'],
      3: [10, 'Blossom by the lake is usually near its best.'],
      6: [21, 'Cooler than the cities, and the rainy season has usually ended.'],
      7: [21, 'Cooler than the cities, and after the busy Obon holidays.'],
      10: [6, 'Red leaves by the lake are usually near their best.'],
    },
  },
  {
    name: 'Kyoto', at: 'in Kyoto', tours: 'in Kyoto', lat: 35.01, lon: 135.73,
    photos: ["ginkakuji", "ginkakuji", "day-kyoto", "day-kyoto", "kinkakuji", "gion-lane", "bamboo-grove", "bamboo-grove", "gion-lane", "kinkakuji", "kinkakuji", "ginkakuji"],
    climate: [[9.1, 1.5, 53.3, 123.5], [10.0, 1.6, 65.1, 122.2], [14.1, 4.3, 106.2, 155.4], [20.1, 9.2, 117.0, 177.3], [25.1, 14.5, 151.4, 182.4], [28.1, 19.2, 199.7, 133.1], [32.0, 23.6, 223.6, 142.7], [33.7, 24.7, 153.8, 182.7], [29.2, 20.7, 178.5, 142.7], [23.4, 14.4, 143.2, 156.0], [17.3, 8.4, 73.9, 140.7], [11.6, 3.5, 57.3, 134.4]],
  },
  {
    name: 'Osaka', at: 'in Osaka', tours: 'in Osaka', lat: 34.68, lon: 135.52,
    photos: ["dotonbori", "shinsekai", "day-osaka", "day-osaka", "shinsekai", "dotonbori", "shinsekai", "shinsekai", "dotonbori", "shinsekai", "shinsekai", "dotonbori"],
    climate: [[9.7, 3.0, 47.0, 146.5], [10.5, 3.2, 60.5, 140.6], [14.2, 6.0, 103.1, 172.2], [19.9, 10.9, 101.9, 192.6], [24.9, 16.0, 136.5, 203.7], [28.0, 20.3, 185.1, 154.3], [31.8, 24.6, 174.4, 184.0], [33.7, 25.8, 113.0, 222.4], [29.5, 21.9, 152.8, 161.6], [23.7, 16.0, 136.0, 166.1], [17.8, 10.2, 72.5, 152.6], [12.3, 5.3, 55.5, 152.1]],
  },
];

// Colour of each date: [from, to, kind], for January to December.
export const PERIODS = [
  [[1, 3, 'busy'], [4, 31, 'good']],
  [[1, 28, 'good']],
  [[1, 19, 'good'], [20, 31, 'best']],
  [[1, 28, 'best'], [29, 30, 'busy']],
  [[1, 5, 'busy'], [6, 31, 'best']],
  [[1, 6, 'good'], [7, 30, 'hot']],
  [[1, 31, 'hot']],
  [[1, 12, 'hot'], [13, 16, 'busy'], [17, 31, 'hot']],
  [[1, 30, 'hot']],
  [[1, 10, 'good'], [11, 31, 'best']],
  [[1, 30, 'best']],
  [[1, 28, 'good'], [29, 31, 'busy']],
];

// Main colour of each month in the year chart.
export const MAIN = ['good', 'good', 'best', 'best', 'best', 'hot', 'hot', 'hot', 'hot', 'best', 'best', 'good'];

// Seasons and holidays: [name, first [month, day], last [month, day], places]. Places are positions in PLACES.
// Blossom follows the forecast for 2027. Leaves and rain are the usual dates.
export const SEASONS = [
  ['blossom', [3, 20], [4, 5], [0]],
  ['blossom', [3, 25], [4, 9], [2, 3]],
  ['blossom', [4, 10], [4, 22], [1]],
  ['leaves', [11, 1], [11, 20], [1]],
  ['leaves', [11, 20], [12, 7], [0]],
  ['leaves', [11, 18], [12, 10], [2, 3]],
  ['rainy', [6, 7], [7, 19], [0, 1, 2, 3]],
];
export const HOLIDAYS = [
  ['New Year (29 December to 3 January)', [1, 1], [1, 3]],
  ['Golden Week (29 April to 5 May)', [4, 29], [5, 5]],
  ['Obon (about 13 to 16 August)', [8, 13], [8, 16]],
  ['New Year (29 December to 3 January)', [12, 29], [12, 31]],
];

// Recommended week: [first day, reason]. The week runs seven nights.
export const PICKS = [
  [16,'After the New Year rush, with dry and clear days.'],
  [13,'Quiet sights and some of the clearest Mt Fuji views.'],
  [24,'Your best chance of cherry blossom. Book hotels early.'],
  [10,'Mild and a little quieter, well before Golden Week.'],
  [8,'Right after Golden Week, and good for school holidays.'],
  [1,'Early June, before the rains usually settle in.'],
  [21,'Hot, but the rainy season has usually ended.'],
  [21,'Still very hot, but after the busy Obon holidays.'],
  [23,'The end of the month is cooler than the start.'],
  [16,'Pleasant days, before the autumn leaf crowds.'],
  [20,'Red and gold leaves are usually near their best.'],
  [4,'Clear skies, and well before New Year prices.'],
];

// What to pack.
export const PACK = ['Warm jacket, gloves', 'Warm jacket, gloves', 'Jacket, light sweater', 'Light jacket', 'Light clothes, one layer', 'Umbrella, light clothes', 'Cotton clothes, water', 'Cotton clothes, water', 'Umbrella, light clothes', 'Light jacket, umbrella', 'Jacket, sweater', 'Warm jacket, layers'];

