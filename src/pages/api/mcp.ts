import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(JSON.stringify({
    name: 'Saxena Skin and Cosmetic Clinic',
    version: '1.0.0',
    capabilities: { tools: true, resources: true },
  }), { headers: { 'content-type': 'application/json; charset=utf-8' } });

export const POST: APIRoute = async ({ request }) => {
  const input = await request.json().catch(() => ({}));
  return new Response(JSON.stringify({
    jsonrpc: '2.0',
    id: input?.id ?? null,
    result: { capabilities: { tools: {}, resources: {} } },
  }), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
