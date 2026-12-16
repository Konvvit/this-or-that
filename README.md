# This or That: Food Edition

A React and TypeScript food-choice game. Pick between two dishes for 20 rounds; your selected dish stays while a new challenger replaces the other. The final pick wins, and you can play again with a fresh shuffle.

The original anime version depended on Jikan API responses. Its unchecked network/response failures could leave it stuck on Loading. This version uses a local catalogue of 24 foods and bundled photos, with no runtime food API or API key.

## Stack

React 18, TypeScript/TSX, CSS, Tailwind CSS, react-confetti, and Create React App.

## Run

```bash
npm ci
npm start
```

Open the URL printed by the server (normally http://localhost:3000).

```bash
npm run build
npm test -- --watchAll=false
```

## GitHub Pages Deployment

The site is configured for https://konvvit.github.io/this-or-that/.
The workflow in `.github/workflows/deploy-pages.yml` installs dependencies,
tests the game, builds the site, and deploys after each push to `master`.
It can also be started manually from the repository's Actions tab.

In Settings > Pages, use **GitHub Actions** as the publishing source.
The repository must be eligible for Pages under its visibility and account plan.
`homepage` in `package.json` sets the repository subpath for scripts, CSS, and photos.
No deployment token or API key needs to be added to the repository.

## Restore from GitHub

Commit `src/data/foods.ts`, the game source, and all 24 photos in `public/foods/`, along with the package files and configuration. No private `.env` file is needed. `PUBLIC_URL` is Create React App's optional deployment base, not an API credential. Dependencies and build output are regenerated with npm.

The catalogue and photos were sourced from [DummyJSON Recipes](https://dummyjson.com/recipes) and are stored locally. Internet is needed to install npm dependencies, but the running game makes no food API or remote image requests. Edit the catalogue and add matching local images to change the menu.
