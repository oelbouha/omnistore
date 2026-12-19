# OmniStore — Modern E-Commerce

A 4-week React project built during the SkillMe Frontend Engineer internship.
OmniStore grows week by week from a static product grid into a full store
with a cart, live API data, routing, global state and checkout.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Week 1 — Product Grid with Components & Props

- Vite + React project setup
- `Header` component with the store name and a cart icon with count badge
- `src/data/products.js` — local catalog of 10 products
- `ProductCard` receives one product through props (image, title, category,
  price, sale badge)
- `ProductGrid` renders the cards with `.map()` and `product.id` as key
- Responsive CSS Grid layout (4 columns on desktop, 2 on mobile)
- `Footer` component
