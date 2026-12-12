import { useState } from "react";

import { CartProvider } from "./cart/CartContext";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { LanguageProvider, useI18n } from "./lib/i18n";
import { navigate, useRoute } from "./lib/router";
import { CartPage } from "./pages/CartPage";
import { ProductPage } from "./pages/ProductPage";
import { StorePage } from "./pages/StorePage";

function DemoBar() {
  const { t } = useI18n();

  return (
    <p className="bg-store-text px-4 py-1.5 text-center text-[11px] font-medium text-white sm:px-6">
      {t.demoBanner}
    </p>
  );
}

function Shell() {
  const route = useRoute();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  function changeQuery(value: string) {
    setQuery(value);
    // Search belongs to the grid; typing on another page returns there.
    if (route.name !== "store") navigate("/");
  }

  function clearFilters() {
    setQuery("");
    setCategory("all");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DemoBar />
      <Header query={query} onQueryChange={changeQuery} />

      <main className="flex-1">
        {route.name === "store" ? (
          <StorePage
            query={query}
            category={category}
            onCategoryChange={setCategory}
            onClearFilters={clearFilters}
          />
        ) : null}

        {route.name === "product" ? <ProductPage id={route.id} /> : null}

        {route.name === "cart" ? <CartPage /> : null}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Shell />
      </CartProvider>
    </LanguageProvider>
  );
}
