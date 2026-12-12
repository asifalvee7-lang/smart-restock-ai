import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { categoryLabel } from "./format";

export type Lang = "bn" | "en";

const CATEGORY_BN: Record<string, string> = {
  beauty: "রূপচর্চা",
  fragrances: "সুগন্ধি",
  furniture: "আসবাব",
  groceries: "মুদি পণ্য",
  "home-decoration": "ঘর সাজানো",
  "kitchen-accessories": "রান্নাঘরের সামগ্রী",
  laptops: "ল্যাপটপ",
  "mens-shirts": "পুরুষদের শার্ট",
  "mens-shoes": "পুরুষদের জুতা",
  "mens-watches": "পুরুষদের ঘড়ি",
  "mobile-accessories": "মোবাইল সামগ্রী",
  motorcycle: "মোটরসাইকেল",
  "skin-care": "ত্বকের যত্ন",
  smartphones: "স্মার্টফোন",
  "sports-accessories": "ক্রীড়া সামগ্রী",
  sunglasses: "রোদচশমা",
  tablets: "ট্যাবলেট",
  tops: "টপস",
  vehicle: "যানবাহন",
  "womens-bags": "নারীদের ব্যাগ",
  "womens-dresses": "নারীদের পোশাক",
  "womens-jewellery": "নারীদের গহনা",
  "womens-shoes": "নারীদের জুতা",
  "womens-watches": "নারীদের ঘড়ি",
};

/** Category name in the active language; API products only carry English slugs. */
export function categoryName(slug: string, lang: Lang): string {
  if (lang === "bn") return CATEGORY_BN[slug] ?? categoryLabel(slug);
  return categoryLabel(slug);
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Converts Latin digits to Bangla digits, as in the PRD wireframe clock. */
export function localDigits(value: string, lang: Lang): string {
  if (lang !== "bn") return value;
  return value.replace(/[0-9]/g, (digit) => BN_DIGITS[Number(digit)]);
}

export type Strings = {
  language: string;
  demoBanner: string;
  tagline: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  cartLabel: string;
  cartItemsAria: (count: number) => string;
  kicker: string;
  heroTitle: string;
  heroText: string;
  statProducts: string;
  statCategories: string;
  statSource: string;
  allProducts: string;
  categoriesAria: string;
  flashSale: string;
  flashEndsIn: string;
  topRated: string;
  openProduct: string;
  bannerAria: string;
  previousBanner: string;
  nextBanner: string;
  showBanner: (index: number) => string;
  results: (count: number) => string;
  resultsFor: (count: number, term: string) => string;
  showing: (from: number, to: number, total: number) => string;
  loadingProducts: string;
  loadingFailed: string;
  errorTitle: string;
  retry: string;
  emptyTitle: string;
  emptyFilterText: string;
  emptyCatalogText: string;
  clearFilters: string;
  reload: string;
  unbranded: string;
  outOfStock: string;
  rated: (value: string) => string;
  addToCart: string;
  unavailable: string;
  viewCart: string;
  aboutProduct: string;
  brand: string;
  category: string;
  availability: string;
  shipping: string;
  returns: string;
  notListed: string;
  inStockLabel: string;
  noReviews: string;
  backToStore: string;
  productNotFound: string;
  productNotFoundText: string;
  productErrorTitle: string;
  addedToCart: (qty: number, title: string) => string;
  showImage: (index: number, total: number) => string;
  decreaseQty: string;
  increaseQty: string;
  quantity: string;
  previousPage: string;
  nextPage: string;
  pageOf: (page: number, total: number) => string;
  yourCart: string;
  cartSummary: (count: number) => string;
  subtotal: string;
  delivery: string;
  free: string;
  total: string;
  deliveryDetails: string;
  fullName: string;
  phone: string;
  address: string;
  placeOrder: string;
  checkoutNote: string;
  remove: string;
  emptyCartTitle: string;
  emptyCartText: string;
  browseProducts: string;
  orderPlaced: string;
  orderPlacedText: string;
  savedSaleNote: string;
  continueShopping: string;
  invalidName: string;
  invalidPhone: string;
  invalidAddress: string;
  footerNote: string;
  footerSource: string;
};

const EN: Strings = {
  language: "Language",
  demoBanner: "This is a demo store. Not real shopping.",
  tagline: "Storefront demo",
  searchLabel: "Search products",
  searchPlaceholder: "Search products, brands, categories",
  clearSearch: "Clear search",
  cartLabel: "Cart",
  cartItemsAria: (count) => `${count} items in cart`,
  kicker: "Demo storefront",
  heroTitle: "Every shelf, one grid",
  heroText: "Live catalog from DummyJSON: search it, narrow it by category, and open a product for its full gallery and details.",
  statProducts: "Products",
  statCategories: "Categories",
  statSource: "Source",
  allProducts: "All products",
  categoriesAria: "Product categories",
  flashSale: "Flash Sale",
  flashEndsIn: "Ends in",
  topRated: "Top rated",
  openProduct: "Open product",
  bannerAria: "Store banners",
  previousBanner: "Previous banner",
  nextBanner: "Next banner",
  showBanner: (index) => `Show banner ${index}`,
  results: (count) => `${count} result${count === 1 ? "" : "s"}`,
  resultsFor: (count, term) => `${count} result${count === 1 ? "" : "s"} for “${term}”`,
  showing: (from, to, total) => `Showing ${from}–${to} of ${total}`,
  loadingProducts: "Loading products…",
  loadingFailed: "Products could not be loaded.",
  errorTitle: "The catalog did not load",
  retry: "Try again",
  emptyTitle: "No products match this view",
  emptyFilterText: "Try a shorter search term, or clear the filters to see the whole catalog.",
  emptyCatalogText: "The catalog is empty right now. Reload to check again.",
  clearFilters: "Clear filters",
  reload: "Reload",
  unbranded: "Unbranded",
  outOfStock: "Out of stock",
  rated: (value) => `Rated ${value} out of 5`,
  addToCart: "Add to cart",
  unavailable: "Unavailable",
  viewCart: "View cart",
  aboutProduct: "About this product",
  brand: "Brand",
  category: "Category",
  availability: "Availability",
  shipping: "Shipping",
  returns: "Returns",
  notListed: "Not listed",
  inStockLabel: "In stock",
  noReviews: "No reviews shown in this demo",
  backToStore: "Back to the store",
  productNotFound: "Product not found",
  productNotFoundText: "This product id is not in the catalog. It may have been removed.",
  productErrorTitle: "This product did not load",
  addedToCart: (qty, title) => `${qty} × ${title} added to your cart.`,
  showImage: (index, total) => `Show image ${index} of ${total}`,
  decreaseQty: "Decrease quantity",
  increaseQty: "Increase quantity",
  quantity: "Quantity",
  previousPage: "Previous page",
  nextPage: "Next page",
  pageOf: (page, total) => `Page ${page} of ${total}`,
  yourCart: "Your cart",
  cartSummary: (count) => `${count} item${count === 1 ? "" : "s"} · prices from the catalog, not charged.`,
  subtotal: "Subtotal",
  delivery: "Delivery",
  free: "Free",
  total: "Total",
  deliveryDetails: "Delivery details",
  fullName: "Full name",
  phone: "Phone",
  address: "Address",
  placeOrder: "Place order",
  checkoutNote: "Demo checkout. Your details stay in this page and are not saved.",
  remove: "Remove",
  emptyCartTitle: "Your cart is empty",
  emptyCartText: "Add products from the store grid or a product page, then come back here.",
  browseProducts: "Browse products",
  orderPlaced: "Order placed",
  orderPlacedText: "This is a demo store. Nothing was charged, sent or kept.",
  savedSaleNote: "The order is saved in this browser as a demo sale. Stock is not changed.",
  continueShopping: "Continue shopping",
  invalidName: "Enter your name.",
  invalidPhone: "Enter a phone number with at least 6 digits.",
  invalidAddress: "Enter a delivery address.",
  footerNote: "Demo storefront. Not real shopping: nothing is charged or shipped.",
  footerSource: "Product data and images come from",
};

const BN: Strings = {
  language: "ভাষা",
  demoBanner: "এটি ডেমো স্টোর। আসল কেনাকাটা নয়।",
  tagline: "স্টোর ডেমো",
  searchLabel: "পণ্য খুঁজুন",
  searchPlaceholder: "পণ্য, ব্র্যান্ড বা বিভাগ খুঁজুন",
  clearSearch: "সার্চ মুছুন",
  cartLabel: "কার্ট",
  cartItemsAria: (count) => `কার্টে ${count}টি পণ্য`,
  kicker: "ডেমো স্টোরফ্রন্ট",
  heroTitle: "সব তাক, এক গ্রিডে",
  heroText: "DummyJSON থেকে সরাসরি ক্যাটালগ। খুঁজুন, বিভাগ দিয়ে ছাঁটুন, আর পণ্য খুলে সব ছবি ও বিস্তারিত দেখুন।",
  statProducts: "পণ্য",
  statCategories: "বিভাগ",
  statSource: "উৎস",
  allProducts: "সব পণ্য",
  categoriesAria: "পণ্যের বিভাগ",
  flashSale: "ফ্ল্যাশ সেল",
  flashEndsIn: "শেষ হবে",
  topRated: "সর্বোচ্চ রেটিং",
  openProduct: "পণ্য দেখুন",
  bannerAria: "স্টোরের ব্যানার",
  previousBanner: "আগের ব্যানার",
  nextBanner: "পরের ব্যানার",
  showBanner: (index) => `ব্যানার ${index} দেখান`,
  results: (count) => `${count}টি ফলাফল`,
  resultsFor: (count, term) => `“${term}” এর জন্য ${count}টি ফলাফল`,
  showing: (from, to, total) => `${from}–${to} দেখানো হচ্ছে, মোট ${total}টি`,
  loadingProducts: "পণ্য লোড হচ্ছে…",
  loadingFailed: "পণ্য লোড করা যায়নি।",
  errorTitle: "ক্যাটালগ লোড হয়নি",
  retry: "আবার চেষ্টা করুন",
  emptyTitle: "এই দৃশ্যে কোনো পণ্য নেই",
  emptyFilterText: "ছোট সার্চ শব্দ দিয়ে দেখুন, অথবা ফিল্টার মুছে সব পণ্য দেখুন।",
  emptyCatalogText: "ক্যাটালগ এখন খালি। আবার লোড করে দেখুন।",
  clearFilters: "ফিল্টার মুছুন",
  reload: "আবার লোড করুন",
  unbranded: "ব্র্যান্ড নেই",
  outOfStock: "স্টক শেষ",
  rated: (value) => `৫-এর মধ্যে ${value} রেটিং`,
  addToCart: "কার্টে যোগ করুন",
  unavailable: "এখন নেই",
  viewCart: "কার্ট দেখুন",
  aboutProduct: "এই পণ্য সম্পর্কে",
  brand: "ব্র্যান্ড",
  category: "বিভাগ",
  availability: "স্টক",
  shipping: "ডেলিভারি",
  returns: "ফেরত",
  notListed: "লেখা নেই",
  inStockLabel: "স্টকে আছে",
  noReviews: "এই ডেমোতে রিভিউ দেখানো হয় না",
  backToStore: "স্টোরে ফিরুন",
  productNotFound: "পণ্য পাওয়া যায়নি",
  productNotFoundText: "এই আইডির পণ্য ক্যাটালগে নেই। হয়তো সরিয়ে ফেলা হয়েছে।",
  productErrorTitle: "পণ্যটি লোড হয়নি",
  addedToCart: (qty, title) => `${qty} × ${title} কার্টে যোগ হয়েছে।`,
  showImage: (index, total) => `ছবি ${index} / ${total} দেখুন`,
  decreaseQty: "সংখ্যা কমান",
  increaseQty: "সংখ্যা বাড়ান",
  quantity: "সংখ্যা",
  previousPage: "আগের পৃষ্ঠা",
  nextPage: "পরের পৃষ্ঠা",
  pageOf: (page, total) => `পৃষ্ঠা ${page} / ${total}`,
  yourCart: "আপনার কার্ট",
  cartSummary: (count) => `${count}টি পণ্য · দাম ক্যাটালগ থেকে, কোনো টাকা কাটা হয় না।`,
  subtotal: "উপমোট",
  delivery: "ডেলিভারি",
  free: "ফ্রি",
  total: "মোট",
  deliveryDetails: "ডেলিভারির তথ্য",
  fullName: "পুরো নাম",
  phone: "ফোন",
  address: "ঠিকানা",
  placeOrder: "অর্ডার করুন",
  checkoutNote: "ডেমো চেকআউট। আপনার তথ্য এই পেজেই থাকে, সেভ হয় না।",
  remove: "সরান",
  emptyCartTitle: "কার্ট খালি",
  emptyCartText: "গ্রিড বা পণ্যের পাতা থেকে পণ্য যোগ করুন, তারপর এখানে ফিরুন।",
  browseProducts: "পণ্য দেখুন",
  orderPlaced: "অর্ডার হয়েছে",
  orderPlacedText: "এটি ডেমো স্টোর। কোনো টাকা কাটা হয়নি, কিছু পাঠানো হয়নি, তথ্যও রাখা হয়নি।",
  savedSaleNote: "অর্ডারটি এই ব্রাউজারে ডেমো বিক্রি হিসেবে সেভ হয়েছে। স্টক বদলায়নি।",
  continueShopping: "কেনাকাটা চালিয়ে যান",
  invalidName: "নাম লিখুন।",
  invalidPhone: "কমপক্ষে ৬ সংখ্যার ফোন নম্বর দিন।",
  invalidAddress: "ডেলিভারির ঠিকানা লিখুন।",
  footerNote: "ডেমো স্টোরফ্রন্ট। আসল কেনাকাটা নয়: কোনো টাকা কাটা বা কিছু পাঠানো হয় না।",
  footerSource: "পণ্যের তথ্য ও ছবি এসেছে",
};

const STRINGS: Record<Lang, Strings> = { bn: BN, en: EN };
const STORAGE_KEY = "shopiq.lang.v1";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Strings;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readLang(): Lang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "bn";
  } catch {
    return "bn";
  }
}

/** Bangla is the default language, as the PRD requires; English is one click away. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Language choice just will not persist.
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: STRINGS[lang] }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useI18n must be used inside LanguageProvider");
  return context;
}
