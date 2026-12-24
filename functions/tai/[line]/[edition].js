// GET /tai/1.7/cinnamon, /tai/1.7/xfce: the ISO of a line kept beside the newest (server/lines.js), counted like
// /tai/<edition>. 404 while the line is closed.
import { handleKeptDownload } from '../../../server/downloads.js';

export async function onRequest({ request, env, params }) {
  return handleKeptDownload(request, env.DB, String(params.line || ''), String(params.edition || ''), { secret: env.STATS_KEY });
}
