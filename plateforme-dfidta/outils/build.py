import re, sys, os, shutil
src, out, vue, logo = sys.argv[1:5]
s = open(src, encoding='utf-8').read()
helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1).strip()
body = re.search(r'<x-dc>(.*?)</x-dc>', s, re.S).group(1)
body = re.sub(r'<helmet>.*?</helmet>', '', body, flags=re.S).strip()
js = re.search(r'<script type="text/x-dc" data-dc-script[^>]*>(.*?)</script>', s, re.S).group(1)

loopvars = set(re.findall(r'<sc-for [^>]*as="([A-Za-z_$][\w$]*)"', body))
def expr(e):
    e = e.strip()
    if e in ('true', 'false', 'null') or re.fullmatch(r'-?\d+(\.\d+)?', e): return e
    root = re.match(r'[A-Za-z_$][\w$]*', e).group(0)
    return e if root in loopvars or root == '$index' else 'V.' + e

body = re.sub(r'\s+hint-[a-z-]+="[^"]*"', '', body)
body = re.sub(r'<sc-if value="\{\{(.*?)\}\}"\s*>', lambda m: '<template v-if="%s">' % expr(m.group(1)), body)
body = body.replace('</sc-if>', '</template>')
body = re.sub(r'<sc-for list="\{\{(.*?)\}\}" as="([\w$]+)"\s*>', lambda m: '<template v-for="%s in %s">' % (m.group(2), expr(m.group(1))), body)
body = body.replace('</sc-for>', '</template>')
ev = {'onClick': '@click', 'onChange': '@input', 'onSubmit': '@submit'}
body = re.sub(r'\b(onClick|onChange|onSubmit)="\{\{(.*?)\}\}"', lambda m: '%s="%s"' % (ev[m.group(1)], expr(m.group(2))), body)
def attr(m):
    name, val = m.group(2), m.group(3)
    whole = re.fullmatch(r'\{\{(.*?)\}\}', val.strip())
    if whole: return '%s:%s="%s"' % (m.group(1), name, expr(whole.group(1)))
    parts = re.split(r'(\{\{.*?\}\})', val)
    tl = ''.join(('${%s}' % expr(p[2:-2])) if p.startswith('{{') else p.replace('`', '\\`') for p in parts)
    return '%s:%s="`%s`"' % (m.group(1), name, tl)
body = re.sub(r'(\s)([a-zA-Z][\w-]*)="([^"]*\{\{[^"]*)"', attr, body)
body = re.sub(r'\{\{(.*?)\}\}', lambda m: '{{ %s }}' % expr(m.group(1)), body)
body = re.sub(r'src="/_blob/(?!de8c26)[0-9a-f]+"', 'src="logo-dahira.jpg"', body)
assert 'sc-' not in body and 'onClick' not in body, 'leftover'

os.makedirs(os.path.join(out, 'vendor'), exist_ok=True)
html = '''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dahira Fawaa Idou Darayni – Touba Angers</title>
<meta name="description" content="Plateforme de gestion financière et de suivi des cotisations du Dahira Fawaa Idou Darayni – Touba Angers">
<link rel="icon" href="logo-dahira.jpg">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0a3d2e">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Dahira Darayni">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
%s
</head>
<body>
<div id="app"></div>

<!-- Interface : syntaxe Vue 3 ({{ }} = valeur, v-if = condition, v-for = liste, @click = action). Les valeurs viennent de V = renderVals() dans app.js -->
<template id="app-template">
%s
</template>

<script src="vendor/vue.global.prod.js"></script>
<script src="vendor/jspdf.umd.min.js"></script>
<script src="app.js"></script>
<script>
/* Application installable (PWA) : fonctionne hors connexion et s'installe sur l'écran d'accueil. */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
(function () {
  let evt = null; const btn = document.createElement('button');
  btn.type = 'button'; btn.textContent = 'Installer l\u2019application';
  btn.setAttribute('style', 'position:fixed;left:16px;bottom:16px;z-index:60;display:none;align-items:center;gap:8px;min-height:46px;padding:0 18px;border-radius:999px;border:1.5px solid #c59b27;background:#0a3d2e;color:#ffffff;font:800 14px Manrope,system-ui,sans-serif;box-shadow:0 10px 30px rgba(6,32,24,.35);cursor:pointer');
  btn.addEventListener('click', async () => { if (!evt) return; evt.prompt(); try { await evt.userChoice; } catch (e) {} evt = null; btn.style.display = 'none'; });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); evt = e; btn.style.display = 'flex'; });
  addEventListener('appinstalled', () => { btn.style.display = 'none'; });
  addEventListener('load', () => document.body.appendChild(btn));
})();
</script>
</body>
</html>
''' % (helmet, body)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(html)

app = '''/* Dahira Fawaa Idou Darayni – Touba Angers : logique de la plateforme.
 * - Component.state  : toutes les données (adhérents, opérations, dépenses, rendez-vous…)
 * - renderVals()     : calcule tout ce que l'interface affiche (objet V dans index.html)
 * - setState({...})  : modifie les données ; l'écran se met à jour tout seul
 * Les données sont enregistrées dans le navigateur (localStorage, clé STORE_KEY).
 */
class DCLogic {
  constructor(props) { this.props = props || {}; }
  setState(o) { Object.assign(this.state, typeof o === 'function' ? o(this.state, this.props) : o); }
  forceUpdate() {}
}
%s

/* ---------- Démarrage et sauvegarde ---------- */
const STORE_KEY = 'dahira-fawaa-idou-darayni-v1';
const PERSIST = ['smsUser', 'bureauOk', 'smsDemo', 'migDone', 'members', 'ops', 'expenses', 'events', 'fundTotals', 'nextRec', 'nextDep', 'nextEventId',
  'relSent', 'relTemplate', 'autoRemind', 'remindDay', 'remindChannel',
  'bankLinked', 'bankSync', 'bankImported', 'biblioAdd', 'biblioHidden', 'fundParts', 'bankSid', 'fundGoals', 'bankApi', 'bankKey', 'bankLastSync', 'bankApiBalance', 'bankApiBalanceDate', 'bankLines', 'bankSeen', 'bankLastImport', 'demo', 'bankAssign', 'bankFund', 'bankInclude',
  'year', 'opening', 'outBase', 'archives', 'evSent', 'evTpl', 'lastBackup', 'kw', 'barkOccs', 'transfers', 'cashOpening', 'siege', 'auditLog', 'actingRole'];

const app = new Component({});
try {
  const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  if (saved) PERSIST.forEach(k => { if (k in saved) app.state[k] = saved[k]; });
} catch (e) { /* stockage indisponible : on garde les données par défaut */ }
app.state = Vue.reactive(app.state);

Vue.watch(() => PERSIST.map(k => app.state[k]), () => {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(Object.fromEntries(PERSIST.map(k => [k, app.state[k]])))); } catch (e) {}
}, { deep: true });

/* ---------- Partage en ligne (Netlify : /api/donnees) ----------
 * Les administrateurs (clé administrateur) enregistrent leurs modifications en ligne ;
 * tout le monde (avec le code du Dahira) lit la même version. Sans serveur (fichier ouvert en local), rien ne change.
 */
const SHARED = PERSIST.filter(k => ['actingRole', 'bankKey', 'bankSid', 'lastBackup', 'smsUser', 'bureauOk', 'smsDemo'].indexOf(k) < 0);
const SK = { code: 'dfidta-code', admin: 'dfidta-cle-admin', rev: 'dfidta-rev', session: 'dfidta-session', sec: 'dfidta-cle-sec' };
const ls = { get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} } };
const SYNC = { rev: Number(ls.get(SK.rev)) || 0, applying: false, timer: null, pushing: false, again: false };
const isAdminRole = () => ['admin', 'tresorier', 'president'].indexOf(app.state.actingRole || 'admin') >= 0;
const WHO = { admin: 'Mor Talla DIENG', tresorier: 'Alioune SENE', president: 'Bamba NDIAYE' };
const hhmm = iso => { try { return new Date(iso).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
const headers = () => { const h = { 'Content-Type': 'application/json' }; if (ls.get(SK.code)) h['X-Dahira-Code'] = ls.get(SK.code); if (ls.get(SK.admin)) h['X-Dahira-Admin'] = ls.get(SK.admin); if (ls.get(SK.session)) h['X-Dahira-Session'] = ls.get(SK.session); if (ls.get(SK.sec)) h['X-Dahira-Secretaire'] = ls.get(SK.sec); return h; };
const status = (t, extra) => Object.assign(app.state, { syncStatus: t }, extra || {});
const snapshot = () => JSON.parse(JSON.stringify(Object.fromEntries(SHARED.map(k => [k, app.state[k]]))));
function applyRemote(r) {
  if (!r || !r.data) return;
  SYNC.applying = true;
  SHARED.forEach(k => { if (k in r.data) app.state[k] = r.data[k]; });
  SYNC.rev = r.rev; ls.set(SK.rev, String(r.rev));
  Vue.nextTick(() => { SYNC.applying = false; });
}
async function pull(manual) {
  if (SYNC.timer || SYNC.pushing) return;
  let res;
  try { res = await fetch('/api/donnees', { headers: headers(), cache: 'no-store' }); } catch (e) { if (manual) app.notify('Pas de connexion : les données affichées sont celles de cet appareil.'); return; }
  if (res.status === 404 || !/json/.test(res.headers.get('content-type') || '')) { app.state.syncOn = false; return; }
  if (res.status === 401) {
    let er = {}; try { er = await res.clone().json(); } catch (e) {}
    if (er.error === 'connexion') { Object.assign(app.state, { syncOn: true, smsLogin: true, syncNeedCode: false }); if (app.state.smsUser && ls.get(SK.session)) { ls.set(SK.session, ''); app.state.smsUser = null; } }
    else Object.assign(app.state, { syncOn: true, syncNeedCode: true, codeErr: ls.get(SK.code) ? 'Code incorrect.' : '' });
    // Sans code : on charge quand même la liste publique de la Bibliothèque.
    try { const rb = await fetch('/api/donnees?public=bibliotheque', { cache: 'no-store' }); if (rb.ok) { const jb = await rb.json(); SYNC.applying = true; app.state.biblioAdd = jb.biblioAdd || []; app.state.biblioHidden = jb.biblioHidden || []; Vue.nextTick(() => { SYNC.applying = false; }); } } catch (e) {}
    return;
  }
  if (!res.ok) { status('Serveur indisponible pour le moment (' + res.status + ').', { syncOn: true }); return; }
  const r = await res.json();
  Object.assign(app.state, { syncOn: true, syncNeedCode: false, syncHasAdmin: !!r.admin, codeDraft: '', codeErr: '' });
  if ((r.admin || r.secretary) && app.state.smsLogin) app.state.bureauOk = true;
  if (!r.data) {
    // Première mise en service : un administrateur envoie les données de son appareil.
    if (r.admin && isAdminRole()) { SYNC.rev = 0; schedule(0); }
    status(r.admin ? 'Mise en service : envoi des données de cet appareil…' : 'Aucune donnée en ligne pour l’instant.');
    return;
  }
  if (r.rev !== SYNC.rev) applyRemote(r); else { SYNC.applying = false; }
  status((r.admin ? 'Partagé · clé administrateur active' : 'Lecture seule sur cet appareil (clé administrateur non saisie)') + ' · dernière modification ' + hhmm(r.at) + (r.by ? ' par ' + r.by : ''));
  if (manual) app.notify('Données à jour.');
}
async function push() {
  SYNC.timer = null;
  if (!ls.get(SK.admin) || !isAdminRole()) return;
  if (SYNC.pushing) { SYNC.again = true; return; }
  SYNC.pushing = true;
  try {
    const body = JSON.stringify({ baseRev: SYNC.rev, by: WHO[app.state.actingRole] || 'Administrateur', data: snapshot() });
    const res = await fetch('/api/donnees', { method: 'POST', headers: headers(), body });
    if (res.status === 409) {
      const r = await res.json(); applyRemote(r);
      app.notify((r.by || 'Un autre administrateur') + ' a enregistré une modification juste avant vous : la plateforme a été mise à jour. Refaites votre dernière modification.');
    } else if (res.status === 401) { status('Clé administrateur refusée : vos modifications restent sur cet appareil.', { syncHasAdmin: false }); app.notify('Clé administrateur incorrecte.'); }
    else if (res.status === 413) { app.notify('Enregistrement trop volumineux (factures jointes trop lourdes ?).'); }
    else if (res.ok) { const r = await res.json(); SYNC.rev = r.rev; ls.set(SK.rev, String(r.rev)); status('Partagé · clé administrateur active · enregistré ' + hhmm(r.at), { syncHasAdmin: true }); }
    else status('Enregistrement en ligne impossible (' + res.status + ') : nouvel essai à la prochaine modification.');
  } catch (e) { status('Hors connexion : vos modifications seront envoyées à la prochaine modification en ligne.'); }
  SYNC.pushing = false;
  if (SYNC.again) { SYNC.again = false; schedule(300); }
}
function schedule(ms) { if (SYNC.timer) clearTimeout(SYNC.timer); SYNC.timer = setTimeout(push, ms == null ? 1200 : ms); }
Vue.watch(() => SHARED.map(k => app.state[k]), () => {
  if (SYNC.applying || !app.state.syncOn || !ls.get(SK.admin) || !isAdminRole()) return;
  schedule();
}, { deep: true });
const post = (u, b) => fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.json().catch(() => ({ error: 'http' })));
window.dfidtaSync = {
  sendCode: (first, last, phone) => post('/api/connexion/code', { first, last, phone }),
  verify: (phone, code) => post('/api/connexion/verifier', { phone, code }).then(async r => { if (r && r.token) { ls.set(SK.session, r.token); SYNC.rev = -1; try { await pull(); } catch (e) {} } return r; }),
  bureau: key => post('/api/connexion/bureau', { key }).then(r => { if (r && r.role === 'admin') { ls.set(SK.admin, key); } else if (r && r.role === 'secretaire') { ls.set(SK.sec, key); } if (r && r.role) setTimeout(() => pull(), 50); return r; }),
  logout: () => { ls.set(SK.session, ''); },
  setCode: c => { ls.set(SK.code, c); pull(); },
  setAdminKey: k => { ls.set(SK.admin, k); pull(true); },
  pull: m => pull(m)
};
if (location.protocol.indexOf('http') === 0) {
  fetch('/api/connexion/etat', { cache: 'no-store' }).then(r => (r.ok && /json/.test(r.headers.get('content-type') || '') ? r.json() : null)).then(j => { if (j) app.state.smsLogin = !!j.active; }).catch(() => {});
  pull();
  setInterval(() => { if (document.visibilityState === 'visible') pull(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pull(); });
}

/* Pour repartir de zéro (données d'exemple) : dans la console du navigateur, taper resetDahira() */
window.resetDahira = () => { try { localStorage.removeItem(STORE_KEY); } catch (e) {} location.reload(); };

Vue.createApp({
  setup() { return { V: Vue.computed(() => app.renderVals()) }; },
  template: '#app-template'
}).mount('#app');
''' % js.strip()
app = app.replace('/_blob/de8c26124ed16a2fdaa3d10465550546', 'affiches/saas-kst-2027.jpg')
# Documents officiels de l'association (PDF rangés dans documents/)
DOCS = {'e01986ef530912ca34c3ec9b4dd59f9e': 'tazawudu-synthese-telephone.pdf', '5599b9e683eb0f10073d7fc67dcff30b': 'tazawudu-fiches-telephone.pdf', '93e2e0f737fe82fb99ba39f8090e5f98': 'statuts-2024.pdf', '8c160e68ba6e52056d007ba1c02ddffd': 'recepisse-prefecture-2025.pdf', '42df629dcd0d1471ee76fdee97dd4f16': 'rib-dahira.pdf', 'f0635c642fd7d1fb8c4a23281653112e': 'pv-ag-2025.pdf', 'bcaa243ce149015cd084a6c0f5651582': 'lettre-engagement-mandataires.pdf'}
for bid, fn in DOCS.items():
    app = app.replace('/_blob/' + bid, 'documents/' + fn)
open(os.path.join(out, 'app.js'), 'w', encoding='utf-8').write(app)
os.makedirs(os.path.join(out, 'affiches'), exist_ok=True)
shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'affiche', 'saas-kst-2027.jpg'), os.path.join(out, 'affiches', 'saas-kst-2027.jpg'))
shutil.copy(vue, os.path.join(out, 'vendor', 'vue.global.prod.js'))
_jsp = os.path.join(os.path.dirname(vue), 'jspdf.umd.min.js')
if not os.path.exists(_jsp):
    _jsp = os.path.join(os.path.dirname(vue), '..', '..', '..', 'jspdfpkg', 'package', 'dist', 'jspdf.umd.min.js')
shutil.copy(_jsp, os.path.join(out, 'vendor', 'jspdf.umd.min.js'))
_pdfjs = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'vendorx')
if not os.path.isdir(_pdfjs):
    _pdfjs = os.path.dirname(vue)
for _n in ('pdf.min.js', 'pdf.worker.min.js'):
    if os.path.exists(os.path.join(_pdfjs, _n)):
        shutil.copy(os.path.join(_pdfjs, _n), os.path.join(out, 'vendor', _n))
shutil.copy(logo, os.path.join(out, 'logo-dahira.jpg'))
os.makedirs(os.path.join(out, 'documents'), exist_ok=True)
_docsrc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'documents')
for fn in DOCS.values():
    shutil.copy(os.path.join(_docsrc, fn), os.path.join(out, 'documents', fn))
# --- Application installable (PWA) : icônes, manifeste, service worker ---
import json, time
from PIL import Image, ImageDraw
# Bibliothèque : pages autonomes (cours en fiches)
_bib = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'bibliotheque')
if os.path.isdir(_bib):
    shutil.copytree(_bib, os.path.join(out, 'bibliotheque'), dirs_exist_ok=True)
os.makedirs(os.path.join(out, 'icons'), exist_ok=True)
src = Image.open(logo).convert('RGB')
side = min(src.size); src = src.crop(((src.width - side) // 2, (src.height - side) // 2, (src.width + side) // 2, (src.height + side) // 2))
def icon(size, pad, name):
    bg = Image.new('RGB', (size, size), (10, 61, 46))
    inner = int(size * (1 - 2 * pad))
    lg = src.resize((inner, inner), Image.LANCZOS)
    mask = Image.new('L', (inner, inner), 0); ImageDraw.Draw(mask).ellipse((0, 0, inner - 1, inner - 1), fill=255)
    bg.paste(lg, ((size - inner) // 2, (size - inner) // 2), mask)
    bg.save(os.path.join(out, 'icons', name), optimize=True)
icon(192, 0.06, 'icon-192.png'); icon(512, 0.06, 'icon-512.png'); icon(512, 0.14, 'icon-maskable-512.png'); icon(180, 0.08, 'apple-touch-icon.png')
manifest = {
  'name': 'Dahira Fawaa Idou Darayni – Touba Angers', 'short_name': 'Dahira Darayni', 'lang': 'fr',
  'description': 'Gestion financière et suivi des cotisations du Dahira',
  'start_url': './', 'scope': './', 'display': 'standalone', 'orientation': 'any',
  'background_color': '#f4f1e8', 'theme_color': '#0a3d2e',
  'icons': [
    {'src': 'icons/icon-192.png', 'sizes': '192x192', 'type': 'image/png'},
    {'src': 'icons/icon-512.png', 'sizes': '512x512', 'type': 'image/png'},
    {'src': 'icons/icon-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}
  ]
}
open(os.path.join(out, 'manifest.webmanifest'), 'w', encoding='utf-8').write(json.dumps(manifest, ensure_ascii=False, indent=2))
files = ['./', 'index.html', 'bibliotheque/tazawudu-cours.html', 'app.js', 'vendor/vue.global.prod.js', 'vendor/jspdf.umd.min.js', 'logo-dahira.jpg', 'affiches/saas-kst-2027.jpg', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']
sw = '''/* Service worker : garde une copie du site pour l'ouvrir même sans connexion. Toujours la version en ligne en priorité. */
const CACHE = 'dahira-%s';
const FILES = %s;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || new URL(r.url).pathname.indexOf('/api/') === 0) return;
  e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
''' % (time.strftime('%Y%m%d%H%M%S'), json.dumps(files))
open(os.path.join(out, 'sw.js'), 'w', encoding='utf-8').write(sw)
open(os.path.join(out, 'netlify.toml'), 'w', encoding='utf-8').write('''# Site statique : rien à construire, on publie ce dossier tel quel.
[build]
  publish = "."
  command = ""
  functions = "netlify/functions"

[[headers]]
  for = "/sw.js"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/app.js"
  [headers.values]
    Cache-Control = "no-cache"
''')
# Connexion bancaire (Netlify Functions) : copiée si présente à côté des outils.
_fn = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'banque', 'netlify', 'functions', 'banque.mjs')
if not os.path.exists(_fn):
    _fn = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'serveur-banque', 'netlify', 'functions', 'banque.mjs')
if os.path.exists(_fn):
    os.makedirs(os.path.join(out, 'netlify', 'functions'), exist_ok=True)
    shutil.copy(_fn, os.path.join(out, 'netlify', 'functions', 'banque.mjs'))
    _fd = os.path.join(os.path.dirname(_fn), 'donnees.mjs')
    if os.path.exists(_fd):
        shutil.copy(_fd, os.path.join(out, 'netlify', 'functions', 'donnees.mjs'))
    _ff = os.path.join(os.path.dirname(_fn), 'fichiers.mjs')
    if os.path.exists(_ff):
        shutil.copy(_ff, os.path.join(out, 'netlify', 'functions', 'fichiers.mjs'))
    _fc = os.path.join(os.path.dirname(_fn), 'connexion.mjs')
    if os.path.exists(_fc):
        shutil.copy(_fc, os.path.join(out, 'netlify', 'functions', 'connexion.mjs'))
        open(os.path.join(out, 'package.json'), 'w', encoding='utf-8').write(json.dumps({'name': 'plateforme-dfidta', 'private': True, 'type': 'module', 'dependencies': {'@netlify/blobs': '^11.1.9'}}, indent=2) + '\n')
print('ok', len(html), len(app), sorted(loopvars))
