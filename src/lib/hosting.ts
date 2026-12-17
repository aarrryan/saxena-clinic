/**
 * Build-time hosting facts. Server-side only (reads process.env during `astro build`).
 * GitHub Pages builds (scripts/build-github-pages.mjs) are static: there is no /api/enquiry endpoint, so online
 * enquiries cannot be delivered and must not be sent anywhere.
 */
export const staticHosting = process.env.GITHUB_PAGES === 'true';
