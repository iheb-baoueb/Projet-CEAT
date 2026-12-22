# Configuration SMTP du formulaire de contact

Le formulaire envoie les demandes à `contact@ceat-baouab.com` par SMTP authentifié avec PHPMailer. Aucun mot de passe n'est enregistré dans le dépôt.

## Valeurs à obtenir

Demandez à l'hébergeur de l'adresse expéditrice `contact@ceat-baouab.com` les paramètres SMTP sortants :

| Variable serveur | Valeur à fournir |
| --- | --- |
| `CEAT_SMTP_HOST` | Nom du serveur SMTP, par exemple `smtp.votre-hebergeur.tld` |
| `CEAT_SMTP_PORT` | Port TLS (souvent 587) ou SSL (souvent 465) |
| `CEAT_SMTP_USERNAME` | Identifiant SMTP complet |
| `CEAT_SMTP_PASSWORD` | Mot de passe SMTP ou mot de passe d'application |
| `CEAT_SMTP_ENCRYPTION` | `tls` pour STARTTLS ou `ssl` pour SSL implicite |
| `CEAT_MAIL_FROM` | Adresse expéditrice autorisée par le fournisseur, normalement `contact@ceat-baouab.com` |

Le fournisseur doit autoriser cette adresse dans le champ expéditeur. Le formulaire conserve `contact@ceat-baouab.com` comme destinataire et utilise l'adresse du visiteur en `Reply-To`.

## Déploiement

1. Installer les dépendances pendant la préparation du déploiement avec `composer install --no-dev --optimize-autoloader` et publier le dossier `vendor/` généré, ou exécuter Composer sur le serveur.
2. Dans le panneau de l'hébergeur ou la configuration PHP-FPM/Apache, définir les six variables ci-dessus pour l'application PHP. Ne pas les mettre dans un fichier public, le HTML ou le dépôt Git.
3. Vérifier que le serveur autorise les connexions sortantes vers le serveur SMTP sur le port configuré.
4. Après le déploiement, envoyer un message de test depuis le formulaire et confirmer sa réception dans la boîte CEAT, ainsi que l'absence de rejet dans les journaux du serveur.

## Test local

Définir les mêmes variables dans l'environnement du processus PHP avant de lancer le serveur local. Sans ces variables, l'endpoint répond volontairement `503` et n'essaie pas d'envoyer le message. Utiliser uniquement des identifiants SMTP autorisés et ne pas les partager dans le dépôt.