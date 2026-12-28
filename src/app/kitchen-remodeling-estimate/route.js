import {page} from '../../lib/estimate/server.mjs';

export const dynamic = 'force-dynamic';
export function GET(request) {
  return page(request);
}
