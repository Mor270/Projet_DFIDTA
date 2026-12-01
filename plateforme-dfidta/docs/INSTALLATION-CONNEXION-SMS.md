# Connexion des adhérents par code SMS

La connexion par SMS est **prête mais désactivée**. Tant qu'elle est désactivée, rien ne change : les adhérents entrent avec le code du Dahira.

## Ce que voit un adhérent, une fois activée

1. Il saisit son **prénom**, son **nom** et son **numéro de téléphone**.
2. Il reçoit par SMS un **code à 5 chiffres**, valable 10 minutes.
3. Il saisit le code : il arrive dans **son espace**, et ne reçoit que ses propres informations (les autres adhérents restent anonymes, seuls les totaux sont visibles).
4. Il reste connecté sur son téléphone (180 jours), jusqu'à ce qu'il se déconnecte.

**Sans SMS :** Mor Talla DIENG, Alioune SENE et Bamba NDIAYE (clé administrateur), Adji Fatou MBAYE (clé de la secrétaire), par « Membre du bureau ? Accès bureau ».
La **Bibliothèque** reste ouverte à tous, sans connexion.

## Avant d'activer

- **Le numéro de téléphone de chaque adhérent doit être enregistré dans sa fiche** (onglet Adhérents › fiche). Sans numéro, l'adhérent ne peut pas se connecter.
- Le **partage en ligne** doit être installé (voir `INSTALLATION-PARTAGE.md`).

## 1. Choisir un fournisseur de SMS (payant, quelques centimes par SMS)

**Brevo** (français, simple) : créer un compte sur brevo.com, acheter un pack de SMS, puis dans *Paramètres › Clés API* créer une clé.

ou **Twilio** : compte sur twilio.com, un numéro d'envoi ou un « Messaging Service », puis noter *Account SID* et *Auth Token*.

## 2. Variables dans Netlify (Project configuration › Environment variables)

| Nom | Valeur | Secret |
|---|---|---|
| `LOGIN_SMS` | `1` pour activer (supprimer ou `0` pour désactiver) | non |
| `SESSION_SECRET` | une longue phrase au hasard | **oui** |
| `SECRETARY_KEY` | la clé d'Adji Fatou MBAYE | **oui** |
| `SMS_PROVIDER` | `brevo` ou `twilio` | non |
| `SMS_SENDER` | `Dahira` (11 caractères max) | non |
| `BREVO_API_KEY` | si Brevo | **oui** |
| `TWILIO_SID`, `TWILIO_TOKEN`, `TWILIO_FROM` | si Twilio | **oui** |

Pour un essai sans envoyer de SMS : ajouter `DEV_SHOW_CODE` = `1` et ne pas mettre de fournisseur ; le code s'affiche alors à l'écran. **À retirer avant d'ouvrir aux adhérents.**

## 3. Publier, puis tester

Republier le site (GitHub ou `npx netlify-cli deploy --prod`). Ouvrir le site sur un téléphone : l'écran « Espace des adhérents » apparaît. Tester avec votre propre numéro enregistré dans une fiche.

## Sécurité

- 3 demandes de code maximum par numéro et par quart d'heure ; 5 essais par code.
- Le message ne dit jamais si un numéro est inconnu.
- Changer `SESSION_SECRET` déconnecte tous les adhérents.

## Dans l'aperçu (sans serveur)

Documents & bilans › Réglages › « Connexion des adhérents par SMS » › **Essayer l'écran de connexion** : l'écran s'affiche sur cet appareil, aucun SMS n'est envoyé et le code apparaît à l'écran. « Fermer l'accès bureau » permet de le tester comme un adhérent.
