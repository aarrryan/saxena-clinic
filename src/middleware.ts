
import { defineMiddleware } from 'astro:middleware';
import { withBase } from './lib/paths';

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();

  if (
    !response.ok ||
    !response.headers.get('content-type')?.includes('text/html')
  ) {
    return response;
  }

  const headers = new Headers(response.headers);

  headers.set(
    'Link',
    [
      `<${withBase('/llms.txt')}>; rel="describedby"; type="text/plain"`,
      `<${withBase('/index.md')}>; rel="alternate"; type="text/markdown"`,
    ].join(', '),
  );

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
