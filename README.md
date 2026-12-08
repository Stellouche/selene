# Sélène

Mini-observatoire lunaire disponible en français sur `/` et en anglais sur `/en`. L’accueil et la galerie sont prérendus avec l’App Router de Next.js. L’explorateur est un composant client qui présente huit vues représentatives du cycle lunaire dans l’hémisphère Nord. Les textes des deux versions sont dans `src/content/translations.ts`.

## Démarrage

Avec Node.js 22 et npm :

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Pour vérifier ou servir la version de production :

```sh
npm run lint
npm run build
npm start
```

Sur Vercel, sélectionner le préréglage **Next.js**, la racine du dépôt et Node.js 22.x. Le projet peut être construit avec les réglages par défaut et sans variable d’environnement.

## Crédits visuels

**Phases et pleine Lune de l’accueil** — NASA Goddard Space Flight Center / Scientific Visualization Studio, visualisation d’Ernie Wright. [Moon Phase and Libration, 2026](https://svs.gsfc.nasa.gov/5587/).

Les images TIFF de la série « plain », orientées vers le nord, ont été recadrées autour du disque puis converties en WebP avec transparence. L’image 4K de la pleine Lune sert également à l’accueil. Les pourcentages affichés sont des valeurs arrondies pour les images sélectionnées.

| Phase | Image SVS |
| --- | --- |
| Nouvelle Lune | `moon.0429.tif` |
| Premier croissant | `moon.0521.tif` |
| Premier quartier | `moon.0606.tif` |
| Gibbeuse croissante | `moon.0686.tif` |
| Pleine Lune | `moon.0058.tif` |
| Gibbeuse décroissante | `moon.0142.tif` |
| Dernier quartier | `moon.0233.tif` |
| Dernier croissant | `moon.0334.tif` |

Les trois archives ci-dessous ont été converties en WebP en niveaux de gris. Tous les visuels sont servis depuis `public/images`.

| Archive | Crédit | Source |
| --- | --- | --- |
| Empreinte de botte, Apollo 11 (1969) | NASA / Buzz Aldrin | [Apollo 11 Bootprint](https://science.nasa.gov/resource/apollo-11-bootprint/) |
| Mont Hadley, Apollo 15 (1971), AS15-87-11835 | NASA / équipage d’Apollo 15 | [Photographie d’archive](https://www.nasa.gov/image-article/mount-hadley/) · [Fiche NASA Science](https://science.nasa.gov/3d-resources/moon-mount-hadley/) |
| Module Falcon et rover, Apollo 15 (1971) | NASA / Apollo 15 | [Apollo 15 Lunar Module and Rover](https://www.nasa.gov/image-article/apollo-15-lunar-module-rover/) |
