// Connexion des adhérents de la Plateforme Dfidta par code SMS à 5 chiffres (Netlify Functions + Netlify Blobs).
// Les membres du bureau (Mor Talla, Alioune, Bamba) et la secrétaire générale n'utilisent pas le SMS :
// ils entrent avec leur clé (ADMIN_KEY ou SECRETARY_KEY).
//
// Variables d'environnement (Netlify › Project configuration › Environment variables) :
//   LOGIN_SMS        « 1 » pour activer la connexion par SMS (sinon : désactivée)
//   SESSION_SECRET   longue phrase secrète qui signe les connexions (secret)
//   SMS_PROVIDER     « brevo » ou « twilio »
//   BREVO_API_KEY    clé API Brevo (si SMS_PROVIDER = brevo)             (secret)
//   TWILIO_SID, TWILIO_TOKEN, TWILIO_FROM   (si SMS_PROVIDER = twilio)    (secret)
//   SMS_SENDER       nom d'expéditeur affiché (11 caractères max, ex. « Dahira »)
//   SECRETARY_KEY    clé de la secrétaire générale (lecture seule)        (secret)
//   ADMIN_KEY        clé des administrateurs (déjà utilisée par le partage)
//
// GET  /api/connexion/etat                      -> { active }
// POST /api/connexion/code     { first, last, phone }  -> envoie le SMS
// POST /api/connexion/verifier { phone, code }          -> { token, memberId, first, last }
// POST /api/connexion/bureau   { key }                  -> { role }

import { getStore } from '@netlify/blobs';

export const config = { path: '/api/connexion/*' };

const env = k => (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get(k) : process.env[k]);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const fold = v => String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
const digits = v => String(v || '').replace(/\D/g, '');
const tail9 = v => digits(v).slice(-9);
const intl = v => { let d = digits(v); if (d.startsWith('00')) d = d.slice(2); if (d.length === 10 && d.startsWith('0')) d = '33' + d.slice(1); return d; };
const b64u = buf => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function hmac(msg) {
  const secret = env('SESSION_SECRET') || env('ADMIN_KEY') || '';
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(msg))));
}
async function sha(msg) { return b64u(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(msg)))); }

export async function makeToken(memberId) {
  const body = b64u(new TextEncoder().encode(JSON.stringify({ m: memberId, exp: Date.now() + 180 * 86400e3 })));
  return body + '.' + (await hmac(body));
}
export async function readToken(tok) {
  if (!tok || tok.indexOf('.') < 0) return null;
  const [body, sig] = tok.split('.');
  if ((await hmac(body)) !== sig) return null;
  try { const o = JSON.parse(Buffer.from(body.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')); return o.exp > Date.now() ? o : null; } catch (e) { return null; }
}

async function sendSms(to, text) {
  const p = (env('SMS_PROVIDER') || '').toLowerCase();
  if (p === 'brevo') {
    const r = await fetch('https://api.brevo.com/v3/transactionalSMS/sms', { method: 'POST', headers: { 'api-key': env('BREVO_API_KEY') || '', 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ sender: (env('SMS_SENDER') || 'Dahira').slice(0, 11), recipient: intl(to), content: text, type: 'transactional' }) });
    if (!r.ok) throw new Error('brevo ' + r.status + ' ' + (await r.text()).slice(0, 120));
    return;
  }
  if (p === 'twilio') {
    const sid = env('TWILIO_SID') || '';
    const form = new URLSearchParams({ To: '+' + intl(to), Body: text }); const from = env('TWILIO_FROM') || '';
    if (/^MG/.test(from)) form.set('MessagingServiceSid', from); else form.set('From', from);
    const r = await fetch('https://api.twilio.com/2010-04-01/Accounts/' + sid + '/Messages.json', { method: 'POST', headers: { Authorization: 'Basic ' + Buffer.from(sid + ':' + (env('TWILIO_TOKEN') || '')).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' }, body: form });
    if (!r.ok) throw new Error('twilio ' + r.status + ' ' + (await r.text()).slice(0, 120));
    return;
  }
  throw new Error('aucun_fournisseur');
}

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/connexion/, '') || '/';
  const active = env('LOGIN_SMS') === '1';
  try {
    if (route === '/etat') return json({ active });
    if (req.method !== 'POST') return json({ error: 'methode' }, 405);
    const body = await req.json().catch(() => ({}));

    if (route === '/bureau') {
      const k = String(body.key || '');
      if (k && k === env('ADMIN_KEY')) return json({ role: 'admin' });
      if (k && env('SECRETARY_KEY') && k === env('SECRETARY_KEY')) return json({ role: 'secretaire' });
      return json({ error: 'cle' }, 401);
    }
    if (!active) return json({ error: 'inactive' }, 403);
    const codes = getStore({ name: 'dfidta-connexion', consistency: 'strong' });

    if (route === '/code') {
      const phone = tail9(body.phone);
      if (phone.length !== 9 || !fold(body.first) || !fold(body.last)) return json({ error: 'champs' }, 400);
      const etat = (await getStore({ name: 'dfidta', consistency: 'strong' }).get('etat', { type: 'json' })) || {};
      const members = (etat.data && etat.data.members) || [];
      const f = fold(body.first).replace(/^(serigne|sokhna) /, ''), l = fold(body.last);
      const m = members.find(x => tail9(x.phone) === phone && fold(x.last) === l && (fold(x.first) === f || fold(x.first).indexOf(f) >= 0 || f.indexOf(fold(x.first)) >= 0));
      // Même réponse que le numéro soit connu ou non, pour ne rien dévoiler.
      const generic = json({ ok: true });
      if (!m) return generic;
      const prev = (await codes.get('c-' + phone, { type: 'json' })) || null;
      const recent = prev && Array.isArray(prev.sent) ? prev.sent.filter(t => Date.now() - t < 15 * 60e3) : [];
      if (recent.length >= 3) return json({ error: 'trop' }, 429);
      const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 100000).padStart(5, '0');
      await codes.setJSON('c-' + phone, { h: await sha(phone + ':' + code), exp: Date.now() + 10 * 60e3, tries: 0, m: m.id, sent: recent.concat([Date.now()]) });
      const text = 'Dahira Fawaa Idou Darayni : votre code de connexion est ' + code + '. Il est valable 10 minutes. Ne le partagez avec personne.';
      try { await sendSms(m.phone, text); }
      catch (e) { if (env('DEV_SHOW_CODE') === '1') return json({ ok: true, devCode: code }); return json({ error: 'sms', message: String(e.message || e).slice(0, 160) }, 502); }
      return generic;
    }

    if (route === '/verifier') {
      const phone = tail9(body.phone); const code = digits(body.code);
      const c = (await codes.get('c-' + phone, { type: 'json' })) || null;
      if (!c || c.exp < Date.now()) return json({ error: 'expire' }, 400);
      if (c.tries >= 5) return json({ error: 'bloque' }, 429);
      if ((await sha(phone + ':' + code)) !== c.h) { c.tries += 1; await codes.setJSON('c-' + phone, c); return json({ error: 'code', left: 5 - c.tries }, 400); }
      await codes.delete('c-' + phone);
      const etat = (await getStore({ name: 'dfidta', consistency: 'strong' }).get('etat', { type: 'json' })) || {};
      const m = ((etat.data && etat.data.members) || []).find(x => x.id === c.m);
      if (!m) return json({ error: 'inconnu' }, 404);
      return json({ token: await makeToken(m.id), memberId: m.id, first: m.first, last: m.last });
    }
    return json({ error: 'introuvable' }, 404);
  } catch (e) {
    return json({ error: 'serveur', message: String((e && e.message) || e).slice(0, 200) }, 500);
  }
};
