# Partager les données entre administrateurs (Netlify)

Sans cette installation, chaque modification reste dans le navigateur de celui qui la fait. Avec elle, tout ce que font Mor Talla DIENG, Alioune SENE et Bamba NDIAYE est enregistré en ligne sur Netlify, et tout le monde voit la même version.

À faire **une seule fois**, en 15 minutes environ, par l'administrateur.

## 1. Choisir deux codes

| Nom dans Netlify | Pour qui | Exemple |
|---|---|---|
| `ADMIN_KEY` | Les 3 administrateurs seulement. Permet d'**enregistrer**. | 4 mots au hasard, ex. `baobab-lune-sable-127` |
| `DAHIRA_CODE` | Tous les adhérents (groupe WhatsApp). Permet de **lire**. | un code simple, ex. `darayni2026` |

## 2. Les déclarer dans Netlify

Dans **dfidta › Project configuration › Environment variables › Add a variable**, créez `ADMIN_KEY` et `DAHIRA_CODE` en cochant **Secret**.

## 3. Publier le site avec ses fonctions

Le glisser-déposer ne publie pas les fonctions. Une fois Node.js installé sur l'ordinateur de l'administrateur, depuis le dossier `dahira-plateforme` :

```
npm install
npx netlify-cli login
npx netlify-cli link        (choisir le site dfidta)
npx netlify-cli deploy --prod --dir .
```

Vous pouvez aussi relier le site à un dépôt GitHub : Netlify installe et publie tout seul à chaque modification.

## 4. Mise en service

1. Ouvrez le site : il demande le **code du Dahira**. Saisissez `DAHIRA_CODE`.
2. Allez dans **Documents & bilans › Réglages › Partage entre administrateurs**, saisissez la **clé administrateur** (`ADMIN_KEY`), puis cliquez sur **Enregistrer la clé**.
3. La première fois, les données de votre appareil sont envoyées en ligne : **faites-le depuis l'appareil qui a les bonnes données**.
4. Alioune et Bamba font les étapes 1 et 2 sur leurs propres téléphones. Ils récupèrent alors automatiquement les données partagées.
5. Envoyez le code du Dahira aux adhérents dans le groupe WhatsApp. Ils le saisissent une seule fois.

## Au quotidien

- Chaque modification d'un administrateur est enregistrée en ligne en une ou deux secondes.
- Les autres appareils se mettent à jour à l'ouverture du site et toutes les minutes.
- Si deux administrateurs modifient au même moment, le second voit le message « … a enregistré une modification juste avant vous » : la plateforme se met à jour et il refait sa dernière modification.
- Sans clé administrateur, on peut regarder mais rien n'est enregistré en ligne.
- Une sauvegarde est gardée chaque jour sur Netlify (Blobs, magasin `dfidta`).
- Les fichiers ajoutés à la Bibliothèque sont rangés dans le magasin `dfidta-fichiers` (5 Mo max par fichier).

## Sécurité

- Changer `ADMIN_KEY` dans Netlify retire immédiatement le droit d'enregistrer à tous les appareils ; il faut ensuite saisir la nouvelle clé.
- Changer `DAHIRA_CODE` oblige tout le monde à saisir le nouveau code.
- Les fonctions Netlify consomment des crédits : le compte doit en avoir.
