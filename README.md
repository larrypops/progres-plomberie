# Progrès Plomberie Douala

Site vitrine Next.js App Router pour Progrès Plomberie à Douala.

## Développement local

```bash
npm install
npm run dev
```

Le site démarre par défaut sur `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Déploiement Vercel

- Framework preset : `Next.js`
- Root directory : racine du dépôt
- Build command : `npm run build`
- Output directory : laisser vide, Vercel détecte Next.js

Les images publiques sont servies depuis `public/images` et référencées avec des chemins `/images/...`.
