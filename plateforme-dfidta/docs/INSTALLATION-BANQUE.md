# Relier la Plateforme Dfidta au compte LCL du Dahira

Installation à faire **une seule fois**, en 30 à 45 minutes environ. Tout est gratuit.
Il faut l'administrateur (Mor Talla DIENG) pour la partie technique, et le trésorier (Alioune SENE) pour l'autorisation chez LCL.

## Comment ça marche

```
Plateforme Dfidta  ──►  petit serveur du Dahira (Cloudflare)  ──►  Enable Banking (agréé DSP2)  ──►  LCL
```

- La plateforme **lit** les opérations et le solde. Elle ne peut **ni payer, ni virer**.
- Les identifiants LCL sont saisis **uniquement sur le site de LCL**. Ni la plateforme, ni le serveur ne les voient.
- L'autorisation dure environ **180 jours**, puis le trésorier la renouvelle en un clic.

## 0. Vérification préalable (à faire en premier)

Le trésorier vérifie où se trouve le compte du Dahira chez LCL :

- **Espace client classique** (lcl.fr ou l'application LCL Mes Comptes) : la connexion directe est possible.
- **LCL Espace PRO** ou **LCL Entreprises** : la connexion directe n'est **pas possible**, car LCL ne l'ouvre pas pour ces espaces. Dans ce cas, on utilise l'**import du relevé CSV**, déjà intégré à la plateforme.

## 1. Enable Banking (l'agrégateur bancaire)

1. Créez un compte sur **https://enablebanking.com**, rubrique *Control Panel*.
2. Allez dans **API applications**, puis **Register new application** :
   - Environment : **Production** ;
   - Application name : `Plateforme Dfidta` ;
   - Allowed redirect URLs : l'adresse du serveur de l'étape 2, suivie de `/callback`. Par exemple `https://dfidta-banque.votre-nom.workers.dev/callback`. Vous pourrez la compléter après l'étape 2.
   - Choisissez de **générer la clé dans le navigateur**. Un fichier `.pem` est téléchargé : gardez-le précieusement et ne l'envoyez à personne.
3. Notez l'**Application ID**, une suite de lettres et de chiffres.
4. Cliquez sur **Activate by linking accounts** et choisissez **LCL**. Le trésorier se connecte chez LCL et autorise. L'application passe alors en **mode restreint**, qui est gratuit et ne lit que les comptes que vous avez reliés vous-mêmes.

## 2. Le serveur bancaire : deux possibilités

### Option A : sur Netlify, avec la plateforme (recommandé si le site est sur Netlify)

La connexion bancaire est **déjà incluse** dans le site : c'est le fichier `netlify/functions/banque.mjs`, et `netlify.toml` le déclare. Elle répond à l'adresse `https://dfidta.netlify.app/api/banque`.

1. Dans Netlify, ouvrez **dfidta › Project configuration › Environment variables** et ajoutez :

| Nom | Valeur | Secret ? |
|---|---|---|
| `EB_APP_ID` | l'Application ID d'Enable Banking | non |
| `EB_PRIVATE_KEY` | tout le contenu du fichier `.pem` | **oui** |
| `ACCESS_KEY` | un mot de passe long choisi par les administrateurs | **oui** |
| `PSU_TYPE` | `business` (essayer `personal` si LCL refuse) | non |

2. **Important : le glisser-déposer ne suffit plus.** Netlify ne met pas en ligne les « fonctions » envoyées par glisser-déposer. Il faut publier avec l'outil Netlify sur l'ordinateur de l'administrateur. Une fois Node.js installé, depuis le dossier `dahira-plateforme` :
   ```
   npm install
   npx netlify-cli login
   npx netlify-cli link        (choisir le site dfidta)
   npx netlify-cli deploy --prod --dir .
   ```
   Vous pouvez aussi relier le site à un dépôt GitHub : chaque modification est alors publiée automatiquement.
3. Dans Enable Banking, l'**Allowed redirect URL** est : `https://dfidta.netlify.app/api/banque/callback`
4. Dans la plateforme, l'**adresse du serveur bancaire** est : `/api/banque`
5. Les fonctions consomment des crédits Netlify. Comme le compte gratuit est épuisé en ce moment, il faudra attendre le renouvellement des crédits, ou passer par l'option B.

### Option B : sur Cloudflare (gratuit, indépendant de Netlify)


1. Créez un compte gratuit sur **https://dash.cloudflare.com**.
2. Dans **Storage & Databases › KV**, faites **Create** et nommez-le `dfidta-banque`.
3. Dans **Workers & Pages › Create › Worker**, nommez-le `dfidta-banque`, puis **Deploy**, puis **Edit code** :
   - effacez le code d'exemple ;
   - collez **tout** le contenu du fichier `worker.js` ;
   - cliquez sur **Deploy**.
4. Dans le worker, allez dans **Settings › Bindings › Add › KV namespace** :
   - Variable name : `BANK` ;
   - KV namespace : `dfidta-banque`.
5. Toujours dans **Settings › Variables and Secrets**, ajoutez :

| Nom | Type | Valeur |
|---|---|---|
| `EB_APP_ID` | Text | l'Application ID d'Enable Banking |
| `EB_PRIVATE_KEY` | **Secret** | tout le contenu du fichier `.pem` (ouvrez-le avec le Bloc-notes) |
| `ACCESS_KEY` | **Secret** | un mot de passe long que vous choisissez (ex. 4 mots au hasard) |
| `APP_URL` | Text | l'adresse de la plateforme, ex. `https://dfidta.netlify.app` |
| `PSU_TYPE` | Text | `business` (compte d'association) ; essayez `personal` si LCL refuse |
| `BANK_NAME` | Text | `LCL` |

6. Notez l'adresse du worker, par exemple `https://dfidta-banque.votre-nom.workers.dev`. En l'ouvrant, vous devez lire « Serveur bancaire de la Plateforme Dfidta : opérationnel ».
7. Retournez dans Enable Banking et vérifiez que l'**Allowed redirect URL** est bien cette adresse suivie de `/callback`.

## 3. Dans la plateforme

1. Allez dans **Documents & bilans › Réglages du bureau › Connexion bancaire (LCL)**.
2. Saisissez l'**adresse du serveur** (`/api/banque` avec Netlify, ou l'adresse du worker Cloudflare) et la **clé d'accès** (la valeur de `ACCESS_KEY`).
3. Cliquez sur **Relier le compte LCL**. Le trésorier est envoyé chez LCL : il se connecte et autorise. Il revient ensuite sur la plateforme avec le message « Compte LCL relié ».
4. Cliquez sur **Vérifier la connexion** : vous devez lire « Compte LCL relié · autorisation valable jusqu'au … ».

## Au quotidien

- Cliquez sur le bouton **Connexion à LCL** en haut, puis **Récupérer les opérations**.
- Vérifiez la liste : les virements reconnus deviennent des reçus, et les débits des dépenses. Puis **Valider et enregistrer**.
- Le solde LCL annoncé par la banque s'affiche pour contrôle.
- Une opération déjà récupérée n'est jamais reprise deux fois.
- Tous les 180 jours environ, le message « autorisation expirée » apparaît : cliquez à nouveau sur **Relier le compte LCL**.

## En cas de problème

| Message | Que faire |
|---|---|
| Serveur injoignable | Vérifier l'adresse du serveur (elle commence par `https://`) |
| Clé d'accès refusée | Ressaisir la clé, qui doit être identique à `ACCESS_KEY` |
| Compte pas encore relié / autorisation expirée | Cliquer sur « Relier le compte LCL » |
| La banque n'a pas répondu (Enable Banking 4xx) | Vérifier `EB_APP_ID`, le fichier `.pem` et l'URL de retour ; essayer `PSU_TYPE` = `personal` |

**Sécurité** : seuls les administrateurs (Mor Talla DIENG, Alioune SENE, Bamba NDIAYE) doivent connaître la clé d'accès. La section « Connexion bancaire » n'est visible que par eux. La liaison est gardée sur l'appareil qui l'a faite : chaque administrateur qui veut synchroniser depuis son propre téléphone clique une fois sur « Relier le compte LCL ». Pour couper l'accès, supprimez le secret `ACCESS_KEY` ou le worker dans Cloudflare.
