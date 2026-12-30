import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import agentFiles from './integrations/agent-files.mjs';
import { CONTACT_READY } from './src/data/site.js';

// Reminds whoever builds the site that enquiries would go to the placeholder number.
const contactCheck = {
  name: 'contact-check',
  hooks: {
    'astro:build:done': ({ logger }) => {
      if (!CONTACT_READY) logger.warn('WHATSAPP_NUMBER in src/data/site.js is still the placeholder. Do not launch: enquiries will not reach you.');
    },
  },
};

const agent = agentFiles();

export default defineConfig({
  site: 'https://japangrouptours.in',
  trailingSlash: 'always',
  // agent-files runs before the sitemap, which uses its dates.
  integrations: [agent.integration, sitemap({ serialize: (item) => ({ ...item, lastmod: agent.lastmod(item.url) }), filter: (page) => !page.includes('/404') && !page.includes('/reels/') && !/\.(txt|json)\/?$/.test(page) }), contactCheck],
});
