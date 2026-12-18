
import type { APIRoute } from 'astro';
import { site, isLaunch } from '../config/site';
import { withBase } from '../lib/paths';

export const GET: APIRoute = () => {
  const body = isLaunch
    ? `User-agent: *
Allow: /
Disallow: /api/

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

Content-Signal: search=yes, ai-train=no
Sitemap: ${new URL(withBase('/sitemap-index.xml'), site.url).href}
`
    : `# Preview build — not for indexing
User-agent: *
Disallow: /
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
