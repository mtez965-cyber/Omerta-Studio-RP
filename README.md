# OMERTA STUDIO RP — Présentation PFE

Ce projet est une application **React + TypeScript + Vite**. Il ne faut pas ouvrir le fichier `index.html` directement avec un double-clic : le navigateur ne compile pas les fichiers `.tsx`.

## Lancer le projet sur Windows

1. Installez **Node.js LTS** depuis https://nodejs.org/ (npm est inclus).
2. Décompressez tout le dossier du projet.
3. Double-cliquez sur `start.bat`.
4. Au premier lancement, le script installe les dépendances. Ensuite, Vite démarre le site et l'ouvre dans le navigateur. Si le navigateur ne s'ouvre pas automatiquement, allez à l'adresse indiquée dans la fenêtre, généralement `http://localhost:3000`.

Vous pouvez aussi lancer manuellement ces commandes dans un terminal ouvert dans le dossier du projet :

```bash
npm install
npm run dev
```

## Préparer le site pour l'hébergement Internet

1. Double-cliquez sur `build.bat` ou exécutez `npm install` puis `npm run build`.
2. Le dossier `dist` sera créé.
3. Publiez **le contenu du dossier `dist`** chez votre hébergeur (Netlify, Vercel ou hébergement statique compatible). Ne publiez pas le `index.html` source seul.

## Dépannage

- Si `npm` ou `node` n'est pas reconnu, installez Node.js LTS puis fermez et rouvrez le terminal.
- Si l'installation échoue, vérifiez la connexion Internet et relancez `start.bat`.
- Si la page reste blanche après le démarrage, ouvrez les outils développeur avec `F12`, consultez l'onglet **Console** et partagez les erreurs rouges.
