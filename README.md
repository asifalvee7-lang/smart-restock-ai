# Smart Restock AI

Storefront and restock decisions for small grocery shops and online sellers.

## Status

This repository is new. The app code will come from the DemandIQ Smart Restock
project: Vite + React + TypeScript, with Supabase for data.

## Storefront demo

A working shop front already exists, on live product data:

- product grid with search, category filter and pagination
- product page with an image gallery, stock and a quantity stepper
- cart and a demo checkout

It lives in the `store/` folder of
[cha-bagan-ops-ai](https://github.com/asifalvee7-lang/cha-bagan-ops-ai).

## Data

Product data and images come from [DummyJSON](https://dummyjson.com). No product is
hardcoded. All requests and field mapping sit in one service module, so the data
provider can be replaced without touching the UI.

## Stack

Vite, React 18, TypeScript, Tailwind CSS v3.
