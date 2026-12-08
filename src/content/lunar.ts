export const phaseSource = 'https://svs.gsfc.nasa.gov/5587/';
export const phaseCredit = 'NASA / Goddard Space Flight Center Scientific Visualization Studio';

export const phases = [
  {
    "id": "nouvelle-lune",
    "light": 1
  },
  {
    "id": "premier-croissant",
    "light": 15
  },
  {
    "id": "premier-quartier",
    "light": 50
  },
  {
    "id": "gibbeuse-croissante",
    "light": 85
  },
  {
    "id": "pleine-lune",
    "light": 100
  },
  {
    "id": "gibbeuse-decroissante",
    "light": 85
  },
  {
    "id": "dernier-quartier",
    "light": 50
  },
  {
    "id": "dernier-croissant",
    "light": 15
  }
] as const;

export const archives = [
  {
    "id": "apollo-11-empreinte",
    "mission": "Apollo 11 · 1969",
    "credit": "NASA / Buzz Aldrin",
    "source": "https://science.nasa.gov/resource/apollo-11-bootprint/"
  },
  {
    "id": "mont-hadley",
    "mission": "Apollo 15 · 1971",
    "credit": "NASA / Apollo 15",
    "source": "https://www.nasa.gov/image-article/mount-hadley/"
  },
  {
    "id": "apollo-15-rover",
    "mission": "Apollo 15 · 1971",
    "credit": "NASA / Apollo 15",
    "source": "https://www.nasa.gov/image-article/apollo-15-lunar-module-rover/"
  }
] as const;
