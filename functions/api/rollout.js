// /api/rollout: at how many percent a CaramOS release is open (server/rollout.js). GET for the computers, POST for the
// upload command of a handover release. Anything else answers 405, so that nothing falls through to the site's pages.
import { handleRolloutGet, handleRolloutPost, methodNotAllowed } from '../../server/rollout.js';

export async function onRequestGet({ request, env }) {
  return handleRolloutGet(request, env.DB);
}

export async function onRequestPost({ request, env }) {
  return handleRolloutPost(request, env);
}

export async function onRequest() {
  return methodNotAllowed();
}
