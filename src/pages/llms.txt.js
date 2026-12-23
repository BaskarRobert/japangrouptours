// /llms.txt: a plain-text summary of the site for AI assistants and answer engines.
// Built from the same data as the pages, so prices here always match the site.
import { TOURS, CITIES, GUIDES, EMAIL } from '../data/site.js';
import { inr, CANCELLATION, RATE_DATE } from '../data/tour-details.js';

export function GET({ site }) {
  const u = (p) => new URL(p, site).href;
  const tours = TOURS.map((t) => {
    const d = t.d;
    return [
      `### [${d.h1}](${u(`/tours/${t.slug}/`)})`,
      t.summary,
      `- Duration: ${d.duration}, ${t.start} to ${t.end} JST. Shared tour meets at ${t.meeting}.`,
      `- Shared tour: ${inr(t.priceNum)} per adult, ${inr(d.childPrice)} per child (3 to 11), infants under 3 free.`,
      (d.walking ? `- Private walking tour (per group, your own guide): ` : d.unit === 'group' ? `- Private tour (per group, your own guide, train and local transport): ` : `- Private tour (per vehicle, includes guide, driver, tolls, parking, hotel pick-up): `) + `${d.private.map((p) => `${p.guests[0]} to ${p.guests[1]} guests ${inr(p.total)}`).join('; ')}.`,
      `- Your own group (per person): ${d.group.map((g) => `${g.guests[0]} to ${g.guests[1]} guests ${inr(g.pp)}`).join('; ')}.`,
      `- Paid on the day: ${d.payOnDay.filter((r) => r[1] > 0).map((r) => `${r[0]} ¥${r[1].toLocaleString('en-IN')}${r[2] !== r[1] ? ` to ¥${r[2].toLocaleString('en-IN')}` : ''}`).join('; ')}.`,
      `- Highlights: ${t.highlights.join('; ')}.`,
    ].join('\n');
  }).join('\n\n');

  const body = `# Japan Group Tours (japangrouptours.in)

> Guided day tours in Japan for Indian travellers: Tokyo, Mt Fuji and Hakone, Kyoto, Osaka and Nara. Every tour can be booked as a shared tour (per person), a private tour (per vehicle, or per group on walking tours, up to 9 guests) or for your own group (10 to 45 guests). Prices are in Indian rupees. Vegetarian and Jain meal help, Hindi and Tamil support, booking on WhatsApp with no online payment needed to enquire.

Prices are guide prices, updated ${RATE_DATE}. The final price is confirmed on WhatsApp before payment.

## Tours

${tours}

## Cancellation

- Shared tours: ${CANCELLATION.shared.map(([w, r]) => `${w}: ${r}`).join('; ')}.
- Private and group tours: ${CANCELLATION.private.map(([w, r]) => `${w}: ${r}`).join('; ')}.
- ${CANCELLATION.weather}

## Destinations

${CITIES.map((c) => `- [${c.name}](${u(`/destinations/${c.slug}/`)}): ${c.intro}`).join('\n')}

## Travel guides

${GUIDES.map((g) => `- [${g.title}](${u(`/guides/${g.slug}/`)}): ${g.desc}`).join('\n')}

## Contact

- WhatsApp or email ${EMAIL}
- [Contact page](${u('/contact/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
