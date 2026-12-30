// The tools AI agents can use on this site. The same list is offered in two places:
// - in the visitor's browser (WebMCP): src/scripts/webmcp.js
// - over the web (MCP server at /mcp): public/mcp.php, which reads /agent/catalog.json
// Browsers download this file, so it must not import the tour data. src/pages/agent/catalog.json.js
// stops the build if the lists below no longer match the site.
export const CITY_NAMES = ['Tokyo', 'Mt Fuji', 'Kamakura', 'Kyoto', 'Osaka', 'Nara'];
export const GUIDE_SLUGS = ['japan-7-day-plan', 'japan-trip-cost-from-india', 'japan-visa-for-indians', 'best-time-to-visit-japan', 'vegetarian-food-in-japan', 'tokyo-or-kyoto', 'money-and-taxes-in-japan', 'trains-and-luggage-in-japan'];

const text = { type: 'string' };
const whole = { type: 'integer' };

export const TOOLS = [
  {
    name: 'search_tours',
    title: 'Search day tours in Japan',
    description: 'Find guided day tours in Japan for Indian travellers. Filter by city, price or words such as "vegetarian" or "temple". Returns guide prices in Indian rupees. With no filters it returns every tour.',
    inputSchema: {
      type: 'object',
      properties: {
        city: { type: 'string', enum: CITY_NAMES, description: 'Only tours that visit this place.' },
        max_price_inr: { type: 'integer', minimum: 0, description: 'Highest shared tour price per adult, in rupees.' },
        query: { type: 'string', maxLength: 100, description: 'Words to look for. Every word must match.' },
      },
      additionalProperties: false,
    },
    outputSchema: {
      type: 'object',
      properties: {
        count: whole,
        tours: {
          type: 'array',
          items: { type: 'object', properties: { slug: text, name: text, city: text, duration: text, summary: text, shared_adult_inr: whole, shared_child_inr: whole, url: text }, required: ['slug', 'name', 'city', 'duration', 'summary', 'shared_adult_inr', 'shared_child_inr', 'url'] },
        },
      },
      required: ['count', 'tours'],
    },
  },
  {
    name: 'get_tour',
    title: 'Get one tour in full',
    description: 'Get the full details of one tour: day plan with times, meeting point, shared, private and group prices, what is included, costs paid on the day and common questions.',
    inputSchema: {
      type: 'object',
      properties: { slug: { type: 'string', maxLength: 100, description: 'The tour slug from search_tours, for example "tokyo-city-tour".' } },
      required: ['slug'],
      additionalProperties: false,
    },
    outputSchema: { type: 'object', properties: { slug: text, name: text, url: text, prices: { type: 'object' }, itinerary: { type: 'array' } }, required: ['slug', 'name', 'url', 'prices', 'itinerary'] },
  },
  {
    name: 'get_travel_guide',
    title: 'Read a Japan travel guide',
    description: 'Read one of our Japan travel guides for Indian travellers as Markdown: visa, trip cost, best season, vegetarian and Jain food, trains and luggage, money and taxes, Tokyo or Kyoto, and a 7-night plan.',
    inputSchema: {
      type: 'object',
      properties: { guide: { type: 'string', enum: GUIDE_SLUGS, description: 'Which guide to read.' } },
      required: ['guide'],
      additionalProperties: false,
    },
    outputSchema: { type: 'object', properties: { title: text, url: text, markdown: text }, required: ['title', 'url', 'markdown'] },
  },
  {
    name: 'create_enquiry_link',
    title: 'Prepare a booking enquiry',
    description: 'Write an enquiry and return a WhatsApp link and an email link that hold it. Nothing is sent, booked or paid: the traveller opens a link and presses send. Seats and the final price are then confirmed by message.',
    inputSchema: {
      type: 'object',
      properties: {
        tour: { type: 'string', maxLength: 100, description: 'The tour slug from search_tours. Leave out for a general enquiry.' },
        date: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$', description: 'Travel date as YYYY-MM-DD.' },
        adults: { type: 'integer', minimum: 1, maximum: 45, default: 2, description: 'Guests aged 12 and above.' },
        children: { type: 'integer', minimum: 0, maximum: 45, default: 0, description: 'Guests aged 3 to 11.' },
        infants: { type: 'integer', minimum: 0, maximum: 45, default: 0, description: 'Guests under 3.' },
        note: { type: 'string', maxLength: 500, description: 'Anything else, such as food needs or elders in the group.' },
      },
      additionalProperties: false,
    },
    outputSchema: { type: 'object', properties: { message: text, whatsapp_url: text, email_url: text }, required: ['message', 'whatsapp_url', 'email_url'] },
  },
];
