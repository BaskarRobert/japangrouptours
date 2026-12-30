// /.well-known/mcp/server-card.json: tells AI agents where the MCP server is and what it can do.
// The format is still a draft. SEP-1649 uses serverInfo and transport, its follow-up SEP-2127 uses name and remotes, so both are given.
import { SERVER } from '../../../data/agent-server.js';
import { TOOLS } from '../../../data/agent-tools.js';

export function GET({ site }) {
  const url = new URL(SERVER.path, site).href;
  const card = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    name: SERVER.id,
    version: SERVER.version,
    title: SERVER.title,
    description: SERVER.description,
    websiteUrl: new URL('/', site).href,
    documentationUrl: new URL('/llms.txt', site).href,
    iconUrl: new URL('/logo/emblem-512.png', site).href,
    protocolVersion: SERVER.protocolVersions[0],
    serverInfo: { name: SERVER.name, title: SERVER.title, version: SERVER.version },
    transport: { type: 'streamable-http', endpoint: url },
    remotes: [{ type: 'streamable-http', url, supportedProtocolVersions: SERVER.protocolVersions }],
    capabilities: { tools: {} },
    authentication: { required: false, schemes: [] },
    instructions: SERVER.instructions,
    tools: TOOLS.map(({ name, title, description, inputSchema }) => ({ name, title, description, inputSchema })),
  };
  return new Response(JSON.stringify(card, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
