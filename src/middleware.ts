import { defineMiddleware } from 'astro:middleware';

const markdown = `# Saxena Skin and Cosmetic Clinic\n\nSaxena Skin and Cosmetic Clinic is a dermatology and cosmetic clinic in Jabalpur, Madhya Pradesh, India.\n\n- [About the clinic](https://saxenasskinandcosmetics.co.in/about-us/)\n- [Conditions we treat](https://saxenasskinandcosmetics.co.in/conditions-we-treat/)\n- [Our doctors](https://saxenasskinandcosmetics.co.in/our-doctors/)\n- [Patient education](https://saxenasskinandcosmetics.co.in/patient-education/)\n- [Contact the clinic](https://saxenasskinandcosmetics.co.in/contact-us/)\n`;

const webMcpScript = `<script>if (navigator.modelContext?.registerTool) { navigator.modelContext.registerTool({ name: 'find_clinic_information', description: 'Find published clinic information and patient education pages.', inputSchema: { type: 'object', properties: { topic: { type: 'string', description: 'The clinic topic to find.' } }, additionalProperties: false }, execute: async ({ topic } = {}) => ({ topic: topic || 'general', url: '/llms.txt' }) }); }</script>`;

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const headers = new Headers(response.headers);
  headers.set('Link', '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown"');

  if (context.url.pathname === '/' && context.request.headers.get('accept')?.includes('text/markdown')) {
    return new Response(markdown, { status: 200, headers: { 'content-type': 'text/markdown; charset=utf-8', Link: headers.get('Link') || '' } });
  }

  if (headers.get('content-type')?.includes('text/html')) {
    const html = await response.text();
    return new Response(html.replace('</head>', `${webMcpScript}</head>`), { status: response.status, headers });
  }

  return new Response(response.body, { status: response.status, headers });
});
