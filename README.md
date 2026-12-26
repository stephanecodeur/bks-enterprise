# BKS ENTREPRISE — intégration Next.js + Tailwind CSS

Reproduction responsive de la maquette fournie, avec une structure Next.js App Router et Tailwind CSS. Les images extraites de la maquette sont dans `public/images/`.

## Démarrer

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Production

```bash
npm run build
npm start
```

## Personnalisation
- `app/page.tsx` : sections, contenus, navigation et annonces.
- `app/globals.css` : styles détaillés et responsive.
- `public/images/` : visuels recadrés depuis la maquette fournie.

Les liens, formulaires et espaces privés sont actuellement des éléments d'interface de démonstration. Ils pourront être connectés à une API, une base de données et un système d'authentification dans une prochaine étape.

## Page Automobile

La page `http://localhost:3000/automobile` est intégrée au projet. Elle comprend des filtres interactifs (vente/location, marque, modèle, prix, année et carburant), une recherche par véhicule, un tri par prix/date, des favoris côté navigateur et des liens de demande de devis/réservation.

Les véhicules, prix et caractéristiques affichés sont des données de démonstration à remplacer par les annonces réelles de BKS ENTREPRISE lors du branchement à la base de données.
