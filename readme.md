# Installation

Avant de lancer le projet, assurez-vous d’avoir installé **Node.js** et un programme permettant de lancer et gérer des conteneurs Docker (ex: **Docker Desktop**).

1. Ouvrez le dossier contenant le code.
2. Installez les dépendances :
   - Ouvrez un terminal et rendez-vous à la racine du dossier contenant le code.
   - Tapez les commandes suivantes dans l’ordre :

```bash
npm install
docker-compose up -d
node server.js
```

Il est conseillé d'avoir installé Bruno pour le test des routes API. Il suffit d'importer le dossier bruno se trouvant à la racine du dossier contenant le code.