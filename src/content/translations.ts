export const languages = [
  { code: "fr", label: "Français", href: "/" },
  { code: "en", label: "English", href: "/en" },
] as const;

export type Language = (typeof languages)[number]["code"];

export const translations = {
  "fr": {
    "title": "Sélène — Observatoire lunaire",
    "description": "Explorez les huit phases de la Lune et retrouvez trois images des missions Apollo.",
    "navigation": "Navigation principale",
    "languages": "Choisir la langue",
    "phasesLink": "Les phases",
    "archivesLink": "Les archives",
    "heroLabel": "Observatoire lunaire",
    "heroHeading": [
      "La Lune,",
      "au fil de sa lumière."
    ],
    "exploreLink": "Explorer les phases",
    "heroCredit": "Pleine Lune · NASA SVS",
    "explorerLabel": "Explorateur",
    "explorerHeading": [
      "Le cycle",
      "lunaire."
    ],
    "hemisphere": "Hémisphère Nord · NASA SVS",
    "phaseLabel": "Phase",
    "illuminated": "du disque éclairé",
    "disc": "Disque lunaire",
    "phasePicker": "Choisir une phase lunaire",
    "galleryLabel": "Archives Apollo",
    "galleryHeading": [
      "Traces",
      "lunaires."
    ],
    "byline": "Réalisé par Stella Petrescu",
    "backToTop": "Retour en haut",
    "phases": {
      "nouvelle-lune": {
        "name": "Nouvelle Lune",
        "description": "La Lune passe entre la Terre et le Soleil. La face tournée vers nous reste presque entièrement dans l’ombre."
      },
      "premier-croissant": {
        "name": "Premier croissant",
        "description": "Un arc de lumière apparaît sur le bord droit du disque. Il s’épaissit de soir en soir, après le coucher du Soleil."
      },
      "premier-quartier": {
        "name": "Premier quartier",
        "description": "La moitié droite du disque est éclairée. Le long de la frontière entre le jour et la nuit, les cratères projettent de longues ombres."
      },
      "gibbeuse-croissante": {
        "name": "Gibbeuse croissante",
        "description": "Plus de la moitié du disque baigne dans la lumière. Une bande d’ombre subsiste à gauche et se resserre à mesure que la pleine Lune approche."
      },
      "pleine-lune": {
        "name": "Pleine Lune",
        "description": "Le Soleil éclaire presque toute la face visible. Les grandes mers lunaires dessinent leurs contours sombres sur le disque."
      },
      "gibbeuse-decroissante": {
        "name": "Gibbeuse décroissante",
        "description": "L’ombre revient par le bord droit. Le disque reste majoritairement éclairé et se lève de plus en plus tard dans la nuit."
      },
      "dernier-quartier": {
        "name": "Dernier quartier",
        "description": "La moitié gauche du disque est éclairée. On peut observer la Lune en fin de nuit et jusque dans la matinée."
      },
      "dernier-croissant": {
        "name": "Dernier croissant",
        "description": "Un mince arc de lumière subsiste à gauche. Il apparaît avant l’aube, quelques jours avant le début d’un nouveau cycle."
      }
    },
    "archives": {
      "apollo-11-empreinte": {
        "title": "Une empreinte dans la poussière",
        "alt": "Empreinte de botte dans le régolithe lunaire"
      },
      "mont-hadley": {
        "title": "Au pied du mont Hadley",
        "alt": "Relief du mont Hadley et traces de roues dans le sol lunaire"
      },
      "apollo-15-rover": {
        "title": "Falcon et le rover lunaire",
        "alt": "Module lunaire Falcon et rover sur le site de Hadley-Apennine"
      }
    }
  },
  "en": {
    "title": "Sélène — Lunar Observatory",
    "description": "Explore the eight phases of the Moon and discover three photographs from the Apollo missions.",
    "navigation": "Main navigation",
    "languages": "Choose language",
    "phasesLink": "The phases",
    "archivesLink": "The archives",
    "heroLabel": "Lunar observatory",
    "heroHeading": [
      "The Moon,",
      "in changing light."
    ],
    "exploreLink": "Explore the phases",
    "heroCredit": "Full Moon · NASA SVS",
    "explorerLabel": "Explorer",
    "explorerHeading": [
      "The lunar",
      "cycle."
    ],
    "hemisphere": "Northern Hemisphere · NASA SVS",
    "phaseLabel": "Phase",
    "illuminated": "of the disc illuminated",
    "disc": "Lunar disc",
    "phasePicker": "Choose a lunar phase",
    "galleryLabel": "Apollo archives",
    "galleryHeading": [
      "Lunar",
      "traces."
    ],
    "byline": "By Stella Petrescu",
    "backToTop": "Back to top",
    "phases": {
      "nouvelle-lune": {
        "name": "New Moon",
        "description": "The Moon passes between Earth and the Sun. The side facing us stays almost entirely in shadow."
      },
      "premier-croissant": {
        "name": "Waxing crescent",
        "description": "An arc of light appears along the right edge of the disc. It grows wider each evening after sunset."
      },
      "premier-quartier": {
        "name": "First quarter",
        "description": "The right half of the disc is lit. Craters cast long shadows along the boundary between day and night."
      },
      "gibbeuse-croissante": {
        "name": "Waxing gibbous",
        "description": "More than half of the disc is bathed in light. A strip of shadow on the left narrows as the full Moon approaches."
      },
      "pleine-lune": {
        "name": "Full Moon",
        "description": "Sunlight reaches almost the entire visible face. The great lunar maria trace dark contours across the disc."
      },
      "gibbeuse-decroissante": {
        "name": "Waning gibbous",
        "description": "Shadow returns along the right edge. Most of the disc remains lit, and the Moon rises later each night."
      },
      "dernier-quartier": {
        "name": "Last quarter",
        "description": "The left half of the disc is lit. Look for the Moon late at night and into the morning."
      },
      "dernier-croissant": {
        "name": "Waning crescent",
        "description": "A thin arc of light remains on the left. It appears before dawn, a few days before a new cycle begins."
      }
    },
    "archives": {
      "apollo-11-empreinte": {
        "title": "A footprint in the dust",
        "alt": "Bootprint in the lunar soil"
      },
      "mont-hadley": {
        "title": "At the foot of Mount Hadley",
        "alt": "Mount Hadley and rover tracks in the lunar soil"
      },
      "apollo-15-rover": {
        "title": "Falcon and the lunar rover",
        "alt": "The Falcon lunar module and rover at the Hadley–Apennine landing site"
      }
    }
  }
};
