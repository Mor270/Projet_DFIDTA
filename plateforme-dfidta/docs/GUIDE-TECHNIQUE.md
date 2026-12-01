# Plateforme Dahira Fawaa Idou Darayni – Touba Angers

Site autonome de gestion financière et de suivi des cotisations : aucune installation, aucun outil de compilation.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Toute l'interface (en-tête, onglets, tableaux, fenêtres). Les couleurs et polices sont en haut, dans `<style>`. |
| `app.js` | Toute la logique : données, calculs (soldes, mensualités, retards), actions des boutons, sauvegarde. |
| `logo-dahira.jpg` | Logo du Dahira (aussi utilisé comme icône d'onglet). |
| `vendor/vue.global.prod.js` | Bibliothèque Vue 3.4.38, embarquée pour ne dépendre d'aucun site extérieur. |
| `vendor/jspdf.umd.min.js` | Bibliothèque jsPDF 2.5.1, pour fabriquer les reçus et récapitulatifs PDF. |
| `manifest.webmanifest`, `sw.js`, `icons/` | Application installable : nom, icônes et copie hors connexion (générés à chaque construction). |

## Tester sur son ordinateur

Ouvrir un terminal dans ce dossier puis :

```
python3 -m http.server 8000
```

et aller sur http://localhost:8000. (Ouvrir `index.html` par double-clic marche aussi dans la plupart des navigateurs.)

## Mettre en ligne sur Netlify (dfidta.netlify.app)

1. Se connecter sur app.netlify.com et ouvrir le site **dfidta**.
2. Onglet **Deploys** → glisser-déposer **tout le dossier** dans la zone « Drag and drop your site output folder here ».
3. Le site est remplacé en quelques secondes.

## Comment le code est organisé

- `app.js` contient une classe `Component` :
  - `this.state` : toutes les données (adhérents, opérations, dépenses, rendez-vous, réglages).
  - `renderVals()` : calcule tout ce qui s'affiche. Dans `index.html`, chaque `{{ V.xxx }}` affiche la valeur `xxx` renvoyée par `renderVals()`.
  - `this.setState({ ... })` : modifie les données ; l'écran se met à jour tout seul.
- `index.html` utilise la syntaxe Vue 3 : `v-if` (afficher si), `v-for` (répéter pour chaque élément), `@click` (action au clic), `:value` (valeur d'un champ).

### Où modifier quoi

| Je veux changer… | Où |
|---|---|
| Activer l'écran de connexion par téléphone | `app.js` : `LOGIN_ENABLED = true` |
| Les membres du bureau et leurs numéros | `app.js` : `BUREAU` et `BUREAU_NAMES` |
| Le montant de la mensualité (10 €/mois) | `app.js` : fonction `DUE` |
| Les caisses de cotisation | `app.js` : objet `F` |
| Les caisses et types de dépense | `app.js` : `EXP` et `typeOptions` |
| Le suivi du virement annuel à la fédération | `app.js` : `fedePaid` (onglet Dépenses, carte Fédération) |
| Les mots repérés dans les libellés bancaires | Dans la plateforme : **Documents & bilans → Mots-clés de classement** (mots par défaut dans `app.js` : `KW_DEF` et `TYPE_DEF`) |
| Le message de relance par défaut | `app.js` : `DEFAULT_TPL` |
| Le message de rappel des événements (« Rappel Saal Magal : Jour J -3 mois ») | `app.js` : `DEFAULT_EV_TPL` |
| Le calendrier des rappels (J -3, -2, -1 mois, J -1 jour) | `app.js` : `remindersOf` |
| Le nom du trésorier sur les reçus | `app.js` : `TREASURER` |
| L'adresse du siège (imprimée seulement sur le rapport financier AG) | Dans la plateforme : **Documents & bilans → Adresse du siège** (à changer tous les 5 ans) |
| La mise en page des reçus et récapitulatifs PDF | `app.js` : `makeReceipt` et `makeRecap` |
| Les couleurs, polices, textes | `index.html` |

## Connexion

L'écran de connexion est **désactivé pour le moment** : le site s'ouvre directement avec l'accès complet (trésorier). L'écran est prêt (numéros de test du bureau, code 1234) et se réactive avec `LOGIN_ENABLED = true` dans `app.js`. Il ne deviendra une vraie protection qu'avec un service d'authentification (voir plus bas).

### Ce que voit un membre simple (quand la connexion sera activée)

- Onglets **Mon espace** (ses versements, son calendrier, le guide de l'adhérent), **Documents & bilans** et **Fiche pratique**.
- Il voit tous les chiffres du Dahira (mois en cours, année, solde, journal de trésorerie, années précédentes), mais le seul document qu'il peut télécharger est le **guide de l'adhérent**. Bilans, journal, liste des membres, reçus et relevés sont réservés au bureau (le trésorier envoie les reçus par WhatsApp).
- Seule restriction : il ne voit pas les informations des autres. Dans ses téléchargements, les noms des autres adhérents sont remplacés par « Adhérent », les bénéficiaires d'entraide par « Aide à un membre », et le tableau des adhérents ne contient que sa ligne.
- Les outils du bureau (sauvegarde, mots-clés, encaissements, dépenses, registre) restent réservés au bureau.


En attendant la connexion, le menu **« Identité »** en haut à droite indique qui se sert de la plateforme sur cet appareil (par défaut **Mor Talla DIENG**). Le choix est retenu par appareil et sert à signer les actions dans l'historique.
## Passage d'une année à l'autre (pas de clôture)

Le Dahira n'a pas d'année fiscale : **aucune clôture à faire**. Au 1er janvier, la plateforme passe toute seule à l'année suivante :
- le **solde continue** sans interruption (il devient le solde au 1er janvier) ;
- les mensualités de la nouvelle année démarrent (10 € × 12) ; ce qui reste de l'année précédente est suivi en **arriéré**, et les versements suivants le soldent en premier ;
- les totaux de l'année précédente restent consultables dans **Documents & bilans → Années précédentes** ;
- les collectes à cheval sur deux années (Saas KST, Magal…) continuent d'être comptées depuis leur année de lancement ;
- les numéros repartent à REC-année-0001 et DEP-année-0001.

## Paiements d'avance

- Un adhérent peut payer ses mensualités en avance : les mois couverts apparaissent en bleu « D'avance » dans son calendrier, et son statut devient « En avance » (ou « Soldé + avance » s'il a dépassé l'année).
- Ce qui dépasse la cotisation de l'année est **reporté automatiquement** sur l'année suivante au 1er janvier (ex. 150 € versés en 2026 → 120 € pour 2026 et 30 € déjà payés pour 2027).

## Banque et espèces

- **Documents & bilans → Banque & espèces** : le solde est réparti entre **le compte LCL** et **les espèces chez le trésorier** (aussi affiché sous le solde en haut de la page).
- Règle : un versement ou une dépense en mode « Espèces » passe par la caisse espèces ; tous les autres modes (virement, Wero, Orange Money, chèque) par la banque.
- Boutons **Dépôt d'espèces à la banque** et **Retrait pour les espèces** : ils déplacent l'argent sans changer le solde total ; ils apparaissent dans le journal de trésorerie comme « mouvement interne ».
- « Espèces détenues au départ » : à ajuster une fois avec le vrai montant en caisse au début du suivi.

## Rapport financier pour l'Assemblée générale

**Documents & bilans → Rapport financier AG (PDF)** : synthèse (solde au 1er janvier, recettes, dépenses, solde, banque / espèces), recettes et dépenses par caisse avec leur part, Barkelou par occasion, dépenses par type, évolution mois par mois, adhérents et taux de cotisation, rendez-vous et collectes, signatures du trésorier et du président. Code : `makeReport` dans `app.js`.

## Application sur téléphone

Le site s'installe comme une application (icône sur l'écran d'accueil, plein écran, ouverture même sans connexion) :
- **Android (Chrome)** : bouton « Installer l'application » en bas à gauche, ou menu ⋮ → « Installer l'application ».
- **iPhone (Safari)** : bouton Partager → « Sur l'écran d'accueil ».
Les mises à jour déposées sur Netlify sont prises en compte à l'ouverture suivante.

## Journal de trésorerie

**Documents & bilans → Journal de trésorerie** : toutes les entrées et sorties datées, toutes années confondues, avec le **solde après chaque opération** et le solde à jour. Filtre par dates (Du / Au) et téléchargement Excel.

### Les années suivantes (2027 → 2036 et au-delà)

- Rien n'est figé sur 2026 : chaque 1er janvier, la plateforme passe à l'année suivante.
- Les matricules des nouveaux adhérents prennent l'année d'inscription (ex. FID-2028-130) ; ceux des anciens ne changent pas.
- Les arriérés non payés s'additionnent d'une année sur l'autre jusqu'à ce qu'ils soient réglés.
- Le **Grand Magal 2027 (18 Safar 1449, date estimée au 23 juillet 2027)** est programmé avec ses rappels. Pour les années suivantes, ajoutez le rendez-vous avec le bouton « + Ajouter » (dates estimées du 18 Safar : 12 juillet 2028, 1er juillet 2029, 21 juin 2030…).

## Reçus PDF

- **Cotisations & entrées** : chaque versement a un bouton **PDF** (télécharge le reçu) et **WhatsApp**.
- **Adhérents** : bouton **Récap PDF** = récapitulatif annuel du membre.
- **Envoi WhatsApp** : sur téléphone, la fenêtre de partage s'ouvre avec le PDF joint (choisir WhatsApp). Sur ordinateur, le PDF est téléchargé et la conversation WhatsApp du membre s'ouvre avec le message prêt : il suffit d'y joindre le fichier.
- Les reçus portent la mention « Ne constitue pas un reçu fiscal ».
- **Adhérents → Voir le guide de l'adhérent** : affiche le guide à l'écran (avec Télécharger / WhatsApp). Texte du guide dans `app.js` : fonction `guideContent` (utilisée à l'écran et pour le PDF).
- **Adhérents → Télécharger le guide de l'adhérent (PDF)** : un guide de 2 pages à envoyer aux membres (cotisations, comment payer, libellé du virement, reçus et rappels, espace personnel, contacts du bureau). Le bouton **Envoyer par WhatsApp** le partage directement. Contenu modifiable dans `app.js` : fonction `makeGuide` (compléter l'IBAN et le numéro Wero / Orange Money, notés « [à compléter] »).

## Saas Keur Serigne Touba

- Montant fixé par statut : **salarié 250 €**, **étudiant 150 €** (statut « Étudiant » de chaque adhérent), date limite **31 janvier 2027**.
- Réglages dans `app.js` : objet `SAAS` (montants, date limite, affiche `affiches/saas-kst-2027.jpg`).
- Le suivi additionne les versements KST depuis 2026, même après le passage à 2027.
- Relances dédiées : fenêtre Relances → onglet « Saas KST » (message avec le reste à verser, le tarif et la date limite).

## Objectifs de collecte des rendez-vous

- Dans un rendez-vous (crayon, ou « + Ajouter »), bloc **Objectifs de collecte** : **objectif collectif** (montant total à réunir) et/ou **part individuelle** salarié / étudiant. Une caisse liée est nécessaire.
- L'Accueil affiche pour chaque rendez-vous : collecté, reste à collecter et objectif, avec une barre de progression. Sans objectif collectif, l'objectif est la somme des parts individuelles.
- Avec une part individuelle, chaque membre voit dans son espace « Votre part : … · versé … · reste … ».
- La **Saas Keur Serigne Touba** utilise ces parts (250 € / 150 € par défaut) : les modifier dans le rendez-vous met à jour le registre, les relances et l'espace des membres.

## Barkelou par occasion

- La caisse **Barkelou** regroupe les séances Barkelou et les autres occasions : **Ramadan / Ndogou, Laylatoul Qadr, Kazu Rajab, Magal de Porokhane, Journée Khassidas, Gamou**, et **Autres** pour les entrées et dépenses exceptionnelles (contribution Gamou Tidianes, parrainage étudiants, caisse de solidarité…).
- En encaissant ou en saisissant une dépense Barkelou, choisir l'**occasion**. Elle est aussi reconnue automatiquement dans la note ou le libellé LCL (RAMADAN, NDOGOU, KAZU, RAJAB, POROKHANE, KHASSIDA, GAMOU, LAYLATOUL, QADR, TIDIANE, PARRAINAGE, SOLIDARITE…).
- **Cotisations & entrées → Barkelou par occasion** : collecté, dépensé et solde de chaque occasion pour l'année. Bouton « + Ajouter » pour une nouvelle occasion (ex. Ziar), « Retirer » pour l'enlever de la liste.
- Liste par défaut et mots reconnus dans `app.js` : `OCC_DEF` et `OCC_KW`.

## Reconnaissance des adhérents (opérations LCL)

Un virement est rattaché à l'adhérent, même sans matricule, dans cet ordre : **matricule** (FID-012) → **RIB** du compte émetteur → **téléphone** écrit dans le libellé → **prénom et nom** → **surnom** → **nom et initiale** (si un seul adhérent correspond). La ligne indique « Reconnu par … ». Si personne ne correspond, le trésorier choisit l'adhérent dans la liste. Un RIB reconnu est enregistré dans la fiche de l'adhérent s'il n'y figurait pas. Code : `identifyMember` dans `app.js`.

## Mots-clés de classement

- **Documents & bilans → Mots-clés de classement** : pour chaque caisse et chaque type de dépense, les mots par défaut et vos mots ajoutés (plusieurs à la fois, séparés par des virgules ; clic sur un mot pour le retirer).
- Ils servent à classer automatiquement les opérations LCL importées **et** les saisies à la main : en tapant la note d'un encaissement (« participation Ziar ») ou le bénéficiaire / la note d'une dépense (« SNCF billets Magal »), la caisse et le type se remplissent tout seuls, avec un message « Reconnu : … ». Un choix fait à la main n'est jamais remplacé.
- Lors du rapprochement LCL, si vous corrigez la caisse d'une opération, un bouton « Retenir « MOT » → caisse » enregistre le mot du libellé pour les prochaines fois.

## Modifier un adhérent

- **Adhérents → Télécharger la liste (Excel)** : fichier `adherents-dahira-AAAA-MM-JJ.csv` avec matricule, prénom, nom, surnom, téléphone complet, statut, adhésion, mensualités et situation (réservé au bureau).

- **Adhérents** : bouton **Modifier** sur chaque ligne → prénom, nom, surnom, téléphone, IBAN, statut Saas KST (salarié / étudiant) et mois d'adhésion.
- Le matricule ne change jamais. Le nouveau nom est repris sur ses opérations ; le statut met à jour le montant Saas dû (250 € / 150 €) et le mois d'adhésion recalcule la mensualité due.

## Corriger ou annuler une opération

- **Cotisations & entrées** et **Dépenses & sorties** : bouton **Modifier** sur chaque ligne de l'exercice en cours.
- La correction met à jour la caisse, la fiche de l'adhérent et le solde ; la ligne garde la mention « corrigé le … ».
- **Annuler** (dans la fenêtre Modifier, avec confirmation) retire le montant des totaux mais garde la ligne, marquée « annulé le … », pour la traçabilité. Les numéros de reçu ne sont jamais réutilisés.
- Les opérations des années précédentes ne sont plus modifiables.

## Historique des actions

**Documents & bilans → Historique des actions** (bureau uniquement) : chaque action importante est notée avec **qui**, **quand** (date et heure) et **quoi** — encaissement, dépense, correction, annulation, adhérent ajouté ou modifié, rendez-vous, dépôt / retrait d'espèces, import du relevé LCL, relances, réglages (mots-clés, occasions, siège), exports et sauvegardes. Filtres par personne, par type et recherche ; téléchargement Excel. Les 3 000 dernières actions sont conservées (et incluses dans la sauvegarde). Code : `audit` dans `app.js`.

## Sauvegarde

- **Documents & bilans → Sauvegarde des données** : « Télécharger une sauvegarde » crée un fichier `sauvegarde-dahira-AAAA-MM-JJ.json` avec toutes les données.
- « Restaurer une sauvegarde » recharge ce fichier (sur un autre ordinateur, ou après une erreur) : les données actuelles sont remplacées.
- La plateforme rappelle en rouge quand la dernière sauvegarde date de plus d'un mois.

## Données

- Les données sont **enregistrées dans le navigateur** (localStorage). Elles restent après un rechargement, mais **uniquement sur cet ordinateur et ce navigateur** : elles ne sont pas partagées entre le trésorier, le président et l'administrateur. Pensez à la **sauvegarde** régulière (Documents & bilans › Réglages du bureau).
- Les 37 adhérents sont les vrais adhérents du Dahira ; au départ, les montants affichés sont des **exemples**.

## Import du relevé LCL

Bouton **« Connexion à LCL »** (en-tête), rubrique « importer un fichier » : télécharger les opérations depuis l'espace client LCL au format **CSV**, puis choisir le fichier. Les colonnes (date, montant ou débit / crédit, libellé) sont reconnues automatiquement, ainsi que l'encodage. Chaque virement est rapproché d'un adhérent (matricule, RIB, téléphone, nom), chaque débit devient une dépense ; on vérifie, on corrige la caisse si besoin, puis « Valider et enregistrer ». Une opération déjà importée n'est **jamais reprise deux fois**.

## Import d'une liste d'adhérents

**Adhérents › Importer une liste (CSV)** : une ligne par adhérent, colonnes *Prénom ; Nom ; Téléphone ; IBAN ; Étudiant* (titres en 1re ligne, ordre libre). Depuis Excel : Fichier › Enregistrer sous › CSV (point-virgule). Les nouveaux adhérents sont ajoutés ; pour ceux qui existent déjà, téléphone, IBAN et statut étudiant sont mis à jour.

## Ce qui demande un service en ligne

| Fonction | Aujourd'hui | Pour aller plus loin |
|---|---|---|
| Connexion personnelle (téléphone + code SMS) | Désactivée : choix « Identité » | Un service d'authentification (ex. Supabase Auth) |
| Données partagées entre plusieurs appareils | Navigateur + sauvegarde / restauration | Une base de données en ligne (ex. Supabase) |
| Relevé LCL | Import du fichier CSV | Connexion directe via un agrégateur bancaire agréé (DSP2) |
| Relances | Listées et envoyées en un clic (WhatsApp / SMS), une par une | Envoi groupé automatique via un service SMS (ex. Brevo) |

**Important (RGPD)** : tant que l'accès n'est pas protégé par une vraie connexion, ne pas saisir les vrais téléphones et IBAN des membres sur un site public.

## Secrétaire générale (Adji Fatou MBAYE)
Dans « Identité », choisir « Adji Fatou MBAYE · Secrétaire générale ». Elle voit **toutes les opérations en lecture seule** :
Accueil, Cotisations & entrées, Dépenses & sorties (avec les noms), Documents & bilans, Fiche pratique, et son propre « Mon espace ».
Aucun bouton de modification ne lui est proposé (encaisser, corriger, dépense, répartir, objectifs, rendez-vous, relances, envoi de reçus, connexion LCL, réglages). Elle n'a pas accès au registre des adhérents.

## Facture jointe à une dépense
Dans « Enregistrer une dépense », bouton « Joindre la facture (photo ou PDF) ». Sur téléphone, on peut prendre la photo directement.
Les photos sont réduites automatiquement (environ 100 à 300 Ko) ; les PDF sont acceptés jusqu'à 1,5 Mo.
Dans le tableau des dépenses, la colonne « Facture » affiche « Voir » : aperçu de la photo et bouton « Télécharger la facture ».
Les factures sont gardées sur l'appareil (navigateur) avec les autres données ; pensez à faire la sauvegarde régulièrement.

## Wero
Les paiements Wero arrivent sur le numéro du trésorier Alioune SENE (06 51 59 40 35), donc sur son compte personnel.
La plateforme les compte « chez le trésorier », comme les espèces, jusqu'à ce qu'il fasse un « Dépôt à la banque ».
Ainsi, le solde « En banque (LCL) » correspond toujours au relevé LCL.

## Connexion directe au compte LCL
Documents & bilans › Réglages du bureau › **Connexion bancaire (LCL)**. Installation unique et gratuite (Enable Banking + petit serveur Cloudflare) : voir **INSTALLATION-BANQUE.md** et le dossier `serveur-banque/` (fichier `worker.js`).
Ensuite, le bouton **« Connexion à LCL »** de l’en-tête récupère les nouvelles opérations et le solde du compte ; on vérifie, puis on valide. L'import CSV reste disponible en secours.

## Non-adhérents et fédération
Dans « Encaisser », le champ **Versé par** propose « Non-adhérent (sympathisant, invité, don) » et « Fédération (ex. participation au Magal) ». Dans l'import du relevé LCL, un virement non reconnu est accepté par défaut comme « non-adhérent » (ou « fédération », ou attribué à un adhérent au choix). On saisit le nom : il figure seulement sur le reçu et dans le journal (mention « non-adhérent » ou « fédération ») et **n'est pas ajouté** à la liste des adhérents. Le montant compte bien dans la caisse choisie.

## Adhérents inactifs
Un adhérent sans aucune participation depuis **12 mois** sort automatiquement de la liste, des relances et des totaux (section « Adhérents inactifs » sous le registre). Son historique est conservé ; il revient dès qu'il participe, ou avec le bouton « Réintégrer ».

## Progression du Dahira (vue des membres)
Dans « Mon espace », les membres voient la progression globale : objectifs des événements (ex. Saas KST) et total collecté par caisse dans l'année, sans aucun nom ni détail individuel.

## Objectifs et barres de progression
Les 5 cartes de l'Accueil affichent une barre de progression selon l'objectif de l'année :
Mensualités = nombre d’adhérents × 120 € (calcul automatique) ;
Grand Magal, Keur Serigne Touba, Jayanté et Barkelou = objectifs à définir par le bureau (administrateur, trésorier, président) directement dans chaque carte de l'Accueil (bouton « Définir » / « Modifier »), ou dans Documents & bilans › Réglages du bureau › Objectifs de l'année.

## Ce que voient les membres (Mon espace)
- **Progression du Dahira** : les 5 caisses avec le montant global, la barre et l'objectif (sans la méthode de calcul), et les objectifs d'événements (ex. Saas KST).
- **Mon avancement par caisse** : leurs propres versements, avec une barre individuelle pour les Mensualités (sur 120 € par an) et le Saas KST (leur part salarié / étudiant).

## Parts individuelles (toutes les caisses)
En plus de l'objectif global, chaque carte (Grand Magal, Jayanté, Barkelou) peut recevoir une **part par adhérent** (salarié / étudiant) via « Définir / Modifier ». Chaque membre voit alors sa barre personnelle et « Votre part : … · reste … » dans Mon espace. Si l'objectif global est vide, il est calculé avec ces parts. Mensualités : 120 €/an ; KST : parts du Saas.

## Versements sans libellé : « Autres · à répartir »
Tout versement dont le libellé ne permet pas de reconnaître la caisse va dans **« Autres · à répartir »** (il compte déjà dans le solde). Un encadré « N versements à répartir » apparaît sur l'Accueil et dans Cotisations : après échange avec la personne, le trésorier clique sur **Répartir** et choisit la bonne caisse (et l'occasion pour Barkelou). C'est aussi un choix possible lors d'un encaissement manuel.

## Mensualités de l'année précédente non soldées
Un adhérent qui n'a pas versé ses 120 € de l'année précédente voit, dans « Mon avancement », une carte **« Mensualités 2026 · à régler »** (barre, montant restant), à côté de la carte de la nouvelle année. Ses versements de mensualité soldent d'abord ce reste. Dès que tout est réglé, la carte disparaît et seule l'année en cours reste affichée.

## Objectifs personnels (par adhérent)
Adhérents › **Modifier** un adhérent › « Objectifs personnels » : montant d'engagement propre à cette personne pour le Grand Magal, Keur Serigne Touba (Saas), Jayanté et Barkelou. S'il est rempli, il remplace la part commune (salarié / étudiant). L'adhérent voit dans « Mon avancement » sa barre et « Votre part : … · reste … » par rapport à son objectif personnel ; le Saas, les relances KST et « Votre part » des rendez-vous en tiennent compte. Mensualités : 120 € pour tous.

## Voir la plateforme comme un adhérent

Dans « Identité », le choix **Moustapha THIAM · Adhérent** permet aux administrateurs d’afficher la plateforme exactement comme la voit un adhérent simple : son espace, ses mensualités, ses objectifs et la progression globale du Dahira, sans le nom des autres membres ni aucun bouton de modification.

## Rendez-vous passés

Un rendez-vous dont la date est passée reste affiché (mention « passé · collecte à compléter ») tant que sa collecte n'a pas atteint l'objectif. Il disparaît de lui-même dès que le montant est complet, ou quand le trésorier le supprime (bouton crayon, puis « Supprimer »). Un rendez-vous passé sans objectif de collecte disparaît le lendemain.

## Formule « Serigne »

Les hommes sont salués « Serigne » + prénom (accueil de Mon espace, reçus, récapitulatifs, rappels). Les femmes gardent leur prénom tel quel (souvent déjà « Sokhna … »). La civilité est devinée d'après le prénom et se corrige dans la fiche de l'adhérent (champ Civilité).

## Rapports et relevés sur une période

- **Rapport financier (PDF)** et **Télécharger le bilan** (Excel) : choisissez « Du » et « Au » dans l'encadré « Rapport financier & bilan ». Sans dates, c'est l'exercice complet (rapport AG). « Exercice complet » efface les dates.
- **Relevé (PDF)** : dans le Journal de trésorerie, choisissez « Du » et « Au », puis « Relevé (PDF) » (solde avant la période, toutes les opérations, totaux et solde de fin). « Télécharger (Excel) » donne la même chose en tableur.

## Objectif global et objectif par tête

Chaque carte de caisse affiche deux objectifs :
- **Objectif global** : le montant visé pour la caisse. S'il n'est pas saisi, il est calculé en additionnant les parts de tous les adhérents.
- **Par tête** : ce que chaque adhérent doit apporter, salarié et étudiant (mensualités : 120 € par an pour tous ; Keur Serigne Touba : parts du Saas).
Le bureau les règle avec « Définir » / « Modifier » sur la carte. Un objectif personnel saisi dans la fiche d'un adhérent remplace sa part par tête.

## Partage en ligne entre administrateurs

Sur le site Netlify, les modifications des administrateurs sont enregistrées en ligne (fonction `netlify/functions/donnees.mjs`, Netlify Blobs) et vues par tous. Les adhérents saisissent une fois le code du Dahira ; les administrateurs saisissent en plus la clé administrateur (Réglages › Partage entre administrateurs). Installation : `INSTALLATION-PARTAGE.md`.

## Dépenses : bénéficiaire facultatif

Le champ « Bénéficiaire / fournisseur » d'une dépense est facultatif (inutile pour une salle, par exemple). Il reste obligatoire pour une aide de la caisse Jayanté.

## Ce que voit un adhérent simple

Onglets **Mon espace** et **Fiche pratique** uniquement : ni « Documents & bilans », ni le solde du Dahira en temps réel. La secrétaire générale garde les documents, les bilans et le solde (lecture seule).

## Bibliothèque

Onglet **Bibliothèque**, visible par tout le monde (adhérents compris) : cours et documents de la Commission scientifique.
- **Accès libre, sans code** : sur l'écran du code du Dahira, le bouton « Ouvrir la Bibliothèque » montre uniquement les cours et documents (aucune donnée des adhérents). Lien direct à partager : `https://dfidta.netlify.app/?bibliotheque`.
- **Tazawudu-C-Cighar · cours en fiches** : lecture dans la plateforme (chapitres, fiches, écoute lente point par point) ou en plein écran (`bibliotheque/tazawudu-cours.html`).
- **Tazawudu-C-Cighar · synthèse illustrée** (PDF) : Lire / Télécharger.
**Ajouter / retirer** : seuls Mor Talla DIENG (Admin) et Bamba NDIAYE (Président) voient « + Ajouter une ressource » et « Retirer ».
- Par fichier (PDF, image, audio…) : sur le site en ligne avec la clé administrateur, le fichier est rangé sur Netlify (fonction `fichiers.mjs`, 5 Mo max). Sans serveur, il reste sur l'appareil (2,5 Mo max).
- Par lien : YouTube, Google Drive, etc. (pour les fichiers lourds).
- « Retirer » demande une confirmation ; les ressources d'origine retirées peuvent être rétablies.

## Connexion des adhérents par SMS (prête, désactivée)

Voir `INSTALLATION-CONNEXION-SMS.md`. Prénom + nom + téléphone → code à 5 chiffres par SMS → espace personnel (données des autres anonymisées par le serveur). Le bureau (Mor Talla, Alioune, Bamba) et Adji Fatou entrent sans SMS avec leur clé. Activation : `LOGIN_SMS=1` sur Netlify.
