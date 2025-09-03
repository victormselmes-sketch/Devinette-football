# Parcours de Footballeur — Vercel + API
Déploiement simple : push sur GitHub → Import Vercel → **Deploy**. 
Cette version inclut deux **fonctions serverless** pour éviter les blocages CORS avec Wikipedia :
- `/api/random?lang=fr|en` : récupère une page aléatoire + catégories.
- `/api/parse?lang=fr|en&title=...` : renvoie le HTML parsé de la page.

## Local
npm install
npm run dev
