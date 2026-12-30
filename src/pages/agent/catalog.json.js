// /agent/catalog.json: tours, guides and tool descriptions for AI agents.
// Read by public/mcp.php and src/scripts/webmcp.js. Built from the same data as the pages.
import { TOURS, CITIES, GUIDES, EMAIL, WHATSAPP_NUMBER, INCLUDED } from '../../data/site.js';
import { CANCELLATION, RATE_DATE } from '../../data/tour-details.js';
import { TOOLS, CITY_NAMES, GUIDE_SLUGS } from '../../data/agent-tools.js';
import { SERVER } from '../../data/agent-server.js';

const same = (a, b) => [...a].sort().join() === [...b].sort().join();
if (!same(CITY_NAMES, CITIES.map((c) => c.name)) || !same(GUIDE_SLUGS, GUIDES.map((g) => g.slug))) {
  throw new Error('CITY_NAMES or GUIDE_SLUGS in src/data/agent-tools.js no longer match src/data/site.js.');
}

// Lower case, with and without accents, so "sensoji" and "sensō-ji" both match.
const searchable = (parts) => {
  const s = parts.join(' ').toLowerCase();
  const plain = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return [...new Set([s, plain, plain.replace(/-/g, '')])].join(' ');
};

export function GET({ site }) {
  const u = (p) => new URL(p, site).href;
  const tours = TOURS.map((t) => {
    const d = t.d;
    return {
      slug: t.slug,
      name: d.h1,
      city: t.city,
      cities: [t.city, t.alsoCity].filter(Boolean),
      duration: d.duration,
      summary: t.summary,
      shared_adult_inr: t.priceNum,
      shared_child_inr: d.childPrice,
      url: u(`/tours/${t.slug}/`),
      meeting_point: t.meeting,
      start_time_jst: t.start,
      end_time_jst: t.end,
      highlights: t.highlights,
      itinerary: t.itinerary.map(([time, stop, about]) => ({ time, stop, about })),
      prices: {
        currency: 'INR',
        note: `Guide prices, updated ${RATE_DATE}. The final price is confirmed by message before payment.`,
        shared: { basis: 'per person', adult: t.priceNum, child_3_to_11: d.childPrice, infant_under_3: 0 },
        private: { basis: `per ${d.unit ?? (d.walking ? 'group' : 'vehicle')}`, options: d.private.map((p) => ({ guests_from: p.guests[0], guests_to: p.guests[1], total: p.total })) },
        own_group: { basis: 'per person', options: d.group.map((g) => ({ guests_from: g.guests[0], guests_to: g.guests[1], per_person: g.pp })) },
      },
      included: t.included ?? INCLUDED.join('. '),
      paid_on_the_day_jpy: d.payOnDay.map(([item, from, to, note]) => ({ item, from, to, note })),
      group_size: d.groupSize,
      languages: d.languages,
      access: d.access,
      best_time: d.bestTime,
      bring: d.bring,
      cancellation: `${CANCELLATION.guest} ${CANCELLATION.operator}`,
      questions: [...d.faq, ...t.faq].map(([question, answer]) => ({ question, answer })),
      search: searchable([d.h1, t.name, t.city, t.alsoCity ?? '', t.summary, ...t.highlights, ...t.itinerary.map((s) => s[1])]),
    };
  });
  const body = {
    server: SERVER,
    contact: { whatsapp: WHATSAPP_NUMBER, email: EMAIL, url: u('/contact/') },
    summary_fields: ['slug', 'name', 'city', 'duration', 'summary', 'shared_adult_inr', 'shared_child_inr', 'url'],
    tools: TOOLS,
    tours,
    guides: GUIDES.map((g) => ({ slug: g.slug, title: g.title, summary: g.desc, url: u(`/guides/${g.slug}/`) })),
  };
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
