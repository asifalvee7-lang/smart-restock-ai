# Smart Restock AI

Storefront for the Smart Restock AI project: a demo shop that runs on live product
data.

## What works

- Product grid with search, category filter and pagination
- Product page with an image gallery, stock, rating and a quantity stepper
- Cart with quantity limits, totals and a demo checkout
- Bangla-first text with an English toggle
- Banner slider and a flash sale strip with a countdown

## Run it

```bash
npm install
npm run dev        # http://127.0.0.1:5190
npm run build      # type check, then production build
npm run preview
```

Set `STORE_PORT` to use another port.

## Data

Product data and images come from [DummyJSON](https://dummyjson.com):
`GET /products?limit=0` and `GET /products/:id`. No product is hardcoded. The HTTP
calls, the field mapping and the error types live in `src/services/catalog/`, so
another provider can replace DummyJSON without changes to the UI.

Orders are not sent to a server. Checkout writes a demo sale to `localStorage`
(key `shopiq.sales.v1`) and stock does not change.

## Layout

```
index.html             entry HTML
src/main.tsx           mount point
src/App.tsx            providers, demo bar, route switch
src/pages/             StorePage, ProductPage, CartPage
src/components/        header, banner slider, flash sale strip, grid, cards, states
src/hooks/             useProducts, useProduct, useDebouncedValue
src/services/catalog/  HTTP, mapping and types (the data provider seam)
src/cart/              cart reducer and context
src/lib/               router, i18n, sales record, formatters
```

## Stack

Vite 5, React 18, TypeScript 5, Tailwind CSS 3. Routes are hash routes (`#/`,
`#/product/:id`, `#/cart`), so a static host can serve the build as it is.

## Origin

The code started inside the `store/` folder of
[cha-bagan-ops-ai](https://github.com/asifalvee7-lang/cha-bagan-ops-ai) and now
lives here at the repository root.
