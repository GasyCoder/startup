# RIVO — Landing page

Landing page bilingue français/anglais, migrée de la maquette `x-dc` vers React, TypeScript, Vite et Tailwind CSS v4. Les logos et les polices sont servis localement.

## Démarrage

Node.js 22.16+ et pnpm 10 sont utilisés dans ce projet.

```sh
pnpm install
pnpm dev
```

Ouvrir l’adresse affichée par Vite. L’anglais est la langue initiale, comme dans la maquette. Le sélecteur FR/EN mémorise le choix dans `localStorage` quand le navigateur le permet. Le titre, la description de page et les aperçus du produit suivent la langue sélectionnée.

## Vérification et production

```sh
pnpm typecheck
pnpm build
pnpm preview
```

Le dossier `dist/` contient le site statique à héberger. `index.html` doit être servi par Vite en développement ; l’ouvrir directement comme fichier ne compile pas React.

## Organisation

- `src/sections/` : sections de la landing page.
- `src/components/layout/` : navigation, identité et pied de page.
- `src/components/mockups/` : aperçus illustratifs du produit avec données de démonstration.
- `src/components/ui/` : éléments de présentation réutilisables.
- `src/i18n/locales/` : textes français et anglais, vérifiés par le type `Messages`.
- `src/lib/config.ts` : adresse de l’application, lien GasyCoder et adresse de contact.
- `src/index.css` : thème Tailwind, styles partagés et animations respectant la réduction de mouvement.
- `legacy/` : maquette d’origine, son runtime et ses images, conservés pour référence.

« Demander une démo » ouvre le logiciel de messagerie avec un sujet traduit et l’adresse `contact@rivo.mg`. « Ouvrir RIVO » renvoie vers `https://project.rivo.mg`. Les aperçus sont des illustrations, sans connexion au système clinique. Le menu mobile se ferme à la sélection d’une section ou avec Échap.
