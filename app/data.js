// Deal data for Friday Finds — every deal checked live on Black Friday,
// 27 Nov 2026, against the store or a deals source that names the store.
// Fields: id, name, category, store, link, sale, usual, verdict, why, source.
// Verdicts: NEW LOW / STRONG DEAL / ROUTINE SALE / INFLATED.
// Prices are USD. Discount % is computed from sale vs usual, never typed in.

export const CHECKED_LABEL = "Checked 27 Nov 2026, 21:10 WIB (14:10 UTC)";
export const CHECKED_SHORT = "27 Nov 2026, 21:10 WIB";

export const DEALS = [
  {
    id: "airpods-pro-3-amazon",
    name: "Apple AirPods Pro 3",
    category: "Headphones & Audio",
    store: "Amazon",
    link: "https://www.amazon.com/Apple-Cancellation-Translation-Headphones-High-Fidelity/dp/B0FQFB8FMG/?tag=httpwwwtechsp-20",
    sale: 149, usual: 249.99,
    verdict: "NEW LOW",
    why: "Lowest price ever for Apple's best earbuds — $100 off, confirmed by CNN Underscored and 9to5Toys on Black Friday itself.",
    source: "TechSpot, CNN Underscored, 9to5Toys"
  },
  {
    id: "macbook-air-m5-amazon",
    name: "Apple MacBook Air 13\" (M5, 16GB / 512GB)",
    category: "Laptops",
    store: "Amazon",
    link: "https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8/?tag=httpwwwtechsp-20",
    sale: 999, usual: 1299,
    verdict: "NEW LOW",
    why: "$300 off the 2026 M5 Air — the deepest cut on this model so far, $50 under Best Buy's $1,049.",
    source: "TechSpot, 9to5Toys"
  },
  {
    id: "hp-omnibook-5-bestbuy",
    name: "HP OmniBook 5 14\" 2K OLED Touchscreen Laptop (Core 5, 8GB / 256GB)",
    category: "Laptops",
    store: "Best Buy",
    link: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110",
    sale: 449.99, usual: 799.99,
    verdict: "STRONG DEAL",
    why: "Best Buy doorbuster, $350 off — an OLED touchscreen laptop under $450. Price read on Best Buy's own product page.",
    source: "Best Buy product page"
  },
  {
    id: "xps-13-dell",
    name: "Dell XPS 13 (Core 5 320, 8GB / 256GB, 13.4\" Touch)",
    category: "Laptops",
    store: "Dell",
    link: "https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260",
    sale: 549.99, usual: 749.99,
    verdict: "STRONG DEAL",
    why: "Dell calls it its lowest price of the year — $200 off the XPS 13, read on Dell's own product page.",
    source: "Dell product page"
  },
  {
    id: "alienware-aurora-16-walmart",
    name: "Alienware Aurora 16 Gaming Laptop (Core 7-240H, RTX 5050, 16GB / 512GB)",
    category: "Laptops",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Alienware-Aurora-16-WQXGA-120Hz-Gaming-Laptop-Intel-Core-7-240H-NVIDIA-RTX-5050-16GB-RAM-512GB-SSD-Windows-11-Blue-AC16250/19217605835",
    sale: 1099, usual: 1999.99,
    verdict: "NEW LOW",
    why: "45% off a current RTX gaming laptop — $900 under list, the steepest laptop cut in this finder.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "hisense-65-h5r1-walmart",
    name: "Hisense 65\" H5R1 4K UHD HDR Roku Smart TV (65H5R1, 2026)",
    category: "TVs & Monitors",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665",
    sale: 228, usual: 398,
    verdict: "STRONG DEAL",
    why: "43% off a 65-inch 4K Dolby Vision TV with 4.4 stars from 3,000+ reviews — Walmart's own page shows $228, was $398.",
    source: "Walmart product page, DealNews"
  },
  {
    id: "aw3426dw-dell",
    name: "Alienware AW3426DW 34\" QD-OLED Gaming Monitor (280Hz)",
    category: "TVs & Monitors",
    store: "Dell",
    link: "https://www.dell.com/en-us/shop/monitors/apd/alienware-34-280hz-qd-oled-gaming-monitor-aw3426dw/aw3426dw/-",
    sale: 649, usual: 800,
    verdict: "ROUTINE SALE",
    why: "A real 19% cut on a new QD-OLED ultrawide, but monitors in this class see similar cuts often — good, not historic.",
    source: "TechSpot, Dell product page"
  },
  {
    id: "switch-2-bundle-bestbuy",
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    category: "Gaming",
    store: "Best Buy",
    link: "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812",
    sale: 499.99, usual: 549.99,
    verdict: "ROUTINE SALE",
    why: "Only 9% off, but it is the first-ever Switch 2 discount and the bundle adds the game plus 3 months of Switch Online. Price read on Best Buy's page.",
    source: "Best Buy product page"
  },
  {
    id: "switch-2-woot",
    name: "Nintendo Switch 2 Console (New)",
    category: "Gaming",
    store: "Woot",
    link: "https://electronics.woot.com/offers/new-nintendo-switch-2-system",
    sale: 469, usual: 499,
    verdict: "ROUTINE SALE",
    why: "Just 6% off — but Nintendo almost never discounts a new console, so this is still the cheapest standalone Switch 2 anywhere today.",
    source: "Woot product page"
  },
  {
    id: "airpods-4-walmart",
    name: "Apple AirPods 4",
    category: "Headphones & Audio",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Apple-AirPods-4/11381374703",
    sale: 89, usual: 129.99,
    verdict: "STRONG DEAL",
    why: "32% off Apple's current base earbuds — CNN Underscored also lists $89 at Walmart for Black Friday.",
    source: "Smarter Savings Walmart roundup, CNN Underscored"
  },
  {
    id: "beats-studio-pro-walmart",
    name: "Beats Studio Pro Wireless Headphones (Matte White bundle)",
    category: "Headphones & Audio",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Beats-by-Dr-Dre-Studio-Pro-Wireless-Headphones-Matte-White-Bundle/14280620660",
    sale: 149, usual: 299,
    verdict: "STRONG DEAL",
    why: "Half price on Beats' flagship over-ears. Note: the standard model was reported at $99 by Benzinga/TradingView — this $149 is the Matte White bundle price.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "jbl-clip-4-walmart",
    name: "JBL Clip 4 Portable Bluetooth Speaker",
    category: "Headphones & Audio",
    store: "Walmart",
    link: "https://www.walmart.com/ip/JBL-Clip-4-Portable-Bluetooth-Waterproof-Speaker-Black/607776328",
    sale: 39.95, usual: 74.99,
    verdict: "STRONG DEAL",
    why: "47% off a waterproof clip-on speaker that rarely drops under $45 — a genuine travel-speaker bargain.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "marshall-stanmore-3-bestbuy",
    name: "Marshall Stanmore III Bluetooth Home Speaker",
    category: "Headphones & Audio",
    store: "Best Buy",
    link: "https://bestbuycreators.7tiv.net/JkNMzr",
    sale: 249.99, usual: 399.99,
    verdict: "STRONG DEAL",
    why: "$150 off Marshall's room-filling home speaker — price read on Best Buy's own product page.",
    source: "Best Buy product page"
  },
  {
    id: "google-home-speaker-bestbuy",
    name: "Google Home Speaker with Gemini (Jade)",
    category: "Smart Home",
    store: "Best Buy",
    link: "https://bestbuycreators.7tiv.net/m4qW6M",
    sale: 79.99, usual: 99.99,
    verdict: "NEW LOW",
    why: "All-time low on Google's brand-new 2026 smart speaker with Gemini — $20 off at launch-year pricing.",
    source: "Best Buy product page, 9to5Toys"
  },
  {
    id: "yale-assure-2-bestbuy",
    name: "Yale Assure Lock 2 Smart Lock, Wi-Fi Deadbolt with Touchscreen + Fingerprint",
    category: "Smart Home",
    store: "Best Buy",
    link: "https://bestbuycreators.7tiv.net/AgNXaD",
    sale: 174.99, usual: 299.99,
    verdict: "STRONG DEAL",
    why: "42% off a top-rated fingerprint smart lock — price read on Best Buy's own product page.",
    source: "Best Buy product page"
  },
  {
    id: "roku-ultra-lt-walmart",
    name: "Roku Ultra LT 4K Streaming Device",
    category: "Streaming",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Roku-Ultra-LT-Streaming-Device-4K-HDR-Dolby-Vision-Dual-Band-Wi-Fi-with-Roku-Voice-Remote-and-HDMI-Cable/855978264",
    sale: 34, usual: 79.99,
    verdict: "NEW LOW",
    why: "58% off Roku's 4K streamer with Dolby Vision — the cheapest way to make any TV smart this Black Friday.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "mx-master-3s-bestbuy",
    name: "Logitech MX Master 3S Wireless Mouse",
    category: "Accessories",
    store: "Best Buy",
    link: "https://www.bestbuy.com/product/logitech-mx-master-3s-bluetooth-edition-performance-wireless-optical-mouse-with-ultra-fast-scrolling-and-quiet-clicks-wireless-black/J7H7ZYG559",
    sale: 75.99, usual: 99.99,
    verdict: "ROUTINE SALE",
    why: "24% off the best productivity mouse — a solid price, but the MX Master 3S hits $75 in most big sales, so it is routine rather than rare.",
    source: "Best Buy product page"
  },
  {
    id: "kitchenaid-ksm97-walmart",
    name: "KitchenAid Deluxe 4.5-Qt Tilt-Head Stand Mixer KSM97",
    category: "Kitchen",
    store: "Walmart",
    link: "https://www.walmart.com/ip/KitchenAid-Deluxe-4-5-Quart-Tilt-Head-Stand-Mixer-Mineral-Water-Blue-KSM97/673301960",
    sale: 279, usual: 449.99,
    verdict: "STRONG DEAL",
    why: "38% off KitchenAid's most-gifted mixer — $171 under list in the color shown.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "kitchenaid-artisan-walmart",
    name: "KitchenAid Artisan 5-Qt Stand Mixer",
    category: "Kitchen",
    store: "Walmart",
    link: "https://www.walmart.com/ip/5157039466",
    sale: 349.99, usual: 499.99,
    verdict: "STRONG DEAL",
    why: "30% off the classic Artisan — $150 under list for the 5-quart workhorse.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "delonghi-specialista-walmart",
    name: "De'Longhi La Specialista Arte Espresso Machine",
    category: "Kitchen",
    store: "Walmart",
    link: "https://www.walmart.com/ip/5256506135",
    sale: 449.95, usual: 909.95,
    verdict: "NEW LOW",
    why: "Over half off a $910 espresso machine — the deepest kitchen cut in this finder at 51%.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "nespresso-vertuo-pop-walmart",
    name: "Nespresso Vertuo Pop Coffee & Espresso Maker by De'Longhi",
    category: "Kitchen",
    store: "Walmart",
    link: "https://www.walmart.com/ip/2258193826",
    sale: 69, usual: 119,
    verdict: "STRONG DEAL",
    why: "42% off Nespresso's compact pod machine — a gift-friendly price for a first espresso maker.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "ninja-crispi-walmart",
    name: "Ninja Crispi Glass Air Fryer 4-Qt 3-in-1",
    category: "Kitchen",
    store: "Walmart",
    link: "https://www.walmart.com/ip/20054074604",
    sale: 89, usual: 139,
    verdict: "STRONG DEAL",
    why: "36% off Ninja's glass air fryer — the 4-quart size that fits a family dinner.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "tfal-cookware-walmart",
    name: "T-fal Kitchen Solutions Ceramic Nonstick 21-Piece Cookware Set",
    category: "Kitchen",
    store: "Walmart",
    link: "https://www.walmart.com/ip/20165810849",
    sale: 49, usual: 119.99,
    verdict: "NEW LOW",
    why: "59% off a full 21-piece ceramic set for $49 — the cheapest per-piece cookware deal in this finder.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "gourmia-slow-cooker-walmart",
    name: "Gourmia 6-Quart Manual Slow Cooker",
    category: "Kitchen",
    store: "Walmart",
    link: "https://www.walmart.com/ip/16865519786",
    sale: 15, usual: 49.99,
    verdict: "NEW LOW",
    why: "70% off — a 6-quart slow cooker for $15 is the biggest percentage cut in this finder.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "dyson-v15-walmart",
    name: "Dyson V15 Detect Absolute Cordless Vacuum",
    category: "Vacuums",
    store: "Walmart",
    link: "https://www.walmart.com/ip/20037872946",
    sale: 599.99, usual: 889.99,
    verdict: "STRONG DEAL",
    why: "$290 off Dyson's laser-detect flagship — a third under list for the vacuum reviewers rate highest.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "dyson-v8-walmart",
    name: "Dyson V8 Cordless Vacuum",
    category: "Vacuums",
    store: "Walmart",
    link: "https://www.walmart.com/ip/20035273229",
    sale: 299.99, usual: 449.99,
    verdict: "STRONG DEAL",
    why: "A third off Dyson's entry cordless — $150 under list, and the same price quoted by multiple deal trackers.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "shark-navigator-walmart",
    name: "Shark Navigator Lift-Away NV380 Upright Vacuum (Teal)",
    category: "Vacuums",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Shark-Navigator-Lift-Away-Deluxe-Upright-Vacuum-Cleaner-Pet-Friendly-Large-Dust-Cup-Swivel-Steering-HEPA-Filter-NV360-Blue/701600055",
    sale: 118, usual: 199.99,
    verdict: "STRONG DEAL",
    why: "41% off Shark's best-selling lift-away upright — a proven pet-hair pick at its Black Friday price.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "bissell-little-green-walmart",
    name: "BISSELL Little Green Portable Carpet Cleaner",
    category: "Vacuums",
    store: "Walmart",
    link: "https://www.walmart.com/ip/BISSELL-Little-Green-Portable-Deep-Cleaner-for-Carpet-Upholstery-and-Auto-Lightweight-Strong-Suction-Large-Tank-Capacity-3369-Green/271925562",
    sale: 74.62, usual: 101.97,
    verdict: "ROUTINE SALE",
    why: "27% off the internet's favorite spot cleaner — a fair price, but the Little Green sees $75 in most holiday sales.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "lego-duplo-garden-walmart",
    name: "LEGO DUPLO Creative Garden & Flowers (10444)",
    category: "Toys & Games",
    store: "Walmart",
    link: "https://www.walmart.com/ip/LEGO-DUPLO-Town-Creative-Garden-Flowers-Building-Toy-Playset-Preschool-Learning-Educational-Flower-Toy-Toddlers-Boys-Girls-Ages-2-Baby-Gift-Idea-1044/6755708024",
    sale: 10, usual: 19.95,
    verdict: "STRONG DEAL",
    why: "Half price on a toddler LEGO set — $10 is the cheapest entry point to LEGO in this finder.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "hot-wheels-cyclone-walmart",
    name: "Hot Wheels Action Loop Cyclone Challenge Track Set with 5 Cars",
    category: "Toys & Games",
    store: "Walmart",
    link: "https://www.walmart.com/ip/18957021849",
    sale: 20, usual: 39.99,
    verdict: "STRONG DEAL",
    why: "Half price on a 5-car stunt track set — the kind of toy that sells out on Black Friday.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "hungry-hippos-walmart",
    name: "Hungry Hungry Hippos Board Game",
    category: "Toys & Games",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Hungry-Hungry-Hippos-Board-Game-for-Kids-Preschool-Board-Games-for-2-to-4-Players-Ages-4-and-up/2114763938",
    sale: 5, usual: 19.99,
    verdict: "NEW LOW",
    why: "75% off a classic — $5 for the full game is the deepest toy cut in this finder.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "dont-break-ice-walmart",
    name: "Don't Break the Ice Board Game",
    category: "Toys & Games",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Dont-Break-the-Ice-Game-for-Kids-and-Families-Ages-3-and-Up-2-to-4-Players/55825557",
    sale: 5, usual: 19.88,
    verdict: "NEW LOW",
    why: "75% off another family classic — $5 games are the stocking-filler sweet spot of this sale.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "operation-walmart",
    name: "Operation Electronic Board Game",
    category: "Toys & Games",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Operation-Electronic-Board-Game-with-All-in-One-Carrying-Case-Kids-Games-6/5924705280",
    sale: 13.99, usual: 19.99,
    verdict: "ROUTINE SALE",
    why: "30% off a game that is $14 in most toy sales — fine for the gift list, nothing rare.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "play-doh-garden-walmart",
    name: "Play-Doh Blooming Flower Garden Playset",
    category: "Toys & Games",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Play-Doh-Blooming-Flower-Garden-Playset-Birthday-Gifts-for-Ages-3-and-up/10058724751",
    sale: 14, usual: 23.99,
    verdict: "STRONG DEAL",
    why: "42% off a creative Play-Doh set — a solid birthday-gift price for ages 3 and up.",
    source: "Smarter Savings Walmart roundup"
  },
  {
    id: "barbie-sparkle-walmart",
    name: "Barbie Rainbow Sparkle Hair Doll",
    category: "Toys & Games",
    store: "Walmart",
    link: "https://www.walmart.com/ip/Barbie-Rainbow-Sparkle-Hair-Fashion-Doll-with-Extra-Long-Hair-and-12-Styling-Accessories/17693200224",
    sale: 14.99, usual: 26.99,
    verdict: "STRONG DEAL",
    why: "44% off a Barbie with 12 styling accessories — under $15 for the doll aisle's best value.",
    source: "Smarter Savings Walmart roundup"
  }
];

export const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
export const STORES = [...new Set(DEALS.map((d) => d.store))].sort();
