import {handle} from '../../../../lib/estimate/server.mjs';

export function POST(request) {
  return handle(request, 'zip');
}
