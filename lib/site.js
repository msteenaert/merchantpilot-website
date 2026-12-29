export const locales = ["en", "nl"];
export const defaultLocale = "en";

// Both language versions show euro prices (Stripe lets international customers switch to dollars themselves).
export const currencyFor = () => "EUR";

// All prices exclude VAT. Set your own dollar prices here.
export const PRICES = {
  gmcSetup: { eur: 750, usd: 1379 },
  monitorAddon: { eur: 149, usd: 169 },
  gmcSetupFeed: { eur: 850, usd: 1489 },
  gmcSetupShopify: { eur: 1100, usd: 1649 },
  suspension: { eur: 750, usd: 1379 },
  complex: { eur: 1000, usd: 1599 },
  quickFix: { eur: 99, usd: 169 },
  audit: { eur: 99, usd: 169 },
  feedRepair: { eur: 249, usd: 389 },
  monitoring: { eur: 49, usd: 89 },
  management: { eur: 149, usd: 219 },
  advanced: { eur: 299, usd: 439 },
  feedOptimization: { eur: 595, usd: 879 },
  advancedFeedRepair: { eur: 995, usd: 1649 },
  gmcSetupPromo: { eur: 1000, usd: 1000 },
};

export function money(locale, key) {
  const p = PRICES[key];
  if (!p) return "";
  return "€" + new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-US").format(p.eur);
}

// Partner commission (10%) in the page currency.
export function commission(locale, key, rate = 0.1) {
  const p = PRICES[key];
  if (!p) return "";
  return "€" + new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-US", { maximumFractionDigits: 0 }).format(Math.round(p.eur * rate));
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
  quickFix: { eur: "https://buy.stripe.com/dRmbIT5hbdZJ4TN2LSfQI0x", usd: "https://buy.stripe.com/14AdR1fVP7Blcmf2LSfQI03" },
  gmcSetup: { eur: "https://buy.stripe.com/5kQ14f5hb7Bl71V9agfQI0t", usd: "https://buy.stripe.com/eVqfZ93934p90DxaekfQI05" },
  gmcSetupFeed: { eur: "https://buy.stripe.com/00wcMX8tn08T5XRbiofQI0v", usd: "https://buy.stripe.com/00w8wHbFzf3N2LF2LSfQI07" },
  gmcSetupShopify: { eur: "https://buy.stripe.com/6oU00beRL6xhgCv1HOfQI0w", usd: "https://buy.stripe.com/4gMeV524Z5tdfyr9agfQI09" },
  suspension: { eur: "https://buy.stripe.com/5kQ00b24Zg7Rbib86cfQI0u", usd: "https://buy.stripe.com/dRm3cn393dZJ85Z3PWfQI0b" },
  audit: { eur: "https://buy.stripe.com/fZu8wHaBv7Bl5XRfyEfQI0y", usd: "https://buy.stripe.com/4gM00b5hbdZJ71VfyEfQI00" },
};
export function payLink(locale, key, fallbackText) {
  const url = STRIPE[key]?.eur;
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
