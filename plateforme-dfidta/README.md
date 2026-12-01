# Plateforme Dfidta

Gestion financière et suivi des cotisations du **Dahira Fawaa Idou Darayni – Touba Angers**.

> ⚠️ **Dépôt privé obligatoire.** Il contient les noms et téléphones des adhérents, le RIB, les statuts et le procès-verbal de l'association.

## Contenu

| Dossier | Rôle |
|---|---|
| `site/` | Le site **prêt à publier** (Netlify le met en ligne tel quel) |
| `site/netlify/functions/` | `donnees.mjs` : partage des données entre administrateurs · `banque.mjs` : connexion LCL |
| `source/` | La source de la plateforme (`Main.dc.html`, version ordinateur et téléphone) |
| `outils/build.py` | Transforme la source en site |
| `documents/` | Statuts, récépissé, RIB, PV de l'AG, lettre aux mandataires (PDF) |
| `affiche/`, `vendor/` | Logo, affiche du Saas, bibliothèques (Vue, jsPDF) |
| `serveur-banque/` | Connexion bancaire : version Netlify et version Cloudflare (`worker.js`) |
| `docs/` | Guides : partage en ligne, connexion LCL, guide technique |

## Mettre en ligne avec Netlify

1. Sur Netlify : **Add new project › Import an existing project › GitHub**, choisissez `plateforme-dfidta`.
2. Laissez les réglages proposés (ils viennent de `netlify.toml` : dossier publié `site`, fonctions `site/netlify/functions`).
3. Dans **Project configuration › Environment variables**, ajoutez :
   - `ADMIN_KEY` et `DAHIRA_CODE` (partage des données) — voir `docs/INSTALLATION-PARTAGE.md` ;
   - `EB_APP_ID`, `EB_PRIVATE_KEY`, `ACCESS_KEY`, `PSU_TYPE` (connexion LCL, facultatif) — voir `docs/INSTALLATION-BANQUE.md`.
4. **Deploy**. Ensuite, chaque modification envoyée sur GitHub est publiée automatiquement.

Le compte Netlify doit avoir des crédits disponibles : les fonctions en consomment.

## Modifier la plateforme

1. Modifiez `source/Main.dc.html`.
2. Reconstruisez le site : `npm run construire` (Python 3 et le module Pillow sont nécessaires).
3. Envoyez les changements sur GitHub.

## Bureau

- Président : Bamba NDIAYE
- Trésorier : Alioune SENE
- Secrétaire générale : Adji Fatou MBAYE
- Administrateur de la plateforme : Mor Talla DIENG
