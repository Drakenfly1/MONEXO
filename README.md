# MONEXO

Prototype français de gestion de finances personnelles. Node 22.12+ et npm.

- Installation reproductible avec `npm ci`.
- Développement avec `npm run dev`.
- Avec Vite sur le port 5173, lancer `node smoke.mjs` pour les parcours Playwright. Définir CHROME si Chromium est ailleurs que /usr/bin/chromium.
- Vérification TypeScript et production avec `npm run build`, puis `npm run preview`. Configurer le serveur statique pour renvoyer index.html sur les routes applicatives.

## Architecture

Le frontend suit une organisation MVC adaptée à React. Le point d’entrée `src/main.tsx` initialise React Router, Motion et les styles.

- `src/models/` contient les écritures, agrégats, offres et données persistées.
- `src/controllers/` relie les actions de l’utilisateur aux modèles, prépare les analyses et suspend les animations hors écran.
- `src/views/` assemble les écrans et les routes publiques et privées de démonstration.
- `src/components/` regroupe les éléments réutilisables, de la navigation aux formulaires.
- `src/styles/` sépare la présentation de base et les transitions interactives.

Avec Vite en cours d’exécution, lancer `node motion-test.mjs` pour vérifier le défilement, les préférences de mouvement, la navigation clavier et la suppression d’une opération. Les séquences réversibles de src/styles/scroll.css et les animations liées à la position de défilement utilisent les timelines CSS lorsque le navigateur les prend en charge. Sinon, les sections restent lisibles sans cet effet.

Les graphiques publics illustrent un scénario fixe. `src/models/finance.ts` conserve les écritures en centimes dans Zustand et localStorage. Le solde initial de 10 830 € est augmenté de toutes les écritures. Les flux et le budget portent sur le mois sélectionné. Le plafond est commun aux mois. L’objectif suit une épargne externe.

## Limites de la démo

Données fictives uniquement. Profil unique sans authentification. Family distingue les membres par libellé sans partage réseau. Assistant déterministe. Aucun paiement. Effacer la clé monexo-demo-v1 pour repartir des exemples.

## Passage en production

Remplacer le stockage local par Supabase Auth et des tables PostgreSQL pour foyers, membres, écritures, plafonds, objectifs et abonnements avec politiques RLS par foyer. Remplacer billing.checkout par un appel authentifié à une Edge Function qui sélectionne le prix côté serveur. Vérifier les signatures des webhooks et dédupliquer leurs événements avant de mettre à jour les droits. Contrôler les droits côté serveur à chaque accès protégé. Ne jamais exposer les clés privées au navigateur.

## Tableau de bord

Le graphique présente le solde après chaque opération du mois, dans l’ordre chronologique. À date égale, il conserve l’ordre de saisie. Le solde actuel comprend toutes les opérations, indépendamment du filtre. Le filtre de catégorie et la recherche affectent uniquement la liste. Lancer `node dashboard-test.mjs` avec Vite sur le port 5173 pour vérifier la modification, la persistance et les filtres.
