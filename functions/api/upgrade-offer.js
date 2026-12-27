// GET /api/upgrade-offer?to=2: whether CaramOS 1.7 computers look at, and are offered, the move to CaramOS 2
// (server/offer.js). Anything but GET answers 405.
import { handleOfferGet, methodNotAllowed } from '../../server/offer.js';

export async function onRequestGet({ request, env }) {
  return handleOfferGet(request, env.DB);
}

export async function onRequest() {
  return methodNotAllowed();
}
