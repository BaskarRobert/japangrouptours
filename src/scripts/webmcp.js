// WebMCP: offers the tools in src/data/agent-tools.js to an AI agent in the visitor's browser.
// The standard is a draft and has moved twice, so every home it has had is supported:
// window.toolManager (draft of December 2026), document.modelContext and navigator.modelContext (older Chrome).
// Browsers without WebMCP do nothing here. public/mcp.php answers the same tools, so change both together.
import { TOOLS } from '../data/agent-tools.js';

let catalog;
const load = () => (catalog ??= fetch('/agent/catalog.json').then((r) => {
  if (!r.ok) throw new Error('The tour list could not be loaded.');
  return r.json();
}).catch((e) => { catalog = undefined; throw e; }));

const findTour = (c, slug) => {
  const t = c.tours.find((x) => x.slug === slug);
  if (!t) throw new Error(`No tour has the slug "${slug}". Use search_tours to find one.`);
  return t;
};
const guests = (args, key, start, min) => {
  const n = args[key] ?? start;
  if (!Number.isInteger(n) || n < min || n > 45) throw new Error(`"${key}" must be a whole number from ${min} to 45.`);
  return n;
};

// encodeURIComponent leaves brackets alone, and those break links that an agent writes in Markdown.
const encode = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

const run = {
  async search_tours({ city, max_price_inr, query } = {}) {
    const c = await load();
    const words = String(query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
    const found = c.tours.filter((t) => (!city || t.cities.includes(city)) && (max_price_inr == null || t.shared_adult_inr <= max_price_inr) && words.every((w) => t.search.includes(w)));
    return { count: found.length, tours: found.map((t) => Object.fromEntries(c.summary_fields.map((k) => [k, t[k]]))) };
  },
  async get_tour({ slug } = {}) {
    const { search, ...tour } = findTour(await load(), slug);
    return tour;
  },
  async get_travel_guide({ guide } = {}) {
    const g = (await load()).guides.find((x) => x.slug === guide);
    if (!g) throw new Error(`No guide is called "${guide}".`);
    const r = await fetch(`/guides/${g.slug}/index.md`);
    if (!r.ok) throw new Error('The guide could not be loaded.');
    return { title: g.title, url: g.url, markdown: await r.text() };
  },
  async create_enquiry_link(args = {}) {
    const c = await load();
    const tour = args.tour ? findTour(c, args.tour) : null;
    if (args.date && !/^\d{4}-\d{2}-\d{2}$/.test(args.date)) throw new Error('"date" must look like 2027-04-15.');
    const people = [[guests(args, 'adults', 2, 1), 'adult', 'adults'], [guests(args, 'children', 0, 0), 'child (3 to 11)', 'children (3 to 11)'], [guests(args, 'infants', 0, 0), 'infant', 'infants']];
    const note = String(args.note ?? '').trim().slice(0, 500);
    const message = [
      'Hi Baskar, I would like to ask about day tours in Japan.', '',
      tour && `Tour: ${tour.name}`,
      `Travel date: ${args.date || 'Not decided yet'}`,
      `Guests: ${people.filter(([n]) => n).map(([n, one, many]) => `${n} ${n === 1 ? one : many}`).join(', ')}`,
      note && `Note: ${note}`,
    ].filter((x) => x === '' || x).filter((x, i) => x !== '' || i === 1).join('\n');
    return {
      message,
      whatsapp_url: `https://wa.me/${c.contact.whatsapp}?text=${encode(message)}`,
      email_url: `mailto:${c.contact.email}?subject=${encode('Japan day tour enquiry')}&body=${encode(message.replace(/\n/g, '\r\n'))}`,
    };
  },
};

const quiet = (register) => { try { Promise.resolve(register()).catch(() => {}); } catch { /* already registered, or a different draft */ } };

const manager = window.toolManager;
if (manager?.registerTool) {
  for (const { name, ...about } of TOOLS) {
    quiet(() => manager.registerTool({ name, execute: (args) => run[name](args), naturalLanguageProperties: { ...about, annotations: { effectHint: 'none', outputTrustHint: 'trusted', audienceHint: 'user' } } }));
  }
}
for (const context of new Set([document.modelContext, navigator.modelContext])) {
  if (!context?.registerTool || context === manager) continue;
  for (const { name, title, description, inputSchema } of TOOLS) {
    quiet(() => context.registerTool({ name, title, description, inputSchema, annotations: { readOnlyHint: true }, execute: (args) => run[name](args) }));
  }
}
