export const locales = ["en", "nl"];
export const defaultLocale = "en";

// English pages show US dollars, Dutch pages show euros.
export const currencyFor = (locale) => (locale === "nl" ? "EUR" : "USD");

// All prices exclude VAT. Set your own dollar prices here.
export const PRICES = {
  gmcSetup: { eur: 1250, usd: 1379 },
  monitorAddon: { eur: 149, usd: 169 },
  gmcSetupFeed: { eur: 1350, usd: 1489 },
  gmcSetupShopify: { eur: 1500, usd: 1649 },
  suspension: { eur: 1250, usd: 1379 },
  complex: { eur: 1450, usd: 1599 },
  quickFix: { eur: 149, usd: 169 },
  audit: { eur: 149, usd: 169 },
  feedRepair: { eur: 349, usd: 389 },
  monitoring: { eur: 79, usd: 89 },
  management: { eur: 199, usd: 219 },
  advanced: { eur: 399, usd: 439 },
  feedOptimization: { eur: 795, usd: 879 },
  advancedFeedRepair: { eur: 1495, usd: 1649 },
  gmcSetupPromo: { eur: 1000, usd: 1000 },
};

export function money(locale, key) {
  const p = PRICES[key];
  if (!p) return "";
  if (locale === "nl") return "€" + new Intl.NumberFormat("nl-NL").format(p.eur);
  return "$" + new Intl.NumberFormat("en-US").format(p.usd);
}

// Partner commission (10%) in the page currency.
export function commission(locale, key, rate = 0.1) {
  const p = PRICES[key];
  if (!p) return "";
  if (locale === "nl") return "€" + new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 0 }).format(Math.round(p.eur * rate));
  return "$" + new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(p.usd * rate));
}

// WhatsApp link. Falls back to the contact page until a number is set.
export const WA_DEFAULT = "31628201653";
const waNumber = () => (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || WA_DEFAULT).replace(/\D/g, "");
export function waLink(locale, text) {
  const n = waNumber();
  if (!n) return `/${locale}/contact`;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}
export const waIsLive = () => !!waNumber();

// Trust row. Only use numbers that are true.
export const TRUST = {
  initials: ["J", "W", "A"],
  // photos[i] belongs to review i (same order as the reviews list). headerPhotos are the three faces in the trust row.
  photos: ["/people/jeremy.jpg", "/people/william.jpg", "/people/hallow.jpg", "/people/anouar.jpg"],
  headerPhotos: ["/people/jeremy.jpg", "/people/william.jpg", "/people/anouar.jpg"],
  rating: 4.7,
};

// Stripe payment links per package. Fill these in once the links exist. Until then the buttons open WhatsApp.
export const STRIPE = {
  quickFix: { eur: "https://buy.stripe.com/9B614f4d7g7R5XR5Y4fQI02", usd: "https://buy.stripe.com/14AdR1fVP7Blcmf2LSfQI03" },
  gmcSetup: { eur: "https://buy.stripe.com/6oUfZ9aBvg7R0DxfyEfQI04", usd: "https://buy.stripe.com/eVqfZ93934p90DxaekfQI05" },
  gmcSetupFeed: { eur: "https://buy.stripe.com/fZu7sDaBv8Fpae7728fQI06", usd: "https://buy.stripe.com/00w8wHbFzf3N2LF2LSfQI07" },
  gmcSetupShopify: { eur: "https://buy.stripe.com/00weV55hb3l585Z86cfQI08", usd: "https://buy.stripe.com/4gMeV524Z5tdfyr9agfQI09" },
  suspension: { eur: "https://buy.stripe.com/3cI14f24Z6xh9a3dqwfQI0a", usd: "https://buy.stripe.com/dRm3cn393dZJ85Z3PWfQI0b" },
  audit: { eur: "https://buy.stripe.com/aFa3cn24ZbRB4TNgCIfQI01", usd: "https://buy.stripe.com/4gM00b5hbdZJ71VfyEfQI00" },
};
export function payLink(locale, key, fallbackText) {
  const url = STRIPE[key]?.[locale === "nl" ? "eur" : "usd"];
  return url || waLink(locale, fallbackText);
}

// Owner photos for the footer "Feel free to reach out" circles and the About page.
// Put the photos in public/people and fill in the paths, for example "/people/milan.png".
export const OWNERS = { milan: "", me: "", nomi: "" };

// Weekly promo on GMC Setup (Dutch site only). Shown only while a Stripe link is filled in AND before `until`.
// Payment link: price EUR 1,000 with "price includes tax" = Yes, so the customer pays exactly EUR 1,000. Paste it into `link`.
export const PROMO = {
  id: "gmc-setup",
  until: "2026-12-06T23:59:59+01:00",
  untilLabel: "zondag 6 december",
  priceKey: "gmcSetupPromo",
  link: "https://buy.stripe.com/bJeeV5aBv6xh0DxfyEfQI0s",
};
export const promoActive = (locale, id) => locale === "nl" && id === PROMO.id && !!PROMO.link && Date.now() < new Date(PROMO.until).getTime();
