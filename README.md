# Product Listing — ANRA Technologies Pre-Interview Assignment

A product listing page built with Vue 3, TypeScript, Pinia, and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Features

- Browse 16 products across 4 categories (Electronics, Clothing, Kitchen, Books)
- Filter by category using the pill buttons
- Search products by name in real time
- Add and remove items from a cart — state managed with Pinia
- Cart sidebar shows item count and running total

## Stack

- **Vue 3** — Composition API with `<script setup>`
- **TypeScript** — strict mode
- **Pinia** — cart store with actions and computed getters
- **Tailwind CSS v4** — utility-first styling via the Vite plugin
- **Radix Vue / shadcn-style components** — Button, Input, Badge, Card built from primitives
- **Vite 8**

## Project structure

```
src/
  data/          products.json (local mock data)
  types/         Product and CartItem interfaces
  stores/        cart.ts (Pinia store)
  lib/           cn() utility (clsx + tailwind-merge)
  components/
    ui/           Button, Input, Badge, Card
    SearchBar     search input with icon
    CategoryFilter pill buttons for filtering
    ProductCard   single product — name, price, category, add/remove
    ProductList   responsive grid, empty state
    CartSummary   sticky sidebar — items, quantities, total
  App.vue        filtering logic, layout
```
