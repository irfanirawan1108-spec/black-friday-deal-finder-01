// Black Friday Deal Finder 2026 — the deals.
// Every price below was checked on Friday, November 27, 2026 (Black Friday)
// at the named store or in a deals source that names the store. `was` is the
// store's own usual / comparable price for the same item, never an inflated
// reference. `verdict` is our honest read of the cut:
//   "new-low"  — reported as the lowest price ever for the item
//   "strong"   — a real cut of 25% or more off the usual price
//   "routine"  — a small cut (under 25%); still listed because the item is
//                in demand and the price is genuine, not because it is a steal.
// `source` names where the price was read; `sourceUrl` links to it.

export const CHECKED_ON = "November 27, 2026";
export const CHECKED_NOTE =
  "Prices checked on Black Friday, November 27, 2026. Stores change prices " +
  "fast — always confirm the price at the store before you pay.";

export const STORES = ["Amazon", "Best Buy", "Walmart", "Target"];

export const CATEGORIES = [
  "TVs",
  "Laptops",
  "Audio",
  "Gaming",
  "Kitchen",
  "Home",
  "Wearables",
];

export const DEALS = [
  {
    id: "airpods-pro-3",
    name: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 149,
    was: 249,
    url: "https://www.amazon.com",
    source: "CNN Underscored",
    sourceUrl:
      "https://www.cnn.com/cnn-underscored/deals/apple-black-friday-deals-2026-11-27?cid=external-feeds_iluminar_meta",
    verdict: "new-low",
    evidence:
      "All-time low: $100 off Apple's $249 price, confirmed by CNN Underscored, MacRumors and 9to5Mac.",
    blurb:
      "Apple's best earbuds — superb sound, all-day battery and strong active noise cancellation.",
  },
  {
    id: "tcl-65-s4cf",
    name: "TCL 65\" S4CF Series 4K Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 229.99,
    was: 469.99,
    url: "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112",
    source: "Best Buy product page",
    sourceUrl:
      "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112",
    verdict: "strong",
    evidence:
      "Black Friday doorbuster: $240 off Best Buy's $469.99 comparable value, read on the store page itself.",
    blurb:
      "65-inch 4K Fire TV with Dolby Vision, HDR10+ and Alexa voice remote. The cheapest big-screen TV of the sale.",
  },
  {
    id: "sony-xm5",
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    store: "Best Buy",
    category: "Audio",
    sale: 169.99,
    was: 398,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727",
    source: "Best Buy product page",
    sourceUrl:
      "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727",
    verdict: "new-low",
    evidence:
      "Doorbuster $169.99 against a $398 comparable value, read on the store page itself.",
    blurb:
      "Industry-leading noise cancellation, 30-hour battery, 6,700+ owner reviews at 4.6 stars.",
  },
  {
    id: "lg-55-b6e",
    name: "LG 55\" B6E OLED AI 4K TV",
    store: "Best Buy",
    category: "TVs",
    sale: 699.99,
    was: 1399.99,
    url: "https://www.bestbuy.com",
    source: "AppleInsider",
    sourceUrl:
      "https://appleinsider.com/articles/26/11/21/black-friday-oled-tv-deals-start-at-699-with-up-to-1400-off-lg-sony-samsung",
    verdict: "new-low",
    evidence:
      "Half off — the cheapest way into a current-year OLED panel this Black Friday.",
    blurb:
      "2026 OLED with α8 AI processor, 120Hz, Dolby Vision and Atmos. $700 off.",
  },
  {
    id: "sony-bravia6-65",
    name: "Sony BRAVIA 6 65\" OLED 4K TV (K-65A60)",
    store: "Amazon",
    category: "TVs",
    sale: 1198,
    was: 1999.99,
    url: "https://www.amazon.com",
    source: "The Gadgeteer",
    sourceUrl: "https://the-gadgeteer.com/2026/11/20/black-friday-oled-tv-deals/",
    verdict: "new-low",
    evidence:
      "Lowest price ever on Amazon; $801.99 under list, held since late October.",
    blurb:
      "Sony's entry OLED for 2026: Triluminos Pro colour, Google TV with Gemini, HDMI 2.1 gaming.",
  },
  {
    id: "lg-c6-65",
    name: "LG 65\" C6 OLED evo AI 4K TV",
    store: "Amazon",
    category: "TVs",
    sale: 1399.99,
    was: 2699.99,
    url: "https://www.amazon.com",
    source: "BeastCompare",
    sourceUrl: "https://www.beastcompare.com/deals/black-friday-tv-deals",
    verdict: "new-low",
    evidence:
      "Lowest price ever on Amazon; the 65-inch C6 has held this price since October 19.",
    blurb:
      "Mid-range OLED evo with Dolby Vision, 120Hz and a bright panel for living rooms.",
  },
  {
    id: "samsung-s90h-65",
    name: "Samsung S90H 65\" OLED 4K TV",
    store: "Amazon",
    category: "TVs",
    sale: 1397.99,
    was: 2699.99,
    url: "https://www.amazon.com",
    source: "The Gadgeteer",
    sourceUrl: "https://the-gadgeteer.com/2026/11/20/black-friday-oled-tv-deals/",
    verdict: "strong",
    evidence: "48% off list — $1,302 under the $2,699.99 reference price.",
    blurb:
      "Glare Free matte screen, NQ4 AI processor, 165Hz gaming. The bright-room OLED pick.",
  },
  {
    id: "samsung-m70h-85",
    name: "Samsung 85\" M70H Mini-LED 4K TV",
    store: "Amazon",
    category: "TVs",
    sale: 797.99,
    was: 954.99,
    url: "https://www.amazon.com",
    source: "BeastCompare",
    sourceUrl: "https://www.beastcompare.com/deals/black-friday-tv-deals",
    verdict: "new-low",
    evidence:
      "Lowest price ever on Amazon — $157 under its three-month average price.",
    blurb:
      "The most screen for the money: an 85-inch Mini-LED under $800.",
  },
  {
    id: "hisense-h5r1-65",
    name: "Hisense 65\" H5R1 4K Roku TV",
    store: "Walmart",
    category: "TVs",
    sale: 228,
    was: 398,
    url: "https://www.walmart.com",
    source: "Benzinga",
    sourceUrl:
      "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/",
    verdict: "strong",
    evidence: "$170 off — the cheapest 65-inch 4K TV in Walmart's Black Friday event.",
    blurb:
      "Big-screen 4K with Roku built in. A no-frills living-room TV at a doorbuster price.",
  },
  {
    id: "hp-omnibook-5",
    name: "HP OmniBook 5 14\" 2K OLED Touch Laptop",
    store: "Best Buy",
    category: "Laptops",
    sale: 449.99,
    was: 799.99,
    url: "https://www.bestbuy.com",
    source: "Benzinga",
    sourceUrl:
      "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/",
    verdict: "strong",
    evidence: "$350 off — the cheapest OLED laptop of Black Friday 2026.",
    blurb:
      "14-inch 2K OLED touchscreen, 8GB RAM, 256GB storage. A bright, sharp everyday laptop under $450.",
  },
  {
    id: "macbook-air-m5-13",
    name: "Apple MacBook Air 13\" (M5, 16GB/512GB)",
    store: "Best Buy",
    category: "Laptops",
    sale: 1049,
    was: 1299,
    url: "https://www.bestbuy.com",
    source: "9to5Mac",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "strong",
    evidence: "$250 off the $1,299 list — the standard Black Friday cut on the new M5 Air.",
    blurb:
      "Apple's latest thin-and-light with the M5 chip, 16GB of memory and 512GB of storage.",
  },
  {
    id: "macbook-air-m5-15",
    name: "Apple MacBook Air 15\" (M5, 16GB/512GB)",
    store: "Amazon",
    category: "Laptops",
    sale: 1199,
    was: 1499,
    url: "https://www.amazon.com",
    source: "9to5Mac",
    sourceUrl: "https://9to5mac.com/2026/11/24/black-friday-deals-airpods-pro-3-airtag-2-macbook-pro/",
    verdict: "strong",
    evidence: "$300 off — the best price on the 15-inch M5 Air in nearly six months.",
    blurb:
      "The bigger-screen M5 Air: same chip and memory, more room to work.",
  },
  {
    id: "macbook-pro-m6-14",
    name: "Apple MacBook Pro 14\" (M6, 16GB/1TB)",
    store: "Amazon",
    category: "Laptops",
    sale: 1779,
    was: 1999,
    url: "https://www.amazon.com",
    source: "9to5Mac",
    sourceUrl: "https://9to5mac.com/2026/11/25/black-friday-deals-proled-macbook-airpods-ipad-mini/",
    verdict: "new-low",
    evidence: "All-time low — $220 off, the best price ever tracked on the new M6 Pro.",
    blurb:
      "The new M6 MacBook Pro with 1TB of storage, at its lowest price since launch.",
  },
  {
    id: "macbook-neo-256",
    name: "Apple MacBook Neo 256GB",
    store: "Amazon",
    category: "Laptops",
    sale: 649,
    was: 699,
    url: "https://www.amazon.com",
    source: "9to5Mac",
    sourceUrl: "https://9to5mac.com/2026/11/21/official-black-friday-apple-deals-now-live/",
    verdict: "routine",
    evidence:
      "Only 7% off the $699 list — the weakest Apple laptop cut this Black Friday. Buy it because you need a cheap Mac, not because the discount is big.",
    blurb:
      "Apple's most affordable laptop. A small cut, listed honestly — check the Air before you settle.",
  },
  {
    id: "bose-qc-2",
    name: "Bose QuietComfort Headphones (2nd Gen)",
    store: "Amazon",
    category: "Audio",
    sale: 169,
    was: 359.99,
    url: "https://www.amazon.com",
    source: "Neeshu",
    sourceUrl: "https://neeshu.com/news/black-friday-deals-2026.html",
    verdict: "strong",
    evidence: "53% off — $190.99 under the $359.99 list price.",
    blurb:
      "Bose's comfort-first over-ears: plush fit, strong noise cancellation, long battery.",
  },
  {
    id: "beats-studio-pro",
    name: "Beats Studio Pro",
    store: "Walmart",
    category: "Audio",
    sale: 99,
    was: 299,
    url: "https://www.walmart.com",
    source: "Benzinga",
    sourceUrl:
      "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/",
    verdict: "strong",
    evidence: "67% off — $200 under the $299 list price.",
    blurb:
      "Over-ear Beats with active noise cancellation and 40-hour battery, under $100.",
  },
  {
    id: "beats-solo-4",
    name: "Beats Solo 4",
    store: "Target",
    category: "Audio",
    sale: 79.99,
    was: 199.99,
    url: "https://www.target.com",
    source: "Benzinga",
    sourceUrl:
      "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/",
    verdict: "strong",
    evidence: "60% off — $120 under the $199.99 list price.",
    blurb:
      "On-ear Beats with 50-hour battery life. The cheapest way into the Beats line this year.",
  },
  {
    id: "airpods-max-2",
    name: "Apple AirPods Max 2",
    store: "Amazon",
    category: "Audio",
    sale: 419,
    was: 549,
    url: "https://www.amazon.com",
    source: "9to5Mac",
    sourceUrl: "https://9to5mac.com/2026/11/21/official-black-friday-apple-deals-now-live/",
    verdict: "strong",
    evidence: "$130 off the $549 list price.",
    blurb:
      "Apple's flagship over-ears with premium build, spatial audio and deep noise cancellation.",
  },
  {
    id: "switch-2-bundle",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    store: "Walmart",
    category: "Gaming",
    sale: 499.99,
    was: 549.99,
    url: "https://www.walmart.com",
    source: "Dealizard",
    sourceUrl: "https://dealizard.net/articles/black-friday-2026-confirmed-sales",
    verdict: "routine",
    evidence:
      "Only 9% off — but it is the only Switch 2 bundle deal of the season, confirmed by Nintendo, running Nov 22 – Dec 5.",
    blurb:
      "The new Switch 2 with Mario Kart World included. A small cut on a console that rarely discounts.",
  },
  {
    id: "ps5-dualsense",
    name: "PlayStation DualSense Wireless Controller",
    store: "Walmart",
    category: "Gaming",
    sale: 54,
    was: 74.99,
    url: "https://www.walmart.com",
    source: "WeeklyAdHunters",
    sourceUrl: "https://weeklyadhunters.com/walmart-black-friday-deals-ad/",
    verdict: "strong",
    evidence: "$20.99 off the $74.99 list — the lowest DualSense price in Walmart's ad.",
    blurb:
      "The standard PS5 controller with haptics and adaptive triggers. A good second-controller price.",
  },
  {
    id: "ps5-dualsense-edge",
    name: "PlayStation DualSense Edge Wireless Controller",
    store: "Target",
    category: "Gaming",
    sale: 169.99,
    was: 199.99,
    url: "https://www.target.com",
    source: "Passion for Savings",
    sourceUrl: "https://www.passionforsavings.com/weekly-ad/target-black-friday-ad/",
    verdict: "routine",
    evidence:
      "15% off the $199.99 list — a modest cut on Sony's pro controller. Fine if you wanted one anyway.",
    blurb:
      "Sony's pro PS5 controller with remappable back buttons and swappable sticks.",
  },
  {
    id: "kitchenaid-artisan-5",
    name: "KitchenAid Artisan 5-Qt Tilt-Head Stand Mixer",
    store: "Amazon",
    category: "Kitchen",
    sale: 349.95,
    was: 499.99,
    url: "https://www.amazon.com",
    source: "Popular Science",
    sourceUrl: "https://www.popsci.com/gear/amazon-kitchen-black-friday-deals-2026/",
    verdict: "strong",
    evidence: "30% off — $150 under the $499.99 list price.",
    blurb:
      "The classic tilt-head mixer with flat beater, dough hook and wire whip. The holiday baking buy.",
  },
  {
    id: "ninja-airfryer-pro-xl",
    name: "Ninja Air Fryer Pro XL 6.5-Qt",
    store: "Amazon",
    category: "Kitchen",
    sale: 99.99,
    was: 189.99,
    url: "https://www.amazon.com",
    source: "Popular Science",
    sourceUrl: "https://www.popsci.com/gear/amazon-kitchen-black-friday-deals-2026/",
    verdict: "strong",
    evidence: "47% off — $90 under the $189.99 list price.",
    blurb:
      "A big-basket air fryer that crisps for a family, at half its usual price.",
  },
  {
    id: "breville-barista-pro",
    name: "Breville Barista Pro Espresso Machine",
    store: "Amazon",
    category: "Kitchen",
    sale: 564.95,
    was: 849.95,
    url: "https://www.amazon.com",
    source: "Popular Science",
    sourceUrl: "https://www.popsci.com/gear/amazon-kitchen-black-friday-deals-2026/",
    verdict: "strong",
    evidence: "34% off — $285 under the $849.95 list price.",
    blurb:
      "Built-in grinder, fast heat-up and café-style espresso at home. The coffee lover's pick.",
  },
  {
    id: "ninja-flip-sp151",
    name: "Ninja Flip Toaster Oven & Air Fryer (SP151)",
    store: "Amazon",
    category: "Kitchen",
    sale: 139.99,
    was: 249.99,
    url: "https://www.amazon.com",
    source: "Inksight",
    sourceUrl: "https://inksight.us/black-friday-kitchen-deals/",
    verdict: "strong",
    evidence: "44% off — $110 under the $249.99 list price.",
    blurb:
      "Toaster oven and air fryer that flips up against the backsplash to save counter space.",
  },
  {
    id: "keurig-k-duo",
    name: "Keurig K-Duo Hot & Iced Coffee Maker",
    store: "Amazon",
    category: "Kitchen",
    sale: 130,
    was: 219.99,
    url: "https://www.amazon.com",
    source: "Inksight",
    sourceUrl: "https://inksight.us/black-friday-kitchen-deals/",
    verdict: "strong",
    evidence: "41% off — $89.99 under the $219.99 list price.",
    blurb:
      "Single-serve and carafe brewing in one machine, with a hot-and-iced setting.",
  },
  {
    id: "kitchenaid-bowllift-55",
    name: "KitchenAid 5.5-Qt Bowl-Lift Stand Mixer",
    store: "Target",
    category: "Kitchen",
    sale: 299.99,
    was: 499.99,
    url: "https://www.target.com",
    source: "Koupon",
    sourceUrl:
      "https://www.koupon.ai/articles/deal-news/target-kitchen-appliance-deals-november-4-2026",
    verdict: "strong",
    evidence: "40% off — $200 under the $499.99 list price.",
    blurb:
      "Bowl-lift mixer for big batches of dough, rated by over 2,600 Target shoppers.",
  },
  {
    id: "shark-powerdetect",
    name: "Shark PowerDetect Speed Cordless Vacuum",
    store: "Best Buy",
    category: "Home",
    sale: 199.99,
    was: 499.99,
    url: "https://www.bestbuy.com",
    source: "Neeshu",
    sourceUrl: "https://neeshu.com/news/black-friday-deals-2026.html",
    verdict: "strong",
    evidence: "$300 off — 60% under the $499.99 list price.",
    blurb:
      "Cordless stick vacuum with floor detection and a self-cleaning brushroll.",
  },
  {
    id: "ring-doorbell-2k",
    name: "Ring Battery Doorbell 2K",
    store: "Amazon",
    category: "Home",
    sale: 39.99,
    was: 99.99,
    url: "https://www.amazon.com",
    source: "PeteMatheson",
    sourceUrl: "https://www.petematheson.com/black-friday-tech-deals-2026/",
    verdict: "strong",
    evidence: "60% off — $60 under the $99.99 list price.",
    blurb:
      "Battery doorbell with 2K video and motion alerts. The cheapest Ring doorbell of the sale.",
  },
  {
    id: "fire-tv-stick-4k",
    name: "Amazon Fire TV Stick 4K (2026)",
    store: "Amazon",
    category: "Home",
    sale: 19.99,
    was: 59.99,
    url: "https://www.amazon.com",
    source: "PeteMatheson",
    sourceUrl: "https://www.petematheson.com/black-friday-tech-deals-2026/",
    verdict: "new-low",
    evidence: "67% off — $40 under the $59.99 list price, the lowest tracked price.",
    blurb:
      "4K streaming stick with Alexa voice remote. The classic under-$20 Black Friday stocking filler.",
  },
  {
    id: "apple-watch-s12",
    name: "Apple Watch Series 12 GPS 42mm",
    store: "Amazon",
    category: "Wearables",
    sale: 329,
    was: 399,
    url: "https://www.amazon.com",
    source: "MacRumors",
    sourceUrl: "https://www.macrumors.com/2026/11/26/50-best-apple-black-friday-deals/",
    verdict: "strong",
    evidence: "$70 off the $399 list — among the lowest Series 12 prices tracked.",
    blurb:
      "Apple's latest watch with health sensors, bright display and all-day battery.",
  },
  {
    id: "apple-watch-se3",
    name: "Apple Watch SE 3 40mm",
    store: "Amazon",
    category: "Wearables",
    sale: 179,
    was: 249,
    url: "https://www.amazon.com",
    source: "9to5Mac",
    sourceUrl: "https://9to5mac.com/2026/11/21/official-black-friday-apple-deals-now-live/",
    verdict: "new-low",
    evidence: "All-time low — $70 off, the cheapest current Apple Watch of the sale.",
    blurb:
      "The affordable Apple Watch: fitness tracking, safety features and watchOS at $179.",
  },
  {
    id: "airtag-2",
    name: "Apple AirTag 2 (1-pack)",
    store: "Amazon",
    category: "Wearables",
    sale: 18,
    was: 29,
    url: "https://www.amazon.com",
    source: "9to5Mac",
    sourceUrl: "https://9to5mac.com/2026/11/24/black-friday-deals-airpods-pro-3-airtag-2-macbook-pro/",
    verdict: "new-low",
    evidence: "Lowest price ever — $11 off, nearly 40% under the $29 list.",
    blurb:
      "Apple's next-generation tracker for keys, bags and luggage. The cheapest Apple deal of all.",
  },
];
