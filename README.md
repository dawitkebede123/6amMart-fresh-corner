# Fresh Corner Ethiopia - Grocery & More

A React web app for Fresh Corner Ethiopia, offering fresh groceries and Ethiopian staples. Built with Vite, React Router, and mock product data. Prices in Ethiopian Birr (Br).

## Features

- **Home** – Hero, featured categories, featured products
- **Products** – Grid listing with category filter
- **Product Detail** – Single product view with add to cart
- **Shopping Cart** – Add/remove items, persist in localStorage
- **Checkout** – Form (name, phone, address) with order confirmation

## Tech Stack

- React 18
- Vite 5
- React Router 6
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output in `dist/`.

## Deploy for Free

### Vercel (Recommended)

1. Push code to GitHub
2. Sign up at [vercel.com](https://vercel.com) with GitHub
3. Import repo → Vercel auto-detects Vite
4. Deploy (no config needed; `vercel.json` handles SPA routing)

### Netlify

1. Push to GitHub
2. Sign up at [netlify.com](https://netlify.com)
3. Add new site → Import from Git
4. Build command: `npm run build`
5. Publish directory: `dist`
6. `public/_redirects` handles SPA routing

### GitHub Pages

1. Add `"homepage": "https://username.github.io/fresh-corner-ethiopia"` to `package.json`
2. `npm install --save-dev gh-pages`
3. Add scripts: `"predeploy": "npm run build"`, `"deploy": "gh-pages -d dist"`
4. Set `base: '/fresh-corner-ethiopia/'` in `vite.config.js`
5. Run `npm run deploy`
