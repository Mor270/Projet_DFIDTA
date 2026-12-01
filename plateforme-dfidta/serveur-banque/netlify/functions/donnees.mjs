// Données partagées de la Plateforme Dfidta (Netlify Functions + Netlify Blobs).
// Les 3 administrateurs enregistrent ici leurs modifications ; tout le monde lit la même version.
//
// Variables d'environnement à définir dans Netlify (Project configuration › Environment variables) :
//   ADMIN_KEY     clé administrateur (Mor Talla, Alioune, Bamba) : obligatoire pour enregistrer (secret)
//   DAHIRA_CODE   code du Dahira donné aux adhérents : obligatoire pour lire (secret, conseillé)
//
// GET  /api/donnees  (en-tête X-Dahira-Code ou X-Dahira-Admin)  -> { rev, at, by, data }
// POST /api/donnees  (en-tête X-Dahira-Admin, corps { baseRev, by, data })
//      -> { ok, rev, at }  ou 409 si un autre administrateur a enregistré entre-temps.

import { getStore } from '@netlify/blobs';

export const config = { path: '/api/donnees' };

const env = k => (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get(k) : process.env[k]);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const same = (a, b) => typeof a === 'string' && typeof b === 'string' && a.length > 0 && a === b;
const b64u = buf => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// Connexion d'un adhérent (jeton signé par la fonction « connexion »).
async function readToken(tok) {
  if (!tok || tok.indexOf('.') < 0) return null;
  const [body, sig] = tok.split('.');
  const secret = env('SESSION_SECRET') || env('ADMIN_KEY') || '';
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  if (b64u(new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(body)))) !== sig) return null;
  try { const o = JSON.parse(Buffer.from(body.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')); return o.exp > Date.now() ? o : null; } catch (e) { return null; }
}
// Ce qu'un adhérent connecté reçoit : ses propres informations, et seulement des montants anonymes pour les autres.
const OP_KEEP = ['id', 'n', 'year', 'date', 'fund', 'amount', 'mode', 'memberId', 'cancelled', 'occ', 'kind'];
function forMember(data, mid) {
  const d = Object.assign({}, data || {});
  d.members = (d.members || []).map(m => (m.id === mid ? m : { id: m.id, first: '', last: '', phone: '', alias: '', student: !!m.student, joinMonth: m.joinMonth, goals: m.goals, dahiraMember: m.dahiraMember, sex: m.sex, active: m.active }));
  d.ops = (d.ops || []).map(o => (o.memberId === mid ? o : Object.fromEntries(Object.entries(o).filter(([k]) => OP_KEEP.indexOf(k) >= 0))));
  d.expenses = (d.expenses || []).map(x => Object.assign({}, x, { who: '', facture: '', note: '' }));
  ['audit', 'bankLines', 'bankSeen', 'bankLastImport', 'bankApi', 'bankLastSync', 'bankApiBalance', 'bankApiBalanceDate', 'relSent', 'relTemplate', 'siege'].forEach(k => { delete d[k]; });
  return d;
}

export default async (req) => {
  const store = getStore({ name: 'dfidta', consistency: 'strong' });
  const admin = same(req.headers.get('x-dahira-admin') || '', env('ADMIN_KEY'));
  try {
    if (req.method === 'GET') {
      // Bibliothèque en accès libre : seules les ressources d'apprentissage, sans aucune donnée des adhérents.
      if (new URL(req.url).searchParams.get('public') === 'bibliotheque') {
        const cur = (await store.get('etat', { type: 'json' })) || { data: null };
        const d = cur.data || {};
        return json({ biblioAdd: Array.isArray(d.biblioAdd) ? d.biblioAdd.map(b => ({ id: b.id, kind: b.kind, title: b.title, meta: b.meta, url: b.url, file: b.file })) : [], biblioHidden: Array.isArray(d.biblioHidden) ? d.biblioHidden : [] });
      }
      const secretary = !!env('SECRETARY_KEY') && same(req.headers.get('x-dahira-secretaire') || '', env('SECRETARY_KEY'));
      const sess = await readToken(req.headers.get('x-dahira-session') || '');
      const cur = (await store.get('etat', { type: 'json' })) || { rev: 0, data: null };
      if (!admin && !secretary && sess) return json({ rev: cur.rev, at: cur.at || '', by: '', data: cur.data ? forMember(cur.data, sess.m) : null, admin: false, member: sess.m });
      if (env('LOGIN_SMS') === '1') {
        // Connexion par SMS activée : le code du Dahira ne suffit plus.
        if (!admin && !secretary) return json({ error: 'connexion' }, 401);
      } else {
        const code = env('DAHIRA_CODE');
        if (code && !admin && !secretary && !same(req.headers.get('x-dahira-code') || '', code)) return json({ error: 'code' }, 401);
      }
      return json({ rev: cur.rev, at: cur.at || '', by: cur.by || '', data: cur.data, admin, secretary });
    }
    if (req.method === 'POST') {
      if (!env('ADMIN_KEY')) return json({ error: 'non_configure' }, 503);
      if (!admin) return json({ error: 'cle' }, 401);
      const body = await req.json();
      if (!body || typeof body.data !== 'object' || body.data === null) return json({ error: 'donnees' }, 400);
      const cur = (await store.get('etat', { type: 'json' })) || { rev: 0, data: null };
      if (Number(body.baseRev) !== cur.rev) return json({ error: 'conflit', rev: cur.rev, at: cur.at || '', by: cur.by || '', data: cur.data }, 409);
      const next = { rev: cur.rev + 1, at: new Date().toISOString(), by: String(body.by || '').slice(0, 60), data: body.data };
      await store.setJSON('etat', next);
      // Une sauvegarde par jour, en plus de la version courante.
      await store.setJSON('sauvegarde-' + next.at.slice(0, 10), next);
      return json({ ok: true, rev: next.rev, at: next.at });
    }
    return json({ error: 'methode' }, 405);
  } catch (e) {
    return json({ error: 'serveur', message: String((e && e.message) || e).slice(0, 200) }, 500);
  }
};
