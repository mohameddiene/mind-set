# Mind-Set — correctif de lecture et préparation Firebase

## Correctif inclus
- Les livres complets (1 à 6) ouvrent maintenant directement le premier chapitre, ou le dernier chapitre consulté.
- Le bouton « Sommaire » permet de revenir à la table des matières.
- Les fichiers et contenus d'origine ont été conservés.

## État vérifié des livres
- Livres 1 à 6 : contenus locaux présents, de 11 à 12 chapitres chacun.
- Livres 7 et 8 : encore en aperçu dans cette version.
- Les contenus complets ne sont pas remplacés par des résumés.

## Connexion Firebase : configuration requise
Cette archive ne peut pas activer une authentification Firebase réelle sans les identifiants du projet Firebase du propriétaire. Aucun identifiant Firebase n'était présent dans le ZIP. Pour activer l'inscription/connexion email, il faut créer un projet Firebase, activer Authentication > Sign-in method > Email/Password, enregistrer une application Web et fournir son objet `firebaseConfig`.

L'espace administrateur sécurisé nécessite également une règle de rôle (custom claims via Firebase Admin SDK ou rôle Firestore protégé par règles), ainsi que des règles Firestore/Storage. Ne jamais placer une clé privée Firebase Admin ou un secret serveur dans le code du navigateur.

L'adresse administrateur à autoriser est : lebusinessman008@gmail.com

## Statistiques
Les installations PWA ne sont pas mesurables de manière universelle sur tous les navigateurs. On peut compter les événements d'installation remontés par les navigateurs compatibles, en les présentant comme « installations détectées », pas comme un total absolu. Les connexions et lectures doivent être enregistrées côté serveur après activation de Firebase.

## Déploiement
Déployer le dossier sur HTTPS après configuration Firebase. Tant que le projet Firebase n'est pas configuré, les comptes ne peuvent pas fonctionner.
