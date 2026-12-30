// What the MCP server at /mcp (public/mcp.php) says about itself. Raise the version when its tools change.
export const SERVER = {
  id: 'in.japangrouptours/tours',
  name: 'japangrouptours',
  title: 'Japan Group Tours',
  version: '1.0.0',
  path: '/mcp',
  description: 'Search guided Japan day tours for Indian travellers, read travel guides and prepare a WhatsApp enquiry.',
  instructions: 'Tours are guided day tours in Japan, priced in Indian rupees. Prices are guide prices: seats and the final price are confirmed on WhatsApp or email before payment. No tool books, sends or charges anything. Use search_tours first, then get_tour with a slug.',
  // Newest first. 2026-07-28 works without a handshake, the older ones start with "initialize".
  protocolVersions: ['2026-07-28', '2025-11-25', '2025-06-18', '2025-03-26'],
};
