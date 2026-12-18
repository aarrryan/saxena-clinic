import type { APIRoute } from 'astro';
import { site, isLaunch } from '../config/site';
import { withBase } from '../lib/paths';

export const GET: APIRoute = () => {
  const body = isLaunch
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nContent-Signal: search=yes, ai-train=no\nSitemap: ${new URL(withBase('/sitemap.xml'), site.url).href}\n`
    : `# Preview build — not for indexing\nUser-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
