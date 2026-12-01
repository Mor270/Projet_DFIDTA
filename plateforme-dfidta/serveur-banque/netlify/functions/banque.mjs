// Connexion bancaire de la Plateforme Dfidta — version Netlify Functions (même site que la plateforme).
// Relie le compte LCL du Dahira via Enable Banking (agrégateur agréé DSP2). Lecture seule : ni paiement, ni virement.
//
// Variables d'environnement à définir dans Netlify (Project configuration › Environment variables) :
//   EB_APP_ID        identifiant de l'application Enable Banking
//   EB_PRIVATE_KEY   contenu complet du fichier .pem de l'application (marquer « secret »)
//   ACCESS_KEY       mot de passe choisi par les administrateurs, saisi une fois dans la plateforme (secret)
//   PSU_TYPE         « business » (compte d'association) ou « personal »   (facultatif, défaut business)
//   BANK_NAME        « LCL »                                               (facultatif)
// Aucune base de données : la session bancaire est conservée par la plateforme (navigateur des administrateurs).

const API = 'https://api.enablebanking.com';
const env = k => (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get(k) : process.env[k]);

export const config = { path: '/api/banque/*' };

export default async (req) => {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/banque/, '') || '/';
  const site = url.origin;
  const key = req.headers.get('x-dahira-key');
  try {
    if (route === '/' ) return text('Connexion bancaire de la Plateforme Dfidta : opérationnelle.');

    if (route === '/connect') {
      if (url.searchParams.get('key') !== env('ACCESS_KEY')) return text('Clé d’accès incorrecte.', 401);
      const state = await signState();
      const r = await eb('POST', '/auth', {
        access: { valid_until: new Date(Date.now() + 180 * 86400e3).toISOString() },
        aspsp: { name: env('BANK_NAME') || 'LCL', country: 'FR' },
        state,
        redirect_url: site + '/api/banque/callback',
        psu_type: env('PSU_TYPE') || 'business',
        language: 'fr'
      });
      return Response.redirect(r.url, 302);
    }

    if (route === '/callback') {
      const code = url.searchParams.get('code');
      if (url.searchParams.get('error') || !code) return Response.redirect(site + '/?banque=refus', 302);
      if (!(await checkState(url.searchParams.get('state')))) return Response.redirect(site + '/?banque=expire', 302);
      const s = await eb('POST', '/sessions', { code });
      // La session est remise à la plateforme dans le fragment (#), jamais envoyé aux serveurs.
      return Response.redirect(site + '/?banque=ok#banque-session=' + encodeURIComponent(s.session_id), 302);
    }

    if (key !== env('ACCESS_KEY')) return json({ error: 'cle' }, 401);
    const sid = req.headers.get('x-bank-session') || '';
    if (!/^[\w-]{8,}$/.test(sid)) return json({ connected: false, error: 'non_relie' }, route === '/status' ? 200 : 409);
    const session = await eb('GET', '/sessions/' + sid);
    const until = session.access && session.access.valid_until;
    const expired = (until && new Date(until) < new Date()) || /EXPIRED|REVOKED|CLOSED/i.test(session.status || '');
    const accounts = (session.accounts || []).map(a => (typeof a === 'string' ? { uid: a } : { uid: a.uid || a.account_id, iban: (a.account_id && a.account_id.iban) || '' }));

    if (route === '/status') {
      if (expired) return json({ connected: false, expired: true, valid_until: until });
      const info = [];
      for (const a of accounts) { try { const d = await eb('GET', '/accounts/' + a.uid + '/details'); info.push({ iban: mask((d.account_id && d.account_id.iban) || a.iban), name: d.name || '' }); } catch (e) { info.push({ iban: mask(a.iban), name: '' }); } }
      return json({ connected: true, valid_until: until, accounts: info });
    }

    if (route === '/transactions') {
      if (expired) return json({ error: 'expire' }, 409);
      const from = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get('from') || '') ? url.searchParams.get('from') : new Date(Date.now() - 90 * 86400e3).toISOString().slice(0, 10);
      const out = []; const balances = [];
      for (const a of accounts) {
        let ck = null; let guard = 0;
        do {
          const q = new URLSearchParams({ date_from: from }); if (ck) q.set('continuation_key', ck);
          const r = await eb('GET', '/accounts/' + a.uid + '/transactions?' + q.toString());
          for (const t of r.transactions || []) {
            const amt = parseFloat((t.transaction_amount && t.transaction_amount.amount) || '0') * (t.credit_debit_indicator === 'DBIT' ? -1 : 1);
            const info = (t.remittance_information || []).join(' ').replace(/\s+/g, ' ').trim();
            const party = amt < 0 ? (t.creditor && t.creditor.name) : (t.debtor && t.debtor.name);
            out.push({ id: t.entry_reference || t.transaction_id || '', date: t.booking_date || t.value_date || t.transaction_date, label: (party || info || 'Opération').slice(0, 80), ref: info.slice(0, 160), amount: Math.round(amt * 100) / 100, iban: amt > 0 && t.debtor_account && t.debtor_account.iban ? t.debtor_account.iban : '' });
          }
          ck = r.continuation_key || null;
        } while (ck && ++guard < 30);
        try {
          const b = await eb('GET', '/accounts/' + a.uid + '/balances');
          const pick = (b.balances || []).find(x => /CLBD|ITBD|XPCD|CLAV/.test(x.balance_type || '')) || (b.balances || [])[0];
          if (pick) balances.push({ amount: parseFloat(pick.balance_amount.amount), date: pick.reference_date || pick.last_change_date_time || '' });
        } catch (e) { /* solde facultatif */ }
      }
      return json({ from, transactions: out, balances, valid_until: until });
    }

    if (route === '/disconnect') { try { await eb('DELETE', '/sessions/' + sid); } catch (e) {} return json({ ok: true }); }
    return text('Introuvable', 404);
  } catch (e) {
    return json({ error: 'banque', message: String((e && e.message) || e).slice(0, 300) }, 502);
  }
};

// ---- Enable Banking : jeton JWT RS256 signé avec la clé de l'application ----
async function eb(method, path, body) {
  const r = await fetch(API + path, { method, headers: { Authorization: 'Bearer ' + (await jwt()), 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const t = await r.text();
  if (!r.ok) throw new Error('Enable Banking ' + r.status + ' : ' + t.slice(0, 200));
  return t ? JSON.parse(t) : {};
}
let cachedKey = null;
async function jwt() {
  const now = Math.floor(Date.now() / 1000);
  const enc = o => b64url(new TextEncoder().encode(JSON.stringify(o)));
  const head = enc({ typ: 'JWT', alg: 'RS256', kid: env('EB_APP_ID') });
  const pay = enc({ iss: 'enablebanking.com', aud: 'api.enablebanking.com', iat: now, exp: now + 3600 });
  if (!cachedKey) cachedKey = await crypto.subtle.importKey('pkcs8', pemToPkcs8(env('EB_PRIVATE_KEY') || ''), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', cachedKey, new TextEncoder().encode(head + '.' + pay));
  return head + '.' + pay + '.' + b64url(new Uint8Array(sig));
}
function pemToPkcs8(pem) {
  const isPkcs1 = /BEGIN RSA PRIVATE KEY/.test(pem);
  const der = Uint8Array.from(atob(String(pem).replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')), c => c.charCodeAt(0));
  if (!isPkcs1) return der.buffer;
  const len = n => (n < 128 ? [n] : n < 256 ? [0x81, n] : n < 65536 ? [0x82, n >> 8, n & 255] : [0x83, n >> 16, (n >> 8) & 255, n & 255]);
  const algo = [0x30, 0x0d, 0x06, 0x09, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x01, 0x05, 0x00];
  const octet = [0x04, ...len(der.length), ...der];
  const inner = [0x02, 0x01, 0x00, ...algo, ...octet];
  return new Uint8Array([0x30, ...len(inner.length), ...inner]).buffer;
}
// ---- « state » signé (anti-falsification), valable 30 minutes, sans base de données ----
async function hmac(msg) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(env('ACCESS_KEY') || ''), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(msg))));
}
async function signState() { const m = Date.now() + '.' + crypto.randomUUID(); return m + '.' + (await hmac(m)); }
async function checkState(st) {
  if (!st) return false; const i = st.lastIndexOf('.'); const m = st.slice(0, i);
  if ((await hmac(m)) !== st.slice(i + 1)) return false;
  return Date.now() - parseInt(m, 10) < 1800e3;
}
function b64url(bytes) { let s = ''; bytes.forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function mask(iban) { return iban ? iban.slice(0, 4) + ' •••• ' + iban.slice(-4) : ''; }
function json(o, status = 200) { return new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }); }
function text(t, status = 200) { return new Response(t, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
