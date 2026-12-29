import { page } from '../../../lib/estimate/server.mjs';
import { path } from '../../../lib/estimate/delivery.mjs';

export const dynamic = 'force-dynamic';

export function GET(request) {
  // Use the same availability and preview authentication as the canonical page.
  const gate = page(request);
  if (gate.status !== 200) return gate;

  // Keep the destination on this origin. Only the query follows the visitor.
  const { search } = new URL(request.url);
  return new Response(null, {
    status: 307,
    headers: {
      Location: path + search,
      'Cache-Control': 'private, no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
}
