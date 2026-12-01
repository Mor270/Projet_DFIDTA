// Serveur de connexion bancaire de la Plateforme Dfidta (Cloudflare Worker).
// Relie le compte LCL du Dahira via Enable Banking (agrégateur agréé DSP2) et renvoie les opérations à la plateforme.
//
// Secrets / variables à définir dans Cloudflare (Settings › Variables) :
//   EB_APP_ID        identifiant de l'application Enable Banking (ex. 1a2b3c4d-...)
//   EB_PRIVATE_KEY   contenu complet du fichier .pem de l'application (secret)
//   ACCESS_KEY       mot de passe choisi par le bureau, saisi une fois dans la plateforme (secret)
//   APP_URL          adresse de la plateforme (ex. https://dfidta.netlify.app)
//   BANK_NAME        nom de la banque chez Enable Banking (par défaut « LCL »)
//   PSU_TYPE         « business » (compte d'association) ou « personal »
// Stockage KV lié sous le nom BANK (sessions et comptes reliés).

const API = 'https://api.enablebanking.com';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin') || '';
    const cors = corsHeaders(env, origin);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    try {
      switch (url.pathname) {
        case '/':
          return text('Serveur bancaire de la Plateforme Dfidta : opérationnel.', 200, cors);
        case '/connect': {
          // Étape 1 : le trésorier est envoyé chez LCL pour autoriser la lecture du compte (180 jours).
          if (url.searchParams.get('key') !== env.ACCESS_KEY) return text('Clé d’accès incorrecte.', 401, cors);
          const state = crypto.randomUUID();
          await env.BANK.put('state:' + state, '1', { expirationTtl: 1800 });
          const validUntil = new Date(Date.now() + 180 * 86400e3).toISOString();
          const r = await eb(env, 'POST', '/auth', {
            access: { valid_until: validUntil },
            aspsp: { name: env.BANK_NAME || 'LCL', country: 'FR' },
            state,
            redirect_url: url.origin + '/callback',
            psu_type: env.PSU_TYPE || 'business',
            language: 'fr'
          });
          return Response.redirect(r.url, 302);
        }
        case '/callback': {
          // Étape 2 : retour de LCL avec un code, échangé contre une session et la liste des comptes.
          const code = url.searchParams.get('code');
          const state = url.searchParams.get('state');
          const back = (env.APP_URL || '').replace(/\/$/, '') + '/';
          if (url.searchParams.get('error') || !code) return Response.redirect(back + '?banque=refus', 302);
          if (!state || !(await env.BANK.get('state:' + state))) return Response.redirect(back + '?banque=expire', 302);
          await env.BANK.delete('state:' + state);
          const s = await eb(env, 'POST', '/sessions', { code });
          const accounts = (s.accounts || []).map(a => ({ uid: a.uid, iban: (a.account_id && a.account_id.iban) || '', name: a.name || '' }));
          await env.BANK.put('session', JSON.stringify({ id: s.session_id, accounts, valid_until: s.access && s.access.valid_until, linked_at: new Date().toISOString() }));
          return Response.redirect(back + '?banque=ok', 302);
        }
        case '/status': {
          if (req.headers.get('X-Dahira-Key') !== env.ACCESS_KEY) return json({ error: 'cle' }, 401, cors);
          const s = JSON.parse((await env.BANK.get('session')) || 'null');
          if (!s) return json({ connected: false }, 200, cors);
          const expired = s.valid_until && new Date(s.valid_until) < new Date();
          return json({ connected: !expired, expired: !!expired, valid_until: s.valid_until, linked_at: s.linked_at, accounts: s.accounts.map(a => ({ iban: mask(a.iban), name: a.name })) }, 200, cors);
        }
        case '/transactions': {
          // Étape 3 : la plateforme récupère les opérations (et le solde) depuis une date.
          if (req.headers.get('X-Dahira-Key') !== env.ACCESS_KEY) return json({ error: 'cle' }, 401, cors);
          const s = JSON.parse((await env.BANK.get('session')) || 'null');
          if (!s) return json({ error: 'non_relie' }, 409, cors);
          const from = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get('from') || '') ? url.searchParams.get('from') : new Date(Date.now() - 90 * 86400e3).toISOString().slice(0, 10);
          const out = []; const balances = [];
          for (const a of s.accounts) {
            let key = null; let guard = 0;
            do {
              const q = new URLSearchParams({ date_from: from }); if (key) q.set('continuation_key', key);
              const r = await eb(env, 'GET', '/accounts/' + a.uid + '/transactions?' + q.toString());
              for (const t of r.transactions || []) {
                const amt = parseFloat((t.transaction_amount && t.transaction_amount.amount) || '0') * (t.credit_debit_indicator === 'DBIT' ? -1 : 1);
                const info = (t.remittance_information || []).join(' ').replace(/\s+/g, ' ').trim();
                const party = amt < 0 ? (t.creditor && t.creditor.name) : (t.debtor && t.debtor.name);
                out.push({
                  id: t.entry_reference || t.transaction_id || '',
                  date: t.booking_date || t.value_date || t.transaction_date,
                  label: (party || info || 'Opération').slice(0, 80),
                  ref: info.slice(0, 160),
                  amount: Math.round(amt * 100) / 100,
                  iban: amt > 0 && t.debtor_account && t.debtor_account.iban ? t.debtor_account.iban : ''
                });
              }
              key = r.continuation_key || null;
            } while (key && ++guard < 30);
            try {
              const b = await eb(env, 'GET', '/accounts/' + a.uid + '/balances');
              const pick = (b.balances || []).find(x => /CLBD|ITBD|XPCD|CLAV/.test(x.balance_type || '')) || (b.balances || [])[0];
              if (pick) balances.push({ iban: mask(a.iban), amount: parseFloat(pick.balance_amount.amount), date: pick.reference_date || pick.last_change_date_time || '' });
            } catch (e) { /* solde facultatif */ }
          }
          return json({ from, transactions: out, balances, valid_until: s.valid_until }, 200, cors);
        }
        case '/disconnect': {
          if (req.headers.get('X-Dahira-Key') !== env.ACCESS_KEY) return json({ error: 'cle' }, 401, cors);
          const s = JSON.parse((await env.BANK.get('session')) || 'null');
          if (s) { try { await eb(env, 'DELETE', '/sessions/' + s.id); } catch (e) {} await env.BANK.delete('session'); }
          return json({ ok: true }, 200, cors);
        }
        default:
          return text('Introuvable', 404, cors);
      }
    } catch (e) {
      return json({ error: 'banque', message: String(e && e.message || e).slice(0, 300) }, 502, cors);
    }
  }
};

// ---- Appels à Enable Banking (jeton JWT RS256 signé avec la clé de l'application) ----
async function eb(env, method, path, body) {
  const r = await fetch(API + path, {
    method,
    headers: { Authorization: 'Bearer ' + (await jwt(env)), 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const t = await r.text();
  if (!r.ok) throw new Error('Enable Banking ' + r.status + ' : ' + t.slice(0, 200));
  return t ? JSON.parse(t) : {};
}

let cachedKey = null;
async function jwt(env) {
  const now = Math.floor(Date.now() / 1000);
  const enc = o => b64url(new TextEncoder().encode(JSON.stringify(o)));
  const head = enc({ typ: 'JWT', alg: 'RS256', kid: env.EB_APP_ID });
  const pay = enc({ iss: 'enablebanking.com', aud: 'api.enablebanking.com', iat: now, exp: now + 3600 });
  if (!cachedKey) cachedKey = await crypto.subtle.importKey('pkcs8', pemToPkcs8(env.EB_PRIVATE_KEY), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', cachedKey, new TextEncoder().encode(head + '.' + pay));
  return head + '.' + pay + '.' + b64url(new Uint8Array(sig));
}

// Accepte une clé « BEGIN PRIVATE KEY » (PKCS#8) ou « BEGIN RSA PRIVATE KEY » (PKCS#1, convertie).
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

function b64url(bytes) { let s = ''; bytes.forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function mask(iban) { return iban ? iban.slice(0, 4) + ' •••• ' + iban.slice(-4) : ''; }
function corsHeaders(env, origin) {
  const allowed = (env.APP_URL || '').replace(/\/$/, '');
  const ok = origin && (origin === allowed || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  return { 'Access-Control-Allow-Origin': ok ? origin : allowed || '*', 'Access-Control-Allow-Headers': 'X-Dahira-Key, Content-Type', 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Vary': 'Origin' };
}
function json(o, status, h) { return new Response(JSON.stringify(o), { status, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, h) }); }
function text(t, status, h) { return new Response(t, { status, headers: Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, h) }); }
