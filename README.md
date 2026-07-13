# b-analytixx — Site web prototype

Prototype statique initial du site web pour le projet b-analytixx (V2 Minimaliste).

Contenu ajouté:
- index.html : page d'accueil statique avec résumé de la vision et sections principales
- css/styles.css : styles sombres néon (glassmorphism + composants)
- js/main.js : interactions légères (bouton micro demo, chart demo, swipe demo)

Comment lancer:
- Ce prototype est un site statique. Ouvrez `index.html` dans un navigateur (ou servez-le via `npx serve` ou `python -m http.server`).

Prochaines étapes recommandées:
1. Scaffolding Next.js + Tailwind pour transformer ce prototype en application réactive et routée.
2. Intégration de composants (UI Kit) : boutons, cartes, chart (ex: Chart.js ou D3 pour graphiques avancés).
3. Backend minimal (FastAPI / NestJS) pour stocker les paris et la bankroll.
4. Mise en place d'une branche `web/init` si vous préférez un travail hors de la branche par défaut.

Si vous voulez que je pousse ces fichiers dans une branche dédiée (ex: `web/init`) au lieu de la branche par défaut, dites-le et je le ferai.