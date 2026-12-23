# MONEXO

Prototype français de gestion de finances personnelles. Node 22.12+ et npm.

- Installation reproductible avec `npm ci`.
- Développement avec `npm run dev`.
- Avec Vite sur le port 5173, lancer `node smoke.mjs` pour les parcours Playwright. Définir CHROME si Chromium est ailleurs que /usr/bin/chromium.
- Vérification TypeScript et production avec `npm run build`, puis `npm run preview`. Configurer le serveur statique pour renvoyer index.html sur les routes applicatives.

## Architecture

React Router sépare la vitrine, les tarifs et /app dans src/main.tsx. Motion et src/style.css gèrent les transitions. Les graphiques publics illustrent un scénario fixe. src/finance.ts conserve les écritures en centimes dans Zustand et localStorage. Le solde initial de 10 830 € est augmenté de toutes les écritures. Les flux et le budget portent sur le mois sélectionné. Le plafond est commun aux mois. L’objectif suit une épargne externe.

## Limites de la démo

Données fictives uniquement. Profil unique sans authentification. Family distingue les membres par libellé sans partage réseau. Assistant déterministe. Aucun paiement. Effacer la clé monexo-demo-v1 pour repartir des exemples.

## Passage en production

Remplacer le stockage local par Supabase Auth et des tables PostgreSQL pour foyers, membres, écritures, plafonds, objectifs et abonnements avec politiques RLS par foyer. Remplacer billing.checkout par un appel authentifié à une Edge Function qui sélectionne le prix côté serveur. Vérifier les signatures des webhooks et dédupliquer leurs événements avant de mettre à jour les droits. Contrôler les droits côté serveur à chaque accès protégé. Ne jamais exposer les clés privées au navigateur.
