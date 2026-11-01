# Mano-shop — Boutique en ligne

Site e-commerce de linge et décoration de maison : catalogue, fiches produit, panier et commande.

**Démo :** https://zacksslecapitaine1-pixel.github.io/boutique-/

## Fonctionnalités

- Page d'accueil et catalogue de produits
- Fiche détaillée par produit
- Panier persistant et page de commande (checkout)
- Page de contact

## Stack technique

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · React Router · TanStack Query

## Architecture

```
boutique-/
├── src/
│   ├── pages/         Index, Shop, ProductDetail, Cart, Checkout, Contact, NotFound
│   ├── components/    composants du site + ui/ (shadcn)
│   ├── context/       CartContext (état du panier)
│   ├── data/          products.ts (catalogue)
│   ├── hooks/ lib/ test/
│   └── assets/
├── public/
├── vite.config.ts
└── .github/workflows/ déploiement GitHub Pages
```

## Installation

```bash
npm install
npm run dev      # développement
npm run build    # production
```

## Déploiement

Le workflow GitHub Actions construit le site et le publie sur GitHub Pages à chaque push sur `master`.

## Auteur

Créé par **Zackss (Oumate Razakou)** — [Dev.zak](https://dev-zak.netlify.app), développeur Full Stack & automatisation IA à Lomé, Togo.
