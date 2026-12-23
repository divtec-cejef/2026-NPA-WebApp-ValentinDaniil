
## Lancer le projet

```
npm install
npm run dev
```

En développement, le menu à droite de la barre permet de simuler un rôle (visiteur, utilisateur, admin).
Les données viennent pour l'instant de `src/data/mock.js`, via `src/services/catalogue.js`.

Connexion en dur (en attendant l'API) : `admin@edgerunners.ch` / `admin` (admin) et `david@edgerunners.ch` / `david` (utilisateur).
L'inscription crée un compte en mémoire, perdu au rechargement de la page.