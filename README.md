# Mind-Set — application PWA (connaissance de soi et développement personnel)

## Où en est le projet (état réel)

**Terminé et testé dans un navigateur :**
- 6 livres complets, avec couverture, chapitres, exercices, points à retenir, FAQ et suivi de lecture : *Mieux se connaître*, *Comprendre ses émotions*, *Renforcer sa concentration*, *Construire sa confiance*, *Mieux communiquer*, *Développer sa mémoire* (≈ 66 000 mots au total).
- Page de couverture par livre (style Wattpad) et couvertures illustrées dans la bibliothèque.
- Lecteur à chapitres (sommaire, précédent/suivant, chapitre lu, reprise de lecture).
- Administration privée (`admin.html`) pour ajouter des livres en PDF avec couverture.
- Installation PWA, mode hors ligne pour l'application elle-même, nouveau logo.

**Pas encore fait :**
- 2 livres encore en « Aperçu » court : *Apprivoiser le stress* et *Créer de bonnes habitudes* (à ajouter dans `content/`, ou par PDF depuis l'administration).
- Comptes utilisateurs (inscription/connexion), synchronisation entre appareils, avis, communauté, notifications : non réalisés.
- Anglais et wolof : non traduits. Seul le français existe.
- 4 guides seulement (le cahier des charges en demande 60).
- L'administration n'a été testée qu'avec un faux Supabase : elle doit être essayée une première fois avec ton vrai projet.
- Les pages Guides, Quiz et Communauté n'ont pas encore de lien dans la barre du bas.

## Lancer en local
1. Ouvre le dossier dans VS Code.
2. Installe l'extension « Live Server », puis clic droit sur `index.html` > « Open with Live Server ».

## Mettre en ligne (Vercel)
Dépose le dossier sur GitHub, puis dans Vercel : « Add New… » > « Project » > importe le dépôt > « Deploy ». Le site doit être en HTTPS (Vercel le fait).
Pour remplacer l'ancienne version, remplace tout le contenu du dépôt par celui de ce dossier, puis « Commit » et « Push ».

## Administration (ajouter des livres en PDF)
La page est `https://TON-SITE/admin.html`. Elle n'apparaît dans aucun menu public. **La vraie protection est côté serveur** (Supabase) : seul l'email déclaré administrateur peut écrire.

1. Sur supabase.com, crée un projet (ou ouvre celui que tu as déjà).
2. Ouvre `supabase/admin-library.sql`, **remplace `METS-TON-EMAIL-ICI@exemple.com` par ton adresse email administrateur** (celle que tu utilisais).
3. Dans Supabase : « SQL Editor » (Éditeur SQL) > « New query » (Nouvelle requête) > colle tout le fichier > « Run » (Exécuter).
4. Crée ton compte : « Authentication » (Authentification) > « Users » (Utilisateurs) > « Add user » (Ajouter un utilisateur) > « Create new user » : mets **le même email** et un mot de passe solide (10 caractères minimum), coche « Auto Confirm User » (confirmer automatiquement).
5. « Project Settings » (Paramètres du projet) > « API » : copie « Project URL » et la clé « anon public ».
6. Ouvre `config.js` et colle ces deux valeurs. **Ne colle jamais la clé `service_role`.**
7. Redéploie le site, puis ouvre `/admin.html`, connecte-toi, remplis le formulaire (titre, description, PDF, couverture facultative) et clique « Ajouter le livre ».

Le livre apparaît dans la bibliothèque avec sa couverture ; au clic, sa page de couverture propose « Ouvrir le livre (PDF) ». « Masquer » le retire de la bibliothèque (le fichier reste sur le serveur, avec une adresse non devinable) ; « Supprimer » efface le livre et ses fichiers.

## Sécurité
- Aucune clé secrète dans le navigateur ; `config.js` ne contient que l'URL et la clé publique « anon ».
- Droits d'écriture contrôlés par le serveur : fonction `is_admin()` + politiques RLS (tables et stockage).
- Le service worker ne met jamais en cache les requêtes vers d'autres sites, `config.js` ni l'administration.
- Les textes affichés sont échappés (pas d'injection HTML).
- Ne publie jamais de fichier `.env` (il est dans `.gitignore`).

## Ajouter un livre écrit (comme les 6 premiers)
Crée `content/book-7.js` sur le modèle de `content/book-6.js` (id `b7`), ajoute-le dans `index.html` (balise `<script>`) et dans la liste `CORE` de `sw.js`, puis augmente le numéro de version du cache (`mindset-shell-v5`).
