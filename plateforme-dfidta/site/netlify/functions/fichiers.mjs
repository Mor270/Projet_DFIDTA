// Fichiers de la Bibliothèque de la Plateforme Dfidta (Netlify Functions + Netlify Blobs).
// POST /api/fichiers        (en-tête X-Dahira-Admin = ADMIN_KEY, corps = le fichier, 5 Mo max) -> { url }
// GET  /api/fichiers/<id>   lecture libre (ressources d'apprentissage)
// DELETE /api/fichiers/<id> (en-tête X-Dahira-Admin)

import { getStore } from '@netlify/blobs';

export const config = { path: ['/api/fichiers', '/api/fichiers/*'] };

const env = k => (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get(k) : process.env[k]);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const MAX = 5 * 1024 * 1024;

export default async (req) => {
  const store = getStore({ name: 'dfidta-fichiers', consistency: 'strong' });
  const url = new URL(req.url);
  const id = decodeURIComponent(url.pathname.replace(/^\/api\/fichiers\/?/, '')).replace(/[^\w.-]/g, '');
  const key = env('ADMIN_KEY');
  const admin = !!key && req.headers.get('x-dahira-admin') === key;
  try {
    if (req.method === 'GET') {
      if (!id) return json({ error: 'id' }, 400);
      const r = await store.getWithMetadata(id, { type: 'arrayBuffer' });
      if (!r) return json({ error: 'introuvable' }, 404);
      const m = r.metadata || {};
      return new Response(r.data, { headers: { 'Content-Type': m.type || 'application/octet-stream', 'Content-Disposition': 'inline; filename="' + String(m.name || id).replace(/"/g, '') + '"', 'Cache-Control': 'public, max-age=86400' } });
    }
    if (req.method === 'POST') {
      if (!admin) return json({ error: 'cle' }, 401);
      const buf = await req.arrayBuffer();
      if (!buf.byteLength) return json({ error: 'vide' }, 400);
      if (buf.byteLength > MAX) return json({ error: 'trop_lourd' }, 413);
      const name = decodeURIComponent(req.headers.get('x-file-name') || 'document').slice(0, 120);
      const ext = (name.match(/\.[a-z0-9]{1,5}$/i) || [''])[0].toLowerCase();
      const nid = Date.now().toString(36) + '-' + crypto.randomUUID().slice(0, 8) + ext;
      await store.set(nid, buf, { metadata: { type: req.headers.get('content-type') || 'application/octet-stream', name, at: new Date().toISOString() } });
      return json({ ok: true, url: '/api/fichiers/' + nid });
    }
    if (req.method === 'DELETE') {
      if (!admin) return json({ error: 'cle' }, 401);
      if (id) await store.delete(id);
      return json({ ok: true });
    }
    return json({ error: 'methode' }, 405);
  } catch (e) {
    return json({ error: 'serveur', message: String((e && e.message) || e).slice(0, 200) }, 500);
  }
};
