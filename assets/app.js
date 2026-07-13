/* Pizza Desi — built from src/pizza-desi.jsx. Edit the source, then `npm run build`. */
(function () {
"use strict";
var React = window.React, ReactDOM = window.ReactDOM;
if (!React || !ReactDOM) { document.getElementById("root").innerHTML = "<p style='color:#FFF4E4;font-family:sans-serif;padding:40px'>React failed to load from the CDN. Check your connection and refresh.</p>"; return; }
var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef,
    useMemo = React.useMemo, useCallback = React.useCallback, useId = React.useId;
var __L = window.LucideReact || window.lucideReact || window["lucide-react"] || window.lucide || {};
function __fallbackIcon() {
  return function (p) {
    p = p || {}; var s = p.size || 16;
    return React.createElement("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none",
      stroke: "currentColor", strokeWidth: 2, className: p.className, style: p.style, "aria-hidden": "true" },
      React.createElement("circle", { cx: 12, cy: 12, r: 9 }));
  };
}
function __pick(n) { return (__L && __L[n]) || __fallbackIcon(n); }
var ShoppingBag = __pick("ShoppingBag");
var Flame = __pick("Flame");
var MapPin = __pick("MapPin");
var Phone = __pick("Phone");
var Clock = __pick("Clock");
var Star = __pick("Star");
var Instagram = __pick("Instagram");
var X = __pick("X");
var MenuIcon = __pick("Menu");
var Plus = __pick("Plus");
var Minus = __pick("Minus");
var Trash2 = __pick("Trash2");
var ChevronLeft = __pick("ChevronLeft");
var ChevronRight = __pick("ChevronRight");
var Copy = __pick("Copy");
var Check = __pick("Check");
var ArrowRight = __pick("ArrowRight");
var ArrowUpRight = __pick("ArrowUpRight");
var Bike = __pick("Bike");
var Store = __pick("Store");
var Sparkles = __pick("Sparkles");
var CupSoda = __pick("CupSoda");
var PizzaIcon = __pick("Pizza");
var Drumstick = __pick("Drumstick");
var CakeSlice = __pick("CakeSlice");
var Sandwich = __pick("Sandwich");
var Utensils = __pick("Utensils");
var Send = __pick("Send");
var Mail = __pick("Mail");
var CheckCircle2 = __pick("CheckCircle2");
var AlertCircle = __pick("AlertCircle");
var Quote = __pick("Quote");
var Navigation = __pick("Navigation");
var Users = __pick("Users");
var TrendingUp = __pick("TrendingUp");
var Award = __pick("Award");
var Globe = __pick("Globe");
var BadgePercent = __pick("BadgePercent");
"use strict";
/*
  PIZZA DESI — "TANDOOR FUTURISM"
  Montreal's Indian-fusion pizza brand · Est. 2020 · pizzadesi.ca · @desipizzamtl
  ————————————————————————————————————————————————————————————————
  Single-file React SPA. All editable data lives in the DATA LAYER below.
  Cart persists in React state (in-memory) — no localStorage, per artifact rules.
  Motion respects prefers-reduced-motion throughout.
  Items marked [editable] use plausible placeholder prices — swap with real ones.
*/
/* ============================================================
   DATA LAYER — edit everything here
   ============================================================ */
const BRAND = {
    name: "Pizza Desi",
    tagline: "Authentic Indian Fusion & Tandoori Pizza",
    est: 2020,
    rating: 4.5,
    reviews: 990,
    price: "$10–30",
    site: "https://pizzadesi.ca",
    /* Real brand assets from pizzadesi.ca (verified live) */
    logo: "https://pizzadesi.ca/wp-content/uploads/2026/04/cropped-Pizza-Desi-LOGo-e1775098322672-270x270.png",
    photo: "https://pizzadesi.ca/wp-content/uploads/2026/04/PHOTO-2026-03-30-19-24-32-1.jpg",
    instagram: "https://www.instagram.com/desipizzamtl",
    instaHandle: "@desipizzamtl",
    googleReviews: "https://www.google.com/maps/search/?api=1&query=Pizza+Desi+Montreal",
};
const PROMO = {
    code: "DIPIT26",
    title: "Free signature dipping sauce with every large pizza",
    terms: "Valid for walk-in & pickup at both locations.",
};
// hours: 24h floats — close: 24 means midnight. [editable]
const LOCATIONS = [
    {
        id: "jarry", name: "Jarry", sub: "Flagship",
        address: "958 Jarry St W, Montreal, QC H3N 1H2",
        phone: "(514) 800-3381", tel: "+15148003381",
        hours: { open: 11, close: 24 },
    },
    {
        id: "queenmary", name: "Queen Mary", sub: "Côte-des-Neiges",
        address: "5335 Ch. Queen Mary, Montréal, QC H3X 2K8",
        phone: "(514) 481-8005", tel: "+15144818005",
        hours: { open: 11, close: 24 },
    },
];
const mapsUrl = (addr) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(addr);
/*
  MENU — cat keys: fusion | classic | vegpizza | burgers | chicken | sides | drinks | desserts
  spice: 0–3 · veg: boolean · sizes: [{ l: label, p: price }]
  Fusion 5-topping $17.99–$28.99 · Classic/3-topping $15.99–$24.99 · 3-topping veg $12.65–$19.55 (real ranges)
*/
const PZ3 = (a, b, c) => [{ l: "Small", p: a }, { l: "Medium", p: b }, { l: "Large", p: c }];
const MENU = [
    // — Signature Fusion (5-topping) —
    { id: "butter-chicken", cat: "fusion", name: "Butter Chicken Pizza", spice: 1, veg: false, tag: "Signature",
        desc: "Velvety makhani base, tandoori-pulled chicken, mozzarella, red onion, fresh cilantro.",
        sizes: PZ3(17.99, 23.49, 28.99) },
    { id: "chicken-tikka", cat: "fusion", name: "Chicken Tikka Pizza", spice: 2, veg: false, tag: "Best Seller",
        desc: "Char-grilled tikka, roasted peppers, onion and mozzarella over spiced tomato.",
        sizes: PZ3(17.99, 23.49, 28.99) },
    { id: "shahi-paneer", cat: "fusion", name: "Shahi Paneer Pizza", spice: 1, veg: true, tag: "Signature",
        desc: "Royal shahi gravy, grilled paneer, bell pepper and bubbling mozzarella.",
        sizes: PZ3(17.99, 23.49, 28.99) },
    { id: "paneer-tikka", cat: "fusion", name: "Paneer Tikka Pizza", spice: 2, veg: true, tag: "Must-Try",
        desc: "Smoky tikka-marinated paneer, charred onion, green chilies, mozzarella.",
        sizes: PZ3(17.99, 23.49, 28.99) },
    // — Classic & 3-Topping —
    { id: "hawaiian", cat: "classic", name: "Hawaiian", spice: 0, veg: false,
        desc: "Ham, pineapple and mozzarella — the classic, done on our hand-stretched dough.",
        sizes: PZ3(15.99, 20.49, 24.99) },
    { id: "mexican", cat: "classic", name: "Mexican", spice: 2, veg: false,
        desc: "Spiced beef, jalapeños, onion and tomato with a smoky kick.",
        sizes: PZ3(15.99, 20.49, 24.99) },
    { id: "quebecoise", cat: "classic", name: "Québécoise", spice: 0, veg: false,
        desc: "The all-dressed Montréal classic — pepperoni, mushrooms, green pepper.",
        sizes: PZ3(15.99, 20.49, 24.99) },
    { id: "bc-3top", cat: "classic", name: "Butter Chicken 3-Topping", spice: 1, veg: false,
        desc: "Our famous makhani-sauced chicken in a leaner 3-topping build.",
        sizes: PZ3(15.99, 20.49, 24.99) },
    { id: "ct-3top", cat: "classic", name: "Chicken Tikka 3-Topping", spice: 2, veg: false,
        desc: "Tikka chicken, onion and pepper — straight to the point.",
        sizes: PZ3(15.99, 20.49, 24.99) },
    { id: "sp-3top", cat: "classic", name: "Shahi Paneer 3-Topping", spice: 1, veg: true,
        desc: "Shahi gravy, paneer and pepper on a crisp, blistered crust.",
        sizes: PZ3(15.99, 20.49, 24.99) },
    // — 3-Topping Veg — [editable names]
    { id: "veg-supreme", cat: "vegpizza", name: "Veggie Supreme 3-Topping", spice: 1, veg: true,
        desc: "Green pepper, onion and mushroom with herbed tomato sauce.",
        sizes: PZ3(12.65, 16.1, 19.55) },
    { id: "paneer-pepper", cat: "vegpizza", name: "Paneer & Pepper 3-Topping", spice: 1, veg: true,
        desc: "Cubed paneer, sweet peppers and red onion — cheesy and generous.",
        sizes: PZ3(12.65, 16.1, 19.55) },
    // — Burgers — [editable prices]
    { id: "aloo-tikki", cat: "burgers", name: "Aloo Tikki Noodle Burger", spice: 2, veg: true, tag: "Fan Favourite",
        desc: "Crispy noodle-crusted aloo tikki, mint chutney, crunchy slaw. Crispy and full of flavour.",
        sizes: [{ l: "Regular", p: 8.99 }] },
    { id: "tandoori-burger", cat: "burgers", name: "Tandoori Chicken Burger", spice: 2, veg: false,
        desc: "Char-grilled tandoori thigh, pickled onion, cooling raita mayo.",
        sizes: [{ l: "Regular", p: 9.99 }] },
    // — Chicken & Wings — [editable prices]
    { id: "desi-wings", cat: "chicken", name: "Desi Fire Wings", spice: 3, veg: false, tag: "🔥 Hot",
        desc: "A spicy flavour explosion — tossed in our chili-garlic tandoori glaze.",
        sizes: [{ l: "6 pc", p: 9.99 }, { l: "12 pc", p: 17.99 }] },
    { id: "tandoori-bites", cat: "chicken", name: "Tandoori Chicken Bites", spice: 2, veg: false,
        desc: "Juicy boneless bites, smoke-kissed and dusted with chaat masala.",
        sizes: [{ l: "Regular", p: 10.99 }] },
    // — Sides & Fries — [editable prices]
    { id: "masala-fries", cat: "sides", name: "Masala Fries", spice: 1, veg: true,
        desc: "Crispy fries dusted in house masala, served with mint chutney.",
        sizes: [{ l: "Regular", p: 5.99 }] },
    { id: "naan-sticks", cat: "sides", name: "Garlic Naan Sticks", spice: 0, veg: true,
        desc: "Buttery tandoor naan, garlic and cilantro, cut for dipping.",
        sizes: [{ l: "Regular", p: 6.99 }] },
    { id: "dip", cat: "sides", name: "Signature Dipping Sauce", spice: 1, veg: true, tag: "Free w/ DIPIT26",
        desc: "Our creamy chili-mint house dip. Free with every large pizza — code DIPIT26.",
        sizes: [{ l: "Regular", p: 1.49 }] },
    // — Drinks —
    { id: "mango-lassi", cat: "drinks", name: "Mango Lassi", spice: 0, veg: true, tag: "Signature",
        desc: "Mango bliss in a glass — thick, cold, made with real Alphonso pulp.",
        sizes: [{ l: "Regular", p: 5.49 }] },
    { id: "soft-drink", cat: "drinks", name: "Soft Drink (355 ml)", spice: 0, veg: true,
        desc: "Coke, Sprite, Ginger Ale or Brio.",
        sizes: [{ l: "Can", p: 2.49 }] },
    // — Desserts — [editable prices]
    { id: "gulab-jamun", cat: "desserts", name: "Gulab Jamun (2 pc)", spice: 0, veg: true,
        desc: "Warm, syrup-soaked and dangerously good after a spicy slice.",
        sizes: [{ l: "Regular", p: 4.99 }] },
    { id: "rasmalai", cat: "desserts", name: "Rasmalai Cup", spice: 0, veg: true,
        desc: "Saffron-cardamom milk, soft cheese dumplings, crushed pistachio.",
        sizes: [{ l: "Regular", p: 5.49 }] },
];
const PIZZA_CATS = ["fusion", "classic", "vegpizza"];
/*
  IMAGES — every photo verified against live sources (July 2026). [editable]
  Sources: pizzadesi.ca brand assets + Unsplash (free license, hotlink-friendly),
  each hand-picked to match the exact dish. All photos still auto-fall back to the
  art-directed SVG compositions on load failure — broken images are impossible.
  For launch, swap in owned photography via assets/img/ (see README).
*/
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const IMAGES = {
    /* Hero — AI-generated paneer tikka pizza (Higgsfield, made for Pizza Desi), then
       verified whole-round photos + Pizza Desi's own pie as automatic fallbacks */
    hero: [
        "https://images.weserv.nl/?url=d8j0ntlcm91z4.cloudfront.net/user_3GAJJnOlMngfkgEVQDWdpB2mrmd/hf_20260710_020830_e38432ed-6b51-4630-8715-212c49b6924b.png&w=900&h=900&fit=cover&output=webp&q=82", // ~100KB WebP via wsrv.nl image CDN — loads near-instantly
        "https://d8j0ntlcm91z4.cloudfront.net/user_3GAJJnOlMngfkgEVQDWdpB2mrmd/hf_20260710_020830_e38432ed-6b51-4630-8715-212c49b6924b.png", // original full-res PNG (fallback)
        U("1600525599380-634f8e4f1abc", 1080), U("1778448951072-e0c42bbcb93b", 1080), BRAND.photo,
    ],
    items: {
        "butter-chicken": U("1773620497483-aafa93392160"), // chicken + melted cheese pizza (creamy)
        "chicken-tikka": U("1604917869287-3ae73c77e227"), // Indian-style chicken pizza
        "shahi-paneer": U("1597715469889-dd75fe4a1765"), // cheesy white pizza
        "paneer-tikka": [
            "https://images.weserv.nl/?url=d8j0ntlcm91z4.cloudfront.net/user_3GAJJnOlMngfkgEVQDWdpB2mrmd/hf_20260710_020830_e38432ed-6b51-4630-8715-212c49b6924b.png&w=900&h=900&fit=cover&output=webp&q=82",
            "https://d8j0ntlcm91z4.cloudfront.net/user_3GAJJnOlMngfkgEVQDWdpB2mrmd/hf_20260710_020830_e38432ed-6b51-4630-8715-212c49b6924b.png",
            U("1636245054787-82f774f10f02"),
        ],
        hawaiian: U("1562835155-a7c2a225e97d"), // baked Hawaiian pizza (exact)
        mexican: U("1618213837799-25d5552820d3"), // pepperoni + chili pizza
        quebecoise: BRAND.photo, // Pizza Desi's own pie
        "bc-3top": U("1670148815909-e79a18e16ddd"),
        "ct-3top": U("1767065603116-8cee3bf11372"), // charred bbq-chicken crust (tikka look)
        "sp-3top": U("1671106681075-5a7233268cbd"),
        "veg-supreme": U("1592977731761-2d58aafef572"),
        "paneer-pepper": U("1767065603908-a1abede9db4d"),
        "aloo-tikki": U("1637710847214-f91d99669e18"), // crispy fried patty burger
        "tandoori-burger": U("1606755962773-d324e0a13086"), // crispy chicken burger (exact)
        "desi-wings": U("1727280376746-b89107a5b0df"), // wings tray WITH dipping sauce (exact)
        "tandoori-bites": U("1610057099431-d73a1c9d2f2f"), // tandoori chicken plate (exact)
        "masala-fries": U("1661081090290-9b66fd49d882"), // fries + sauce (exact)
        "naan-sticks": U("1775211578178-61f06027adf3"), // flatbread + yogurt dip (exact)
        dip: U("1775717427684-75b886ebbfc9"), // crispy bites + dipping sauce
        "mango-lassi": U("1623065422902-30a2d299bbe4"), // mango lassi glass + mango (exact)
        "soft-drink": U("1716800586014-fea19e9453fb"), // Coca-Cola can on black (exact)
        "gulab-jamun": U("1593701461250-d7b22dfd3a77"), // gulab jamun in kadai (exact)
        rasmalai: [
            "https://commons.wikimedia.org/wiki/Special:FilePath/Ras_Malai_2.JPG?width=900",
            U("1690369642707-3d30e6f7fdcb"),
        ],
    },
    cats: {
        fusion: U("1565299624946-b28f40a0ae38"),
        classic: BRAND.photo,
        vegpizza: U("1592977731761-2d58aafef572"),
        burgers: U("1606755962773-d324e0a13086"),
        chicken: U("1727280376746-b89107a5b0df"),
        sides: U("1661081090290-9b66fd49d882"),
        drinks: U("1623065422902-30a2d299bbe4"),
        desserts: U("1593701461250-d7b22dfd3a77"),
    },
    panels: {
        lassi: U("1764403713624-44a80917851b", 1100), // yellow mango drink w/ straw
        wings: U("1727280376746-b89107a5b0df", 1100),
    },
    about: U("1466637574441-749b8f19452f", 1100), // hands in flour — the craft
    locations: {
        jarry: U("1555396273-367ea4eb4db5", 1000),
        queenmary: U("1552566626-52f8b828add9", 1000),
    },
    insta: [
        U("1604917869287-3ae73c77e227", 600), U("1623065422902-30a2d299bbe4", 600),
        U("1727280376746-b89107a5b0df", 600), BRAND.photo,
        U("1606755962773-d324e0a13086", 600), U("1593701461250-d7b22dfd3a77", 600),
    ],
};
const dishImg = (id, cat) => IMAGES.items[id] || IMAGES.cats[cat] || null;
/* Real delivery-partner store pages (verified) [editable] */
const DELIVERY = {
    ubereats: {
        jarry: "https://www.ubereats.com/ca/store/pizza-desijarry-street/xC3D-MFUQN2_KPRRuQQ9NA",
        queenmary: "https://www.ubereats.com/ca/store/pizza-desiqueen-mary/VLz7erTAQIicmi1Te7XKOQ",
    },
    doordash: {
        jarry: "https://www.doordash.com/en/store/pizza-desi-25426034/",
        all: "https://www.doordash.com/business/pizza-desi-11700452/", // lists all 3 stores
    },
};
const CATEGORIES = [
    { id: "pizza", label: "Pizza", icon: PizzaIcon, blurb: "Fusion, classics & veg", filter: "pizza" },
    { id: "burgers", label: "Burgers", icon: Sandwich, blurb: "Incl. Aloo Tikki Noodle", filter: "burgers" },
    { id: "chicken", label: "Chicken", icon: Drumstick, blurb: "Wings & bites", filter: "chicken" },
    { id: "sides", label: "Sides", icon: Utensils, blurb: "Fries, naan & dips", filter: "sides" },
    { id: "drinks", label: "Drinks", icon: CupSoda, blurb: "Mango lassi & more", filter: "drinks" },
    { id: "desserts", label: "Desserts", icon: CakeSlice, blurb: "Sweet finishes", filter: "desserts" },
];
const FILTERS = [
    { id: "all", label: "All" },
    { id: "pizza", label: "Pizza" },
    { id: "fusion", label: "Fusion" },
    { id: "veg", label: "Veg" },
    { id: "burgers", label: "Burgers" },
    { id: "chicken", label: "Chicken" },
    { id: "sides", label: "Sides" },
    { id: "drinks", label: "Drinks" },
    { id: "desserts", label: "Desserts" },
];
const REVIEWS = [
    { name: "Muhammad Zeeshan Haider", stars: 5, text: "Most delicious pizza I ever had in Montreal — spicy and delicious." },
    { name: "Inderjeet Singh", stars: 5, text: "Amazing desi-style pizzas with perfect spices — paneer tikka is a must-try." },
    { name: "Michel George", stars: 5, text: "Perfectly blends classic pizza with bold South Asian flavors… crispy outside, soft inside." },
    { name: "Kamalpreet Kaur", stars: 5, text: "The veg pizza was cheesy and delicious, aloo tikki noodle burger crispy and full of flavor." },
    { name: "Kainth Kuldeep", stars: 5, text: "Fresh every time. Fast service and great taste." },
];
const TAXES = { gst: 0.05, qst: 0.09975 }; // Québec
const DELIVERY_FEE = 3.99; // [editable]
const fmt = (n) => "$" + n.toFixed(2);
/* ============================================================
   CSS — Tandoor Futurism design tokens & system
   ============================================================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root{
  --ink:#0A0A0F;
  --ink-2:#120D18;          /* aubergine undertone */
  --ink-3:#1A1122;
  --saffron:#FF9E1B;
  --chili:#E63B2E;
  --magenta:#B0135A;
  --mint:#7CFFB2;
  --cream:#FFF4E4;
  --cream-60:rgba(255,244,228,.62);
  --cream-35:rgba(255,244,228,.35);
  --heat:linear-gradient(100deg,var(--saffron) 0%,var(--chili) 48%,var(--magenta) 100%);
  --heat-v:linear-gradient(180deg,var(--saffron),var(--chili),var(--magenta));
  --glass:rgba(255,255,255,.08);
  --line:rgba(255,255,255,.12);
  --disp:'Archivo Black','Arial Black',Impact,'Helvetica Neue',sans-serif;
  --body:'Space Grotesk','Manrope',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;
  --ease:cubic-bezier(.2,.65,.2,1);
}

*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
html,body{background:var(--ink)}
body{font-family:var(--body);color:var(--cream);-webkit-font-smoothing:antialiased}
img,svg{display:block;max-width:100%}
button{font-family:inherit;color:inherit;background:none;border:none;cursor:pointer}
input,select,textarea{font-family:inherit;font-size:16px}
a{color:inherit;text-decoration:none}
::selection{background:var(--saffron);color:var(--ink)}
:focus-visible{outline:2px solid var(--mint);outline-offset:3px;border-radius:4px}
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-track{background:var(--ink)}
::-webkit-scrollbar-thumb{background:linear-gradient(var(--saffron),var(--magenta));border-radius:99px;border:2px solid var(--ink)}

.pd-app{min-height:100vh;background:
  radial-gradient(1100px 620px at 85% -8%, rgba(176,19,90,.16), transparent 60%),
  radial-gradient(900px 560px at -10% 28%, rgba(230,59,46,.10), transparent 55%),
  var(--ink);
  color:var(--cream);font-size:17px;line-height:1.7;overflow-x:hidden}

/* —— type —— */
.disp{font-family:var(--disp);font-weight:900;text-transform:uppercase;line-height:.92;letter-spacing:-.015em}
.grad-text{background:var(--heat);-webkit-background-clip:text;background-clip:text;color:transparent}
.mint-text{color:var(--mint)}
.eyebrow{display:inline-flex;align-items:center;gap:.6em;font-size:12px;font-weight:700;letter-spacing:.32em;text-transform:uppercase;color:var(--saffron)}
.eyebrow::before{content:"";width:34px;height:1px;background:var(--heat)}
.lede{color:var(--cream-60);max-width:58ch}
.h-sec{font-size:clamp(2rem,5.4vw,4rem);margin:14px 0 18px}

/* —— surfaces —— */
.glass{background:var(--glass);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--line)}
.g-border{position:relative;background:linear-gradient(var(--ink-2),var(--ink-2)) padding-box,var(--heat) border-box;border:1px solid transparent}
.g-border-glass{position:relative;background:linear-gradient(rgba(20,14,26,.72),rgba(20,14,26,.72)) padding-box,var(--heat) border-box;border:1px solid transparent;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.card-r{border-radius:22px}

/* —— buttons —— */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font-weight:700;font-size:15px;letter-spacing:.04em;text-transform:uppercase;border-radius:999px;padding:16px 30px;transition:transform .35s var(--ease),box-shadow .35s var(--ease),background .35s,color .35s;will-change:transform;white-space:nowrap}
.btn-mint{background:var(--mint);color:var(--ink);box-shadow:0 0 0 rgba(124,255,178,0)}
.btn-mint:hover{box-shadow:0 12px 44px rgba(124,255,178,.35);transform:translateY(-2px)}
.btn-ghost{border:1px solid var(--line);color:var(--cream);background:rgba(255,255,255,.04)}
.btn-ghost:hover{border-color:var(--saffron);color:var(--saffron);transform:translateY(-2px)}
.btn-heat{background:var(--heat);color:var(--cream)}
.btn-heat:hover{box-shadow:0 12px 44px rgba(230,59,46,.4);transform:translateY(-2px)}
.btn-sm{padding:10px 18px;font-size:13px}
.btn[disabled]{opacity:.45;cursor:not-allowed;transform:none!important;box-shadow:none!important}

/* —— layout —— */
.wrap{width:min(1240px,92vw);margin:0 auto}
.section{padding:clamp(72px,9vw,130px) 0;position:relative}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,64px);align-items:center}
@media(max-width:860px){.grid2{grid-template-columns:1fr}}

/* —— reveal on scroll —— */
.rv{opacity:0;transform:translateY(30px)}
.rv.in{opacity:1;transform:none;transition:opacity .9s var(--ease),transform .9s var(--ease)}

/* —— hero —— */
.hero{min-height:100svh;display:flex;align-items:center;position:relative;overflow:hidden;padding-top:110px}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:24px;align-items:center;width:min(1300px,94vw);margin:0 auto;position:relative;z-index:3}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr;text-align:left}.hero{padding-top:130px}}
.hero-h{font-size:clamp(2.8rem,9.4vw,8.4rem);word-break:keep-all;overflow-wrap:normal;hyphens:none}
.hero-h .ln{display:block}
.hero-h .ln.mid{font-size:.34em;letter-spacing:.5em;color:var(--cream-60);margin:.55em 0 .35em;-webkit-text-fill-color:currentColor}
.word{display:inline-block;white-space:nowrap;overflow:hidden;vertical-align:bottom;padding-bottom:.06em;margin-bottom:-.06em}
.ch{display:inline-block;transform:translateY(115%);animation:chUp .9s var(--ease) forwards}
@keyframes chUp{to{transform:translateY(0)}}
.hero-sub{margin:26px 0 34px;font-size:clamp(1rem,1.4vw,1.2rem)}
.hero-ctas{display:flex;gap:16px;flex-wrap:wrap;align-items:center}
.hero-meta{display:flex;gap:26px;flex-wrap:wrap;margin-top:44px;color:var(--cream-60);font-size:14px}
.hero-meta b{color:var(--cream);font-weight:700}
.scroll-hint{position:absolute;bottom:26px;left:50%;transform:translateX(-50%);color:var(--cream-35);font-size:11px;letter-spacing:.35em;text-transform:uppercase;display:flex;flex-direction:column;align-items:center;gap:8px;z-index:3}
.scroll-hint::after{content:"";width:1px;height:44px;background:linear-gradient(var(--saffron),transparent);animation:drip 2.2s var(--ease) infinite}
@keyframes drip{0%{transform:scaleY(0);transform-origin:top}55%{transform:scaleY(1);transform-origin:top}56%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
@media(max-width:900px){.scroll-hint{display:none}}

/* —— status badge —— */
.status{display:inline-flex;align-items:center;gap:9px;padding:9px 16px;border-radius:999px;font-size:13px;font-weight:600;letter-spacing:.06em}
.status .dot{width:8px;height:8px;border-radius:99px;background:var(--mint);box-shadow:0 0 12px var(--mint);animation:pulse 1.8s ease-in-out infinite}
.status.closed .dot{background:var(--chili);box-shadow:0 0 12px var(--chili);animation:none}
@keyframes pulse{50%{opacity:.45}}

/* —— the pizza (signature element) —— */
.pizza-stage{position:relative;display:grid;place-items:center;min-height:min(56vw,600px)}
@media(max-width:900px){.pizza-stage{min-height:88vw;margin-top:10px}}
.pizza-tilt{position:relative;transform-style:preserve-3d;animation:floatY 7s ease-in-out infinite alternate;will-change:transform}
@keyframes floatY{from{translate:0 -10px}to{translate:0 12px}}
.pizza-3d{transform:rotateX(56deg) rotateZ(-8deg);transform-style:preserve-3d}
.pz-plate{position:relative;width:min(44vw,520px);aspect-ratio:1;border-radius:50%;animation:spinZ 70s linear infinite;
  background:
   radial-gradient(circle at 40% 36%, rgba(255,255,255,.24), transparent 34%),
   repeating-conic-gradient(from 0deg, rgba(0,0,0,.05) 0deg 6deg, transparent 6deg 12deg),
   radial-gradient(circle at 50% 50%, #F8D687 0%, #F2BC5D 40%, #EBAB49 56%, #E19238 66%, #C56A20 71%, #A44A1B 76%, #7E3113 84%, #5F2410 92%, #4A1B0C 100%);
  box-shadow:0 0 0 2px rgba(255,158,27,.25), 0 40px 90px rgba(0,0,0,.55), inset 0 -14px 40px rgba(90,30,8,.5)}
@media(max-width:900px){.pz-plate{width:min(78vw,420px)}}
@keyframes spinZ{to{transform:rotate(360deg)}}
.pz-top{position:absolute;border-radius:6px;transform:translate(-50%,-50%)}
.pz-top.tk{width:9%;height:9%;background:linear-gradient(145deg,#E0512F,#8F2413);border-radius:26% 40% 32% 44%;box-shadow:inset -3px -4px 6px rgba(40,5,0,.6),inset 2px 2px 4px rgba(255,180,90,.5)}
.pz-top.pn{width:8%;height:8%;background:linear-gradient(145deg,#FBEFD3,#E8C687);border-radius:18%;box-shadow:inset -2px -3px 5px rgba(150,90,20,.55),0 0 6px rgba(255,158,27,.3)}
.pz-top.gp{width:10%;height:3.4%;background:linear-gradient(90deg,#58C98A,#2F8A57);border-radius:99px;box-shadow:inset 0 -2px 3px rgba(0,60,25,.5)}
.pz-top.on{width:9%;height:9%;background:transparent;border:2.5px solid rgba(200,107,166,.85);border-radius:50%;border-bottom-color:transparent;border-left-color:transparent}
.pz-top.cl{width:2.4%;height:2.4%;background:#6FDB9B;border-radius:99px;opacity:.9}
.pz-top.ch{width:6%;height:6%;background:radial-gradient(circle,rgba(30,8,2,.55),transparent 70%);border-radius:50%;filter:blur(1px)}
.pz-shadow{position:absolute;left:50%;bottom:-9%;transform:translateX(-50%);width:78%;height:14%;border-radius:50%;background:radial-gradient(ellipse at center, rgba(176,19,90,.5), rgba(230,59,46,.25) 45%, transparent 72%);filter:blur(18px)}
.pz-glow{position:absolute;inset:-12%;border-radius:50%;background:radial-gradient(circle at 50% 62%, rgba(255,158,27,.16), transparent 58%);pointer-events:none}
.pz-steam{position:absolute;left:50%;bottom:52%;width:60px;height:150px;pointer-events:none;
  background:radial-gradient(ellipse at 50% 100%, rgba(255,244,228,.32), transparent 70%);
  filter:blur(10px);opacity:0;animation:steam 4.6s ease-in-out infinite}
.pz-steam.s2{animation-delay:1.6s;margin-left:-70px;height:120px}
.pz-steam.s3{animation-delay:3.1s;margin-left:60px;height:135px}
@keyframes steam{0%{transform:translateY(20px) scaleX(.7);opacity:0}30%{opacity:.85}100%{transform:translateY(-130px) scaleX(1.5) skewX(8deg);opacity:0}}
.ember-canvas{position:absolute;inset:0;z-index:1;pointer-events:none}

/* —— marquee —— */
.marquee{overflow:hidden;white-space:nowrap;position:relative}
.marquee-track{display:inline-flex;gap:0;animation:mq 28s linear infinite;will-change:transform}
.marquee:hover .marquee-track{animation-play-state:paused}
@keyframes mq{to{transform:translateX(-50%)}}
.mq-heat{background:var(--heat);color:var(--ink);padding:14px 0;font-family:var(--disp);font-size:clamp(15px,2vw,22px);text-transform:uppercase;letter-spacing:.08em;box-shadow:0 20px 60px rgba(230,59,46,.25)}
.mq-mint{background:var(--ink-2);border-top:1px solid var(--line);border-bottom:1px solid var(--line);color:var(--mint);padding:12px 0;font-weight:700;font-size:14px;letter-spacing:.22em;text-transform:uppercase}
.mq-item{padding:0 26px;display:inline-flex;align-items:center;gap:22px}

/* —— tiles / cards —— */
.tiles{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
@media(max-width:1020px){.tiles{grid-template-columns:repeat(3,1fr)}}
@media(max-width:560px){.tiles{grid-template-columns:repeat(2,1fr)}}
.tile{position:relative;border-radius:18px;padding:26px 18px 22px;background:var(--ink-2);border:1px solid var(--line);overflow:hidden;transition:transform .4s var(--ease),border-color .4s;text-align:left;display:block;width:100%}
.tile:hover{transform:translateY(-6px);border-color:transparent}
.tile::before{content:"";position:absolute;inset:0;background:var(--heat);opacity:0;transition:opacity .4s}
.tile:hover::before{opacity:.14}
.tile .t-ic{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:rgba(255,158,27,.12);color:var(--saffron);margin-bottom:16px;transition:.4s}
.tile:hover .t-ic{background:var(--mint);color:var(--ink)}
.tile b{font-family:var(--disp);font-size:15px;letter-spacing:.04em;text-transform:uppercase;display:block}
.tile span{font-size:12.5px;color:var(--cream-60)}

.mcard{position:relative;border-radius:20px;background:var(--ink-2);border:1px solid var(--line);overflow:hidden;transition:transform .18s ease-out,border-color .3s;transform-style:preserve-3d;will-change:transform}
.mcard::after{content:"";position:absolute;inset:0;border-radius:20px;padding:1px;background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(255,158,27,.75), rgba(176,19,90,.35) 45%, transparent 70%);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0;transition:opacity .35s;pointer-events:none}
.mcard:hover::after{opacity:1}
.mcard-body{padding:18px 20px 20px}
.mcard h4{font-family:var(--disp);font-size:17px;letter-spacing:.02em;text-transform:uppercase;line-height:1.15}
.mcard .desc{font-size:13.5px;color:var(--cream-60);line-height:1.55;margin:8px 0 14px;min-height:42px}
.badges{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}
.veg-b,.nv-b{display:inline-grid;place-items:center;width:17px;height:17px;border-radius:4px;border:1.5px solid}
.veg-b{border-color:var(--mint)}.veg-b i{width:7px;height:7px;border-radius:99px;background:var(--mint)}
.nv-b{border-color:var(--chili)}.nv-b i{width:0;height:0;border-left:4.5px solid transparent;border-right:4.5px solid transparent;border-bottom:8px solid var(--chili)}
.chip-tag{font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;padding:4px 10px;border-radius:99px;background:rgba(255,158,27,.14);color:var(--saffron)}
.spice{display:inline-flex;gap:3px;align-items:center}
.spice svg{opacity:.22}
.spice svg.on{opacity:1;color:var(--chili);filter:drop-shadow(0 0 5px rgba(230,59,46,.6))}

.size-row{display:flex;gap:8px;margin:4px 0 14px;flex-wrap:wrap}
.size-c{padding:7px 13px;border-radius:99px;border:1px solid var(--line);font-size:12.5px;font-weight:600;color:var(--cream-60);transition:.25s}
.size-c.on{background:var(--cream);color:var(--ink);border-color:var(--cream)}
.qty{display:inline-flex;align-items:center;gap:2px;border:1px solid var(--line);border-radius:99px;overflow:hidden}
.qty button{width:34px;height:34px;display:grid;place-items:center;color:var(--cream-60);transition:.2s}
.qty button:hover{color:var(--mint);background:rgba(124,255,178,.08)}
.qty b{min-width:26px;text-align:center;font-size:14px}
.price-x{font-family:var(--disp);font-size:19px;color:var(--cream)}
.add-btn{display:inline-flex;align-items:center;gap:8px;background:var(--mint);color:var(--ink);font-weight:800;font-size:13px;letter-spacing:.05em;text-transform:uppercase;padding:11px 18px;border-radius:99px;transition:.3s var(--ease)}
.add-btn:hover{box-shadow:0 8px 30px rgba(124,255,178,.4);transform:translateY(-2px)}

/* —— dish visual —— */
.dish{position:relative;aspect-ratio:16/10;display:grid;place-items:center;overflow:hidden;
  background:radial-gradient(120% 130% at 50% 118%, var(--da,rgba(255,158,27,.34)), transparent 62%),
             radial-gradient(90% 90% at 82% -10%, var(--db,rgba(176,19,90,.30)), transparent 60%),
             var(--ink-3)}
.dish svg{width:52%;max-width:190px;filter:drop-shadow(0 18px 30px rgba(0,0,0,.5));transition:transform .5s var(--ease)}
.mcard:hover .dish svg{transform:scale(1.07) rotate(-3deg)}
.dish::after{content:"";position:absolute;left:50%;bottom:8%;transform:translateX(-50%);width:52%;height:10px;border-radius:50%;background:rgba(0,0,0,.45);filter:blur(8px)}

/* —— filters —— */
.f-row{display:flex;gap:10px;flex-wrap:wrap}
.f-pill{padding:11px 20px;border-radius:999px;border:1px solid var(--line);font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--cream-60);transition:.3s var(--ease)}
.f-pill:hover{color:var(--cream);border-color:var(--saffron)}
.f-pill.on{background:var(--heat);color:var(--cream);border-color:transparent;box-shadow:0 8px 30px rgba(230,59,46,.3)}
.m-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:34px}
@media(max-width:1000px){.m-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:620px){.m-grid{grid-template-columns:1fr}}
.pop-in{animation:popIn .55s var(--ease) both}
@keyframes popIn{from{opacity:0;transform:translateY(22px) scale(.97)}to{opacity:1;transform:none}}

/* —— tabs —— */
.tab-row{display:inline-flex;gap:6px;padding:6px;border-radius:999px;background:var(--ink-2);border:1px solid var(--line)}
.tab{padding:10px 22px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--cream-60);transition:.3s}
.tab.on{background:var(--cream);color:var(--ink)}

/* —— deal —— */
.deal-box{border-radius:26px;padding:clamp(28px,4vw,56px);position:relative;overflow:hidden}
.code-chip{display:inline-flex;align-items:center;gap:14px;border:1.5px dashed var(--mint);border-radius:16px;padding:16px 22px;background:rgba(124,255,178,.06)}
.code-chip code{font-family:var(--disp);font-size:clamp(1.5rem,3.4vw,2.6rem);letter-spacing:.14em;color:var(--mint)}

/* —— feature panels —— */
.feat{display:grid;grid-template-columns:1.15fr .85fr;gap:18px}
@media(max-width:860px){.feat{grid-template-columns:1fr}}
.f-panel{border-radius:26px;padding:clamp(26px,3.4vw,48px);position:relative;overflow:hidden;min-height:320px;display:flex;flex-direction:column;justify-content:flex-end;gap:12px}
.f-panel h3{font-size:clamp(1.6rem,3vw,2.6rem)}
.blob{position:absolute;border-radius:50%;filter:blur(46px);opacity:.85;pointer-events:none}

/* —— stats —— */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;text-align:center}
@media(max-width:760px){.stats{grid-template-columns:repeat(2,1fr)}}
.stat{padding:34px 12px;border-radius:20px}
.stat b{font-family:var(--disp);font-size:clamp(2rem,4.6vw,3.4rem);display:block;line-height:1}
.stat span{font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:var(--cream-60);margin-top:10px;display:block}

/* —— testimonials —— */
.tst-view{overflow:hidden;border-radius:24px}
.tst-track{display:flex;transition:transform .7s var(--ease)}
.tst{min-width:100%;padding:clamp(28px,4vw,54px)}
.tst p{font-size:clamp(1.15rem,2.2vw,1.7rem);line-height:1.5;font-weight:500;max-width:34ch}
.tst-nav{display:flex;gap:10px;align-items:center}
.tst-btn{width:46px;height:46px;border-radius:99px;border:1px solid var(--line);display:grid;place-items:center;transition:.3s}
.tst-btn:hover{border-color:var(--mint);color:var(--mint)}
.dots{display:flex;gap:8px}
.dots i{width:8px;height:8px;border-radius:99px;background:var(--cream-35);transition:.3s;cursor:pointer}
.dots i.on{background:var(--mint);width:24px}

/* —— locations —— */
.loc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,460px));gap:22px;justify-content:center}
@media(max-width:900px){.loc-grid{grid-template-columns:1fr}}
.loc-card{border-radius:22px;overflow:hidden;display:flex;flex-direction:column}
.loc-map{height:150px;position:relative;background:
  radial-gradient(circle at 68% 40%, rgba(124,255,178,.25), transparent 32%),
  repeating-linear-gradient(0deg,transparent 0 34px, rgba(255,255,255,.05) 34px 35px),
  repeating-linear-gradient(90deg,transparent 0 34px, rgba(255,255,255,.05) 34px 35px),
  linear-gradient(140deg,var(--ink-3),var(--ink-2))}
.loc-map .pin{position:absolute;left:68%;top:40%;transform:translate(-50%,-100%);color:var(--mint);filter:drop-shadow(0 6px 14px rgba(124,255,178,.5));animation:bob 2.6s ease-in-out infinite}
@keyframes bob{50%{transform:translate(-50%,-118%)}}
.loc-map .street{position:absolute;height:3px;background:linear-gradient(90deg,transparent,rgba(255,158,27,.5),transparent);left:0;right:0}
.loc-body{padding:22px;display:flex;flex-direction:column;gap:12px;flex:1}
.loc-links{display:flex;gap:10px;flex-wrap:wrap;margin-top:auto}
.pill-link{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:600;padding:9px 15px;border-radius:99px;border:1px solid var(--line);transition:.3s}
.pill-link:hover{border-color:var(--mint);color:var(--mint)}

/* —— insta strip —— */
.ig-strip{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:14px;-webkit-overflow-scrolling:touch}
.ig-tile{scroll-snap-align:start;min-width:220px;aspect-ratio:1;border-radius:18px;position:relative;overflow:hidden;display:grid;place-items:center;transition:transform .4s var(--ease)}
.ig-tile:hover{transform:translateY(-6px)}
.ig-tile svg{width:44%;opacity:.9}
.ig-tile .ig-ov{position:absolute;inset:0;display:grid;place-items:center;background:rgba(10,10,15,.55);opacity:0;transition:.35s;color:var(--mint);font-weight:700;letter-spacing:.1em;font-size:13px}
.ig-tile:hover .ig-ov{opacity:1}

/* —— nav —— */
.nav{position:fixed;top:0;left:0;right:0;z-index:90;transition:background .4s,border-color .4s,padding .4s}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px 0;transition:padding .4s var(--ease)}
.nav.scrolled{background:rgba(10,10,15,.74);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-bottom:1px solid var(--line)}
.nav.scrolled .nav-in{padding:13px 0}
.logo{display:flex;align-items:center;gap:11px;font-family:var(--disp);font-size:19px;letter-spacing:.03em;text-transform:uppercase}
.logo .flame{width:38px;height:38px;border-radius:11px;background:var(--heat);display:grid;place-items:center;color:var(--cream);box-shadow:0 6px 22px rgba(230,59,46,.45)}
.logo .desi{background:var(--heat);-webkit-background-clip:text;background-clip:text;color:transparent}
.nav-links{display:flex;gap:4px}
@media(max-width:900px){.nav-links{display:none}}
.nav-a{padding:10px 15px;font-size:13.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--cream-60);border-radius:99px;transition:.3s;position:relative}
.nav-a:hover{color:var(--cream)}
.nav-a.on{color:var(--mint)}
.nav-right{display:flex;align-items:center;gap:10px}
.cart-btn{position:relative;width:46px;height:46px;border-radius:99px;display:grid;place-items:center;border:1px solid var(--line);transition:.3s}
.cart-btn:hover{border-color:var(--mint);color:var(--mint)}
.cart-n{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;border-radius:99px;background:var(--chili);color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;padding:0 5px}
.cart-n.bump{animation:bump .5s var(--ease)}
@keyframes bump{35%{transform:scale(1.5)}}
.burger{display:none;width:46px;height:46px;border-radius:99px;border:1px solid var(--line);place-items:center}
@media(max-width:900px){.burger{display:grid}}

/* —— mobile full-screen menu —— */
.mmenu{position:fixed;inset:0;z-index:95;background:rgba(10,10,15,.92);backdrop-filter:blur(22px);display:flex;flex-direction:column;justify-content:center;padding:0 8vw;transform:translateY(-100%);transition:transform .6s var(--ease)}
.mmenu.open{transform:none}
.mmenu .mm-a{font-family:var(--disp);font-size:clamp(2.2rem,9vw,3.6rem);text-transform:uppercase;color:var(--cream);padding:10px 0;text-align:left;opacity:0;transform:translateY(24px);transition:.5s var(--ease)}
.mmenu.open .mm-a{opacity:1;transform:none}
.mmenu .mm-a:hover{color:var(--saffron)}
.mm-x{position:absolute;top:22px;right:6vw}

/* —— drawer —— */
.backdrop{position:fixed;inset:0;background:rgba(5,4,8,.66);backdrop-filter:blur(4px);z-index:96;opacity:0;pointer-events:none;transition:opacity .4s}
.backdrop.on{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(460px,100vw);z-index:97;background:var(--ink-2);border-left:1px solid var(--line);transform:translateX(102%);transition:transform .55s var(--ease);display:flex;flex-direction:column}
.drawer.open{transform:none}
.dr-head{display:flex;align-items:center;justify-content:space-between;padding:20px 24px;border-bottom:1px solid var(--line)}
.dr-body{flex:1;overflow-y:auto;padding:20px 24px}
.dr-foot{padding:18px 24px 24px;border-top:1px solid var(--line);background:rgba(10,10,15,.5)}
.ci{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.07)}
.ci-th{width:58px;height:58px;border-radius:14px;flex:none;display:grid;place-items:center;background:var(--ink-3)}
.ci-th svg{width:60%}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;border-radius:14px;background:var(--ink-3);border:1px solid var(--line)}
.seg button{padding:11px;border-radius:10px;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--cream-60);display:flex;align-items:center;justify-content:center;gap:8px;transition:.3s}
.seg button.on{background:var(--cream);color:var(--ink)}
.loc-pick{display:grid;gap:8px}
.loc-pick button{text-align:left;padding:12px 14px;border-radius:12px;border:1px solid var(--line);font-size:13.5px;transition:.25s;display:flex;justify-content:space-between;align-items:center;gap:10px}
.loc-pick button.on{border-color:var(--mint);background:rgba(124,255,178,.07)}
.promo-row{display:flex;gap:8px}
.promo-row input{flex:1;background:var(--ink-3);border:1px solid var(--line);border-radius:12px;padding:12px 14px;color:var(--cream);text-transform:uppercase;letter-spacing:.1em}
.tot-row{display:flex;justify-content:space-between;font-size:14px;color:var(--cream-60);padding:4px 0}
.tot-row.big{font-size:18px;color:var(--cream);font-weight:700;padding-top:10px}
.free-line{color:var(--mint)}
.strike{text-decoration:line-through;opacity:.55;margin-right:8px}

/* —— forms —— */
.fld{display:flex;flex-direction:column;gap:7px;margin-bottom:16px}
.fld label{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--cream-60)}
.fld input,.fld select,.fld textarea{background:var(--ink-3);border:1px solid var(--line);border-radius:13px;padding:14px 16px;color:var(--cream);transition:border .3s}
.fld input:focus,.fld textarea:focus,.fld select:focus{border-color:var(--saffron);outline:none}
.fld.err input,.fld.err textarea{border-color:var(--chili)}
.f-err{display:flex;align-items:center;gap:6px;color:var(--chili);font-size:12.5px}
.form-2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
@media(max-width:560px){.form-2{grid-template-columns:1fr}}

/* —— dividers —— */
.divider{display:flex;align-items:center;width:100%;height:70px;margin:-1px 0}
.divider-line{display:block;width:100%;height:2px;background:linear-gradient(90deg,transparent,#FF9E1B 16%,#E63B2E 50%,#B0135A 84%,transparent)}

/* —— flame wipe —— */
.wipe{position:fixed;inset:0;z-index:200;pointer-events:none;background:var(--heat-v);transform:translateY(101%)}
.wipe::before{content:"";position:absolute;top:-58px;left:0;right:0;height:60px;background:inherit;
  -webkit-mask:radial-gradient(30px 60px at 50% 100%, #000 98%, transparent) 0 0/76px 60px repeat-x;
  mask:radial-gradient(30px 60px at 50% 100%, #000 98%, transparent) 0 0/76px 60px repeat-x}
.wipe.cover{animation:wCover .5s var(--ease) forwards}
.wipe.reveal{animation:wReveal .55s var(--ease) forwards}
@keyframes wCover{from{transform:translateY(101%)}to{transform:translateY(0)}}
@keyframes wReveal{from{transform:translateY(0)}to{transform:translateY(-102%)}}
.wipe .w-logo{position:absolute;inset:0;display:grid;place-items:center;color:var(--cream);opacity:0;animation:wLogo 1s .05s ease forwards}
@keyframes wLogo{20%,70%{opacity:1}100%{opacity:0}}

/* —— cursor —— */
.cursor{position:fixed;left:0;top:0;z-index:300;width:18px;height:18px;border:1.5px solid var(--mint);border-radius:99px;pointer-events:none;transform:translate(-50%,-50%);display:grid;place-items:center;font-size:0;font-weight:800;letter-spacing:.08em;color:var(--ink);transition:width .3s var(--ease),height .3s var(--ease),background .3s,font-size .2s;mix-blend-mode:normal}
.cursor.order{width:66px;height:66px;background:var(--mint);border-color:var(--mint);font-size:11px}
@media(pointer:coarse){.cursor{display:none}}

/* —— progress rail —— */
.rail{position:fixed;right:26px;top:50%;transform:translateY(-50%);z-index:60;display:flex;flex-direction:column;gap:14px}
@media(max-width:1100px){.rail{display:none}}
.rail button{width:9px;height:9px;border-radius:99px;background:var(--cream-35);transition:.35s;position:relative}
.rail button.on{background:var(--mint);box-shadow:0 0 12px var(--mint);height:26px}
.rail button:hover::after{content:attr(data-l);position:absolute;right:20px;top:50%;transform:translateY(-50%);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--cream);background:var(--ink-2);border:1px solid var(--line);padding:5px 10px;border-radius:8px;white-space:nowrap}

/* —— mobile order bar —— */
.mbar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:85;display:none;gap:10px;padding:10px;border-radius:18px;background:rgba(18,13,24,.9);backdrop-filter:blur(16px);border:1px solid var(--line);box-shadow:0 16px 50px rgba(0,0,0,.5)}
@media(max-width:760px){.mbar{display:flex}}
.mbar .btn{flex:1;padding:14px 10px;font-size:13px}

/* —— toast —— */
.toast{position:fixed;left:50%;bottom:92px;transform:translate(-50%,20px);z-index:150;background:var(--mint);color:var(--ink);font-weight:800;font-size:14px;padding:13px 22px;border-radius:99px;display:flex;align-items:center;gap:9px;opacity:0;pointer-events:none;transition:.4s var(--ease);box-shadow:0 14px 44px rgba(124,255,178,.35)}
.toast.on{opacity:1;transform:translate(-50%,0)}
@media(min-width:761px){.toast{bottom:34px}}

/* —— timeline —— */
.tl{position:relative;padding-left:34px}
.tl::before{content:"";position:absolute;left:8px;top:6px;bottom:6px;width:2px;background:linear-gradient(var(--saffron),var(--magenta))}
.tl-i{position:relative;padding:0 0 34px}
.tl-i::before{content:"";position:absolute;left:-31px;top:7px;width:12px;height:12px;border-radius:99px;background:var(--ink);border:2.5px solid var(--saffron);box-shadow:0 0 14px rgba(255,158,27,.6)}
.tl-i b{font-family:var(--disp);color:var(--saffron);font-size:14px;letter-spacing:.2em}
.tl-i h4{font-size:19px;margin:6px 0 4px}
.tl-i p{color:var(--cream-60);font-size:14.5px}

/* —— footer —— */
.foot{border-top:1px solid var(--line);background:linear-gradient(180deg,transparent,rgba(176,19,90,.07));padding:70px 0 120px}
@media(min-width:761px){.foot{padding-bottom:44px}}
.foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.3fr;gap:34px}
@media(max-width:900px){.foot-grid{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.foot-grid{grid-template-columns:1fr}}
.foot h5{font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--cream-60);margin-bottom:18px}
.foot-l{display:block;padding:6px 0;color:var(--cream-60);font-size:14.5px;transition:.25s;text-align:left}
.foot-l:hover{color:var(--mint);transform:translateX(4px)}
.soc{display:flex;gap:10px;margin-top:18px}
.soc a{width:42px;height:42px;border-radius:99px;border:1px solid var(--line);display:grid;place-items:center;transition:.3s}
.soc a:hover{border-color:var(--mint);color:var(--mint);transform:translateY(-3px)}

/* —— modal —— */
.modal{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:20px}
.modal-c{width:min(620px,100%);max-height:82vh;overflow-y:auto;border-radius:22px;padding:30px;position:relative}
.modal-c h4{font-family:var(--disp);text-transform:uppercase;font-size:22px;margin-bottom:16px}
.modal-c h6{color:var(--saffron);font-size:14px;margin:18px 0 6px}
.modal-c p{font-size:14.5px;color:var(--cream-60)}

/* —— confirmation —— */
.conf{display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding:30px 0}
.conf .ok{width:82px;height:82px;border-radius:99px;background:rgba(124,255,178,.12);border:1.5px solid var(--mint);display:grid;place-items:center;color:var(--mint);animation:okPop .7s var(--ease)}
@keyframes okPop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1)}}
.ord-n{font-family:var(--disp);font-size:26px;letter-spacing:.1em;color:var(--mint)}

/* —— reduced motion —— */
/* —— photo layer (Foto) —— */
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .8s var(--ease),transform .6s var(--ease)}
.dish .tint{position:absolute;inset:0;background:linear-gradient(185deg,rgba(10,10,15,.04) 50%,rgba(10,10,15,.5));pointer-events:none}
.mcard:hover .dish .ph{transform:scale(1.06)}
.pz-photo{position:absolute;inset:0;width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:2;transition:opacity .3s ease}
.pz-ring{position:absolute;inset:0;border-radius:50%;z-index:3;box-shadow:inset 0 -20px 48px rgba(55,18,4,.6),inset 0 0 0 2px rgba(255,158,27,.3),inset 0 10px 30px rgba(255,220,160,.16);pointer-events:none}
.f-panel > *{position:relative;z-index:2}
.f-panel .ph{position:absolute;z-index:0}
.f-panel .f-ov{position:absolute;inset:0;z-index:1;background:linear-gradient(12deg,rgba(10,10,15,.9) 32%,rgba(10,10,15,.32) 78%)}
.f-panel .blob{z-index:0}
.loc-map .ph{z-index:0}
.loc-map .lm-ov{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(10,10,15,.12),rgba(18,13,24,.66))}
.loc-map .pin{z-index:2}
.ig-tile .ig-ov{z-index:2}
.ci-th{position:relative;overflow:hidden}
.dlv-row{display:flex;gap:10px;flex-wrap:wrap}
.dlv-btn{display:inline-flex;align-items:center;gap:8px;padding:11px 16px;border:1px solid var(--line);border-radius:99px;font-size:13px;font-weight:700;letter-spacing:.04em;color:var(--cream);transition:.3s var(--ease)}
.dlv-btn:hover{border-color:var(--saffron);transform:translateY(-2px);background:rgba(255,158,27,.07)}
.dlv-dot{width:9px;height:9px;border-radius:50%;display:inline-block;flex:none}
.logo-img{display:block;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(255,158,27,.35),0 4px 14px rgba(0,0,0,.4);background:var(--ink-2)}

/* —— mobile optimization —— */
html{-webkit-text-size-adjust:100%}
body{overflow-x:clip}
button,a{-webkit-tap-highlight-color:transparent;touch-action:manipulation}
input,select,textarea{font-size:16px} /* prevents iOS auto-zoom on focus */
.drawer{padding-bottom:env(safe-area-inset-bottom,0px)}
.mmenu{padding-bottom:env(safe-area-inset-bottom,0px)}
@media(pointer:coarse){
  .qty button{width:42px;height:42px}
  .qty b{min-width:30px}
}
@media(max-width:760px){
  .glass{backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}
  .mmenu{backdrop-filter:blur(14px)}
  .foot{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))}
  .modal{padding:12px}
  .modal-c{max-height:88svh;padding:24px 18px}
}
.nav-order{display:inline-flex}
@media(max-width:760px){
  /* bottom bar already has Order — free the top bar so logo, cart & menu never collide */
  .nav-order{display:none}
  .nav-in{gap:12px}
}
@media(max-width:430px){
  .hero-h{font-size:clamp(2.1rem,10vw,2.6rem)} /* "PIZZA, REBORN" stays on one line on phones */
  .wrap{width:94vw}
  .logo{font-size:16px;gap:8px}
  .logo .logo-img{width:30px;height:30px}
  .cart-btn,.burger{width:42px;height:42px}
}

@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}
  html{scroll-behavior:auto}
  .rv{opacity:1!important;transform:none!important}
  .ch{transform:none!important;animation:none!important}
  .marquee-track{animation:none!important}
  .pizza-tilt,.pz-plate{animation:none!important}
}
`;
/* ============================================================
   HOOKS & PRIMITIVES
   ============================================================ */
function useReducedMotion() {
    const [reduced, setReduced] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const fn = () => setReduced(mq.matches);
        fn();
        mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn);
        return () => { mq.removeEventListener ? mq.removeEventListener("change", fn) : mq.removeListener(fn); };
    }, []);
    return reduced;
}
function useFinePointer() {
    const [fine, setFine] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia("(pointer: fine)");
        const fn = () => setFine(mq.matches);
        fn();
        mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn);
        return () => { mq.removeEventListener ? mq.removeEventListener("change", fn) : mq.removeListener(fn); };
    }, []);
    return fine;
}
/* Scroll-triggered reveal */
function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
        } }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return (React.createElement(Tag, { ref: ref, className: "rv " + (inView ? "in " : "") + className, style: { transitionDelay: inView ? delay + "ms" : "0ms" }, ...rest }, children));
}
/* Animated counter */
function Counter({ to, decimals = 0, suffix = "", duration = 1500 }) {
    const ref = useRef(null);
    const [val, setVal] = useState(0);
    const reduced = useReducedMotion();
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        if (reduced) {
            setVal(to);
            return;
        }
        let raf;
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting)
                return;
            io.disconnect();
            const t0 = performance.now();
            const tick = (t) => {
                const p = Math.min(1, (t - t0) / duration);
                const eased = 1 - Math.pow(1 - p, 3);
                setVal(to * eased);
                if (p < 1)
                    raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        }, { threshold: 0.5 });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(raf); };
    }, [to, duration, reduced]);
    return React.createElement("span", { ref: ref },
        val.toFixed(decimals),
        suffix);
}
/* Magnetic button wrapper */
function Magnetic({ children, strength = 0.35, className = "" }) {
    const ref = useRef(null);
    const fine = useFinePointer();
    const reduced = useReducedMotion();
    const onMove = (e) => {
        if (!fine || reduced)
            return;
        const el = ref.current;
        if (!el)
            return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * strength;
        const y = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const onLeave = () => {
        const el = ref.current;
        if (!el)
            return;
        el.style.transform = "translate(0,0)";
    };
    return (React.createElement("div", { ref: ref, onMouseMove: onMove, onMouseLeave: onLeave, className: className, style: { display: "inline-block", transition: "transform .45s cubic-bezier(.2,.65,.2,1)", willChange: "transform" } }, children));
}
/* Split-letter kinetic text */
function SplitText({ text, baseDelay = 0, step = 34 }) {
    const words = text.split(" ");
    let i = 0;
    return (React.createElement(React.Fragment, null,
        words.map((w, wi) => (React.createElement(React.Fragment, { key: wi },
            React.createElement("span", { className: "word", "aria-hidden": "true" }, w.split("").map((c, ci) => {
                const d = baseDelay + i++ * step;
                return React.createElement("span", { key: ci, className: "ch", style: { animationDelay: d + "ms" } }, c);
            })),
            wi < words.length - 1 ? " " : null))),
        React.createElement("span", { style: { position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" } }, text)));
}
/* Infinite marquee */
function Marquee({ items, className = "", speed = 28 }) {
    const half = (React.createElement(React.Fragment, null, items.map((it, i) => (React.createElement("span", { className: "mq-item", key: i },
        it,
        React.createElement(Flame, { size: 15, "aria-hidden": "true" }))))));
    return (React.createElement("div", { className: "marquee " + className, "aria-hidden": "true" },
        React.createElement("div", { className: "marquee-track", style: { animationDuration: speed + "s" } },
            half,
            half)));
}
/* Spice indicator: 1–3 chilis */
function SpiceMeter({ level, size = 13 }) {
    if (!level)
        return null;
    return (React.createElement("span", { className: "spice", title: `Spice level ${level}/3`, "aria-label": `Spice level ${level} of 3` }, [1, 2, 3].map((n) => React.createElement(Flame, { key: n, size: size, className: n <= level ? "on" : "", "aria-hidden": "true" }))));
}
function VegBadge({ veg }) {
    return veg
        ? React.createElement("span", { className: "veg-b", title: "Vegetarian", "aria-label": "Vegetarian" },
            React.createElement("i", null))
        : React.createElement("span", { className: "nv-b", title: "Non-veg", "aria-label": "Non-vegetarian" },
            React.createElement("i", null));
}
/* Smart photo: lazy, fades in, and walks a fallback chain (srcs) on load failure.
   When every source fails it removes itself so the art-directed SVG underneath
   takes over — a broken image is impossible. */
function Foto({ src, srcs, alt = "", className = "ph", style, priority = false }) {
    const list = useMemo(() => {
        const raw = srcs || src;
        return !raw ? [] : Array.isArray(raw) ? raw : [raw];
    }, [src, srcs]);
    const [idx, setIdx] = useState(0);
    const [loaded, setLoaded] = useState(false);
    if (idx >= list.length)
        return null;
    return (React.createElement("img", { src: list[idx], alt: alt, loading: priority ? "eager" : "lazy", decoding: "async", ...(priority ? { fetchpriority: "high" } : {}), className: className, style: { ...style, opacity: loaded ? 1 : 0 }, onError: () => { setLoaded(false); setIdx(idx + 1); }, onLoad: () => setLoaded(true) }));
}
/* Real Pizza Desi logo with graceful fallback to the flame mark */
function BrandLogo({ size = 34 }) {
    const [ok, setOk] = useState(true);
    if (!ok)
        return React.createElement("span", { className: "flame" },
            React.createElement(Flame, { size: 20, "aria-hidden": "true" }));
    return (React.createElement("img", { src: BRAND.logo, alt: "", "aria-hidden": "true", width: size, height: size, className: "logo-img", onError: () => setOk(false) }));
}
/* Art-directed dish visuals — pure SVG, gradient-lit (no broken images ever) */
const DISH_PALETTES = {
    fusion: ["rgba(255,158,27,.4)", "rgba(230,59,46,.34)"],
    classic: ["rgba(230,59,46,.36)", "rgba(176,19,90,.32)"],
    vegpizza: ["rgba(124,255,178,.26)", "rgba(255,158,27,.3)"],
    burgers: ["rgba(255,158,27,.38)", "rgba(176,19,90,.3)"],
    chicken: ["rgba(230,59,46,.42)", "rgba(255,158,27,.3)"],
    sides: ["rgba(255,158,27,.34)", "rgba(124,255,178,.2)"],
    drinks: ["rgba(255,158,27,.4)", "rgba(124,255,178,.26)"],
    desserts: ["rgba(176,19,90,.36)", "rgba(255,158,27,.3)"],
};
function DishGlyph({ cat, uid }) {
    const g = (n) => `pd-${uid}-${n}`;
    const defs = (React.createElement("defs", null,
        React.createElement("linearGradient", { id: g("a"), x1: "0", y1: "0", x2: "1", y2: "1" },
            React.createElement("stop", { offset: "0", stopColor: "#FF9E1B" }),
            React.createElement("stop", { offset: "1", stopColor: "#E63B2E" })),
        React.createElement("linearGradient", { id: g("b"), x1: "0", y1: "0", x2: "0", y2: "1" },
            React.createElement("stop", { offset: "0", stopColor: "#F8D687" }),
            React.createElement("stop", { offset: "1", stopColor: "#E19238" })),
        React.createElement("linearGradient", { id: g("m"), x1: "0", y1: "0", x2: "0", y2: "1" },
            React.createElement("stop", { offset: "0", stopColor: "#FFC24A" }),
            React.createElement("stop", { offset: "1", stopColor: "#FF8A00" }))));
    if (cat === "fusion" || cat === "classic" || cat === "vegpizza") {
        return (React.createElement("svg", { viewBox: "0 0 120 120", role: "img", "aria-hidden": "true" },
            defs,
            React.createElement("circle", { cx: "60", cy: "60", r: "47", fill: "#8A3A16" }),
            React.createElement("circle", { cx: "60", cy: "60", r: "47", fill: "none", stroke: `url(#${g("a")})`, strokeOpacity: ".55", strokeWidth: "2.5" }),
            React.createElement("circle", { cx: "60", cy: "60", r: "39", fill: `url(#${g("b")})` }),
            [[46, 44], [74, 40], [60, 64], [42, 72], [78, 70]].map(([x, y], i) => (React.createElement("circle", { key: i, cx: x, cy: y, r: "7.2", fill: `url(#${g("a")})`, stroke: "#7E1F10", strokeWidth: "1.4" }))),
            React.createElement("path", { d: "M52 84 q6 -5 12 0", stroke: "#3E9C64", strokeWidth: "3.4", fill: "none", strokeLinecap: "round" }),
            React.createElement("path", { d: "M70 52 q5 -4 10 1", stroke: "#3E9C64", strokeWidth: "3", fill: "none", strokeLinecap: "round" }),
            React.createElement("circle", { cx: "36", cy: "55", r: "2.2", fill: "#7CFFB2", opacity: ".85" }),
            React.createElement("circle", { cx: "66", cy: "78", r: "2", fill: "#7CFFB2", opacity: ".85" })));
    }
    if (cat === "burgers") {
        return (React.createElement("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" },
            defs,
            React.createElement("path", { d: "M26 52 a34 26 0 0 1 68 0 l0 4 -68 0 z", fill: `url(#${g("b")})` }),
            [42, 55, 68, 79].map((x, i) => React.createElement("circle", { key: i, cx: x, cy: 38 + (i % 2) * 5, r: "1.8", fill: "#FFF4E4", opacity: ".85" })),
            React.createElement("path", { d: "M24 60 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 q6 8 12 0 l0 -6 -72 0 z", fill: "#58C98A" }),
            React.createElement("rect", { x: "26", y: "66", width: "68", height: "12", rx: "6", fill: `url(#${g("a")})` }),
            React.createElement("rect", { x: "24", y: "82", width: "72", height: "13", rx: "6.5", fill: `url(#${g("b")})` })));
    }
    if (cat === "chicken") {
        return (React.createElement("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" },
            defs,
            React.createElement("g", { transform: "rotate(-24 60 60)" },
                React.createElement("ellipse", { cx: "54", cy: "58", rx: "26", ry: "19", fill: `url(#${g("a")})` }),
                React.createElement("ellipse", { cx: "50", cy: "53", rx: "10", ry: "6", fill: "#FFC24A", opacity: ".5" }),
                React.createElement("rect", { x: "76", y: "54", width: "22", height: "7", rx: "3.5", fill: "#FFF4E4" }),
                React.createElement("circle", { cx: "100", cy: "53", r: "5", fill: "#FFF4E4" }),
                React.createElement("circle", { cx: "100", cy: "62", r: "5", fill: "#FFF4E4" })),
            React.createElement("circle", { cx: "34", cy: "86", r: "2.4", fill: "#E63B2E" }),
            React.createElement("circle", { cx: "46", cy: "92", r: "1.8", fill: "#FF9E1B" }),
            React.createElement("circle", { cx: "72", cy: "90", r: "2.2", fill: "#E63B2E" }),
            React.createElement("circle", { cx: "84", cy: "84", r: "1.7", fill: "#FF9E1B" })));
    }
    if (cat === "sides") {
        return (React.createElement("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" },
            defs,
            [[46, 26, -8], [56, 20, 0], [66, 24, 6], [74, 30, 12], [40, 32, -14]].map(([x, y, r], i) => (React.createElement("rect", { key: i, x: x, y: y, width: "9", height: "42", rx: "4", fill: `url(#${g("m")})`, transform: `rotate(${r} ${x + 4} ${y + 20})` }))),
            React.createElement("path", { d: "M32 58 l56 0 -7 38 a6 6 0 0 1 -6 5 l-30 0 a6 6 0 0 1 -6 -5 z", fill: `url(#${g("a")})` }),
            React.createElement("path", { d: "M32 58 l56 0 -2 10 -52 0 z", fill: "#B0135A", opacity: ".55" }),
            React.createElement("circle", { cx: "49", cy: "76", r: "2", fill: "#FFF4E4", opacity: ".7" }),
            React.createElement("circle", { cx: "63", cy: "84", r: "1.8", fill: "#FFF4E4", opacity: ".6" })));
    }
    if (cat === "drinks") {
        return (React.createElement("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" },
            defs,
            React.createElement("rect", { x: "38", y: "30", width: "44", height: "64", rx: "12", fill: "rgba(255,244,228,.14)", stroke: "rgba(255,244,228,.5)", strokeWidth: "2" }),
            React.createElement("rect", { x: "42", y: "44", width: "36", height: "46", rx: "9", fill: `url(#${g("m")})` }),
            React.createElement("path", { d: "M44 56 q9 6 16 0 q8 -6 16 0", stroke: "#FFF4E4", strokeWidth: "2.4", fill: "none", opacity: ".65" }),
            React.createElement("rect", { x: "62", y: "14", width: "5", height: "30", rx: "2.5", fill: "#7CFFB2", transform: "rotate(10 64 29)" }),
            React.createElement("circle", { cx: "50", cy: "36", r: "4", fill: "#FF9E1B" }),
            React.createElement("circle", { cx: "59", cy: "34", r: "3", fill: "#FFC24A" })));
    }
    // desserts
    return (React.createElement("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" },
        defs,
        React.createElement("path", { d: "M30 74 a30 30 0 0 1 60 0 z", fill: `url(#${g("a")})` }),
        React.createElement("path", { d: "M34 74 q6 10 13 0 q6 10 13 0 q6 10 13 0 q6 10 13 0", stroke: "#FFF4E4", strokeWidth: "3.4", fill: "none", strokeLinecap: "round", opacity: ".9" }),
        React.createElement("rect", { x: "24", y: "76", width: "72", height: "9", rx: "4.5", fill: "#FFF4E4", opacity: ".9" }),
        React.createElement("circle", { cx: "60", cy: "38", r: "6", fill: "#B0135A" }),
        React.createElement("path", { d: "M60 32 q4 -7 9 -8", stroke: "#7CFFB2", strokeWidth: "2.4", fill: "none", strokeLinecap: "round" })));
}
function DishVisual({ cat, img = null, alt = "", cursorOrder = true }) {
    const uid = useId().replace(/[:]/g, "");
    const [a, b] = DISH_PALETTES[cat] || DISH_PALETTES.fusion;
    return (React.createElement("div", { className: "dish", style: { "--da": a, "--db": b }, "data-cursor": cursorOrder ? "order" : undefined },
        React.createElement(DishGlyph, { cat: cat, uid: uid }),
        React.createElement(Foto, { src: img, alt: alt }),
        img && React.createElement("div", { className: "tint", "aria-hidden": "true" })));
}
/* Custom cursor — ring that morphs to ORDER over dishes (fine pointers only) */
function CustomCursor() {
    const ref = useRef(null);
    const fine = useFinePointer();
    const reduced = useReducedMotion();
    useEffect(() => {
        if (!fine || reduced)
            return;
        const el = ref.current;
        if (!el)
            return;
        let x = -100, y = -100, cx = -100, cy = -100, raf;
        const move = (e) => {
            x = e.clientX;
            y = e.clientY;
            const hit = e.target && e.target.closest && e.target.closest("[data-cursor='order']");
            el.classList.toggle("order", !!hit);
            el.textContent = hit ? "ORDER" : "";
        };
        const loop = () => {
            cx += (x - cx) * 0.22;
            cy += (y - cy) * 0.22;
            el.style.left = cx + "px";
            el.style.top = cy + "px";
            raf = requestAnimationFrame(loop);
        };
        window.addEventListener("mousemove", move, { passive: true });
        raf = requestAnimationFrame(loop);
        return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
    }, [fine, reduced]);
    if (!fine || reduced)
        return null;
    return React.createElement("div", { ref: ref, className: "cursor", "aria-hidden": "true" });
}
/* Ember particle field (canvas) — pauses off-screen & respects reduced motion */
function EmberField() {
    const ref = useRef(null);
    const reduced = useReducedMotion();
    useEffect(() => {
        if (reduced)
            return;
        const cv = ref.current;
        if (!cv)
            return;
        const ctx = cv.getContext("2d");
        const COLORS = ["255,158,27", "230,59,46", "176,19,90", "255,194,74"];
        let w, h, dpr, parts = [], raf, running = true;
        const M = window.innerWidth < 768; // lighter particle field on mobile
        const resize = () => {
            dpr = Math.min(M ? 1.25 : 2, window.devicePixelRatio || 1);
            w = cv.clientWidth;
            h = cv.clientHeight;
            cv.width = w * dpr;
            cv.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        const spawn = () => ({
            x: Math.random() * w, y: h + 10 + Math.random() * 40,
            r: 0.8 + Math.random() * 2.1, v: 0.35 + Math.random() * 0.85,
            drift: (Math.random() - 0.5) * 0.35, c: COLORS[(Math.random() * COLORS.length) | 0],
            a: 0.25 + Math.random() * 0.55, ph: Math.random() * Math.PI * 2,
        });
        resize();
        parts = Array.from({ length: M ? 22 : 44 }, () => { const p = spawn(); p.y = Math.random() * h; return p; });
        const tick = (t) => {
            if (!running)
                return;
            ctx.clearRect(0, 0, w, h);
            for (const p of parts) {
                p.y -= p.v;
                p.x += p.drift + Math.sin(t / 900 + p.ph) * 0.25;
                if (p.y < -12)
                    Object.assign(p, spawn());
                const fl = 0.6 + 0.4 * Math.sin(t / 260 + p.ph);
                ctx.beginPath();
                ctx.fillStyle = `rgba(${p.c},${(p.a * fl).toFixed(3)})`;
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            }
            raf = requestAnimationFrame(tick);
        };
        const io = new IntersectionObserver(([e]) => {
            const vis = e.isIntersecting && !document.hidden;
            if (vis && !running) {
                running = true;
                raf = requestAnimationFrame(tick);
            }
            else if (!vis) {
                running = false;
                cancelAnimationFrame(raf);
            }
        });
        io.observe(cv);
        const onVis = () => { if (document.hidden) {
            running = false;
            cancelAnimationFrame(raf);
        } };
        document.addEventListener("visibilitychange", onVis);
        window.addEventListener("resize", resize);
        raf = requestAnimationFrame(tick);
        return () => {
            running = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            window.removeEventListener("resize", resize);
            document.removeEventListener("visibilitychange", onVis);
        };
    }, [reduced]);
    if (reduced)
        return null;
    return React.createElement("canvas", { ref: ref, className: "ember-canvas", "aria-hidden": "true" });
}
/* Flat gradient section divider — perfectly horizontal */
function Divider() {
    return (React.createElement("div", { className: "divider", "aria-hidden": "true" },
        React.createElement("span", { className: "divider-line" })));
}
/* Open-now logic */
function openStatus(loc) {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const { open, close } = loc.hours;
    const isOpen = h >= open && h < close;
    const fmtH = (x) => {
        const hh = x % 24;
        if (hh === 0 || x === 24)
            return "12 a.m.";
        if (hh === 12)
            return "12 p.m.";
        return hh > 12 ? (hh - 12) + " p.m." : hh + " a.m.";
    };
    return { isOpen, label: isOpen ? `Open now · Closes ${fmtH(close)}` : `Closed · Opens ${fmtH(open)}` };
}
/* Star row */
function Stars({ n = 5, size = 15 }) {
    return (React.createElement("span", { style: { display: "inline-flex", gap: 3, color: "var(--saffron)" }, "aria-label": `${n} out of 5 stars` }, [1, 2, 3, 4, 5].map((i) => React.createElement(Star, { key: i, size: size, fill: i <= n ? "currentColor" : "none", strokeWidth: 1.6, "aria-hidden": "true" }))));
}
/* ============================================================
   CHROME — nav, mobile menu, wipe, cart drawer, checkout
   ============================================================ */
const NAV_PAGES = [
    { id: "home", label: "Home" },
    { id: "menu", label: "Menu" },
    { id: "about", label: "About" },
    { id: "locations", label: "Locations" },
    { id: "franchise", label: "Franchise" },
    { id: "contact", label: "Contact" },
];
function Navbar({ page, navigate, cartCount, onCart, bump }) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40);
        fn();
        window.addEventListener("scroll", fn, { passive: true });
        return () => window.removeEventListener("scroll", fn);
    }, []);
    useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
    const go = (p) => { setOpen(false); navigate(p); };
    return (React.createElement(React.Fragment, null,
        React.createElement("header", { className: "nav " + (scrolled ? "scrolled" : "") },
            React.createElement("div", { className: "wrap nav-in" },
                React.createElement("button", { className: "logo", onClick: () => go("home"), "aria-label": "Pizza Desi \u2014 home" },
                    React.createElement(BrandLogo, { size: 36 }),
                    React.createElement("span", null,
                        "Pizza\u00A0",
                        React.createElement("span", { className: "desi" }, "Desi"))),
                React.createElement("nav", { className: "nav-links", "aria-label": "Main navigation" }, NAV_PAGES.map((p) => (React.createElement("button", { key: p.id, className: "nav-a " + (page === p.id ? "on" : ""), "aria-current": page === p.id ? "page" : undefined, onClick: () => go(p.id) }, p.label)))),
                React.createElement("div", { className: "nav-right" },
                    React.createElement(Magnetic, { strength: 0.25 },
                        React.createElement("button", { className: "btn btn-mint btn-sm nav-order", onClick: () => go("menu") }, "Order Online")),
                    React.createElement("a", { className: "cart-btn", href: BRAND.instagram, target: "_blank", rel: "noreferrer", "aria-label": "Pizza Desi on Instagram" },
                        React.createElement(Instagram, { size: 18, "aria-hidden": "true" })),
                    React.createElement("button", { className: "cart-btn", onClick: onCart, "aria-label": `Open cart, ${cartCount} item${cartCount === 1 ? "" : "s"}` },
                        React.createElement(ShoppingBag, { size: 19, "aria-hidden": "true" }),
                        cartCount > 0 && React.createElement("span", { className: "cart-n " + (bump ? "bump" : "") }, cartCount)),
                    React.createElement("button", { className: "burger", onClick: () => setOpen(true), "aria-label": "Open menu" },
                        React.createElement(MenuIcon, { size: 20, "aria-hidden": "true" }))))),
        React.createElement("div", { className: "mmenu " + (open ? "open" : ""), role: "dialog", "aria-modal": "true", "aria-label": "Site menu", "aria-hidden": !open },
            React.createElement("button", { className: "mm-x cart-btn", onClick: () => setOpen(false), "aria-label": "Close menu" },
                React.createElement(X, { size: 20 })),
            NAV_PAGES.map((p, i) => (React.createElement("button", { key: p.id, className: "mm-a", style: { transitionDelay: open ? 120 + i * 60 + "ms" : "0ms" }, onClick: () => go(p.id) }, page === p.id ? React.createElement("span", { className: "grad-text" }, p.label) : p.label))),
            React.createElement("div", { style: { marginTop: 26, display: "flex", gap: 12, opacity: open ? 1 : 0, transition: ".5s .5s" } },
                React.createElement("a", { className: "pill-link", href: BRAND.instagram, target: "_blank", rel: "noreferrer" },
                    React.createElement(Instagram, { size: 15 }),
                    BRAND.instaHandle),
                React.createElement("a", { className: "pill-link", href: "tel:" + LOCATIONS[0].tel },
                    React.createElement(Phone, { size: 15 }),
                    LOCATIONS[0].phone)))));
}
function FlameWipe({ phase }) {
    if (phase === "idle")
        return null;
    return (React.createElement("div", { className: "wipe " + phase, "aria-hidden": "true" },
        React.createElement("div", { className: "w-logo" },
            React.createElement("span", { className: "disp", style: { fontSize: "clamp(2rem,6vw,4rem)", display: "flex", alignItems: "center", gap: 16 } },
                React.createElement(BrandLogo, { size: 64 }),
                " PIZZA DESI"))));
}
function Toast({ msg }) {
    return (React.createElement("div", { className: "toast " + (msg ? "on" : ""), role: "status", "aria-live": "polite" },
        React.createElement(Check, { size: 16, "aria-hidden": "true" }),
        " ",
        msg || "Added"));
}
function MobileOrderBar({ navigate, cart, onCart, hidden }) {
    const total = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const n = cart.reduce((s, i) => s + i.qty, 0);
    if (hidden)
        return null;
    return (React.createElement("div", { className: "mbar" },
        React.createElement("button", { className: "btn btn-ghost", onClick: onCart, "aria-label": "Open cart" },
            React.createElement(ShoppingBag, { size: 16 }),
            " ",
            n > 0 ? `${n} · ${fmt(total)}` : "Cart"),
        React.createElement("button", { className: "btn btn-mint", onClick: () => navigate("menu") },
            "Order Now ",
            React.createElement(ArrowRight, { size: 16 }))));
}
function ProgressRail({ ids }) {
    const [active, setActive] = useState(ids[0] && ids[0].id);
    useEffect(() => {
        const obs = new IntersectionObserver((es) => {
            es.forEach((e) => { if (e.isIntersecting)
                setActive(e.target.id); });
        }, { rootMargin: "-42% 0px -52% 0px" });
        ids.forEach(({ id }) => { const el = document.getElementById(id); if (el)
            obs.observe(el); });
        return () => obs.disconnect();
    }, [ids]);
    return (React.createElement("nav", { className: "rail", "aria-label": "Section navigation" }, ids.map(({ id, label }) => (React.createElement("button", { key: id, "data-l": label, className: active === id ? "on" : "", "aria-label": "Go to " + label, onClick: () => { const el = document.getElementById(id); if (el)
            el.scrollIntoView({ behavior: "smooth" }); } })))));
}
/* ——— Cart drawer with promo, order type, location, checkout & confirmation ——— */
function CartDrawer(props) {
    const { open, onClose, cart, setQty, removeItem, clearCart, orderType, setOrderType, locId, setLocId, promo, setPromo, addToast, navigate } = props;
    const [stage, setStage] = useState("cart"); // cart | checkout | done
    const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", city: "Montréal", postal: "", notes: "" });
    const [errs, setErrs] = useState({});
    const [order, setOrder] = useState(null);
    const [codeInput, setCodeInput] = useState("");
    const [promoMsg, setPromoMsg] = useState(null);
    const closeRef = useRef(null);
    const loc = LOCATIONS.find((l) => l.id === locId) || LOCATIONS[0];
    const hasLargePizza = cart.some((i) => i.isPizza && i.size === "Large");
    const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const dipValue = 1.49;
    const fee = orderType === "delivery" && cart.length ? DELIVERY_FEE : 0;
    const gst = (subtotal + fee) * TAXES.gst;
    const qst = (subtotal + fee) * TAXES.qst;
    const total = subtotal + fee + gst + qst;
    const count = cart.reduce((s, i) => s + i.qty, 0);
    // Auto-revoke promo if conditions break
    useEffect(() => {
        if (promo && (!hasLargePizza || orderType !== "pickup")) {
            setPromo(false);
            setPromoMsg({ ok: false, t: !hasLargePizza ? "Code removed — DIPIT26 needs a large pizza in the cart." : "Code removed — DIPIT26 is valid for pickup & walk-in only." });
        }
    }, [hasLargePizza, orderType, promo, setPromo]);
    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => { if (e.key === "Escape")
            onClose(); };
        window.addEventListener("keydown", onKey);
        if (closeRef.current)
            closeRef.current.focus();
        document.body.style.overflow = "hidden";
        return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    }, [open, onClose]);
    const applyCode = () => {
        const c = codeInput.trim().toUpperCase();
        if (!c)
            return;
        if (c !== PROMO.code) {
            setPromoMsg({ ok: false, t: "That code isn't valid." });
            return;
        }
        if (!hasLargePizza) {
            setPromoMsg({ ok: false, t: "Add a large pizza to unlock the free dip." });
            return;
        }
        if (orderType !== "pickup") {
            setPromoMsg({ ok: false, t: "DIPIT26 works on pickup & walk-in orders only." });
            return;
        }
        setPromo(true);
        setPromoMsg({ ok: true, t: "Free signature dip added to your order. 🎉" });
    };
    const F = (k) => (e) => setForm({ ...form, [k]: e.target.value });
    const validate = () => {
        const e = {};
        if (form.name.trim().length < 2)
            e.name = "Please enter your name.";
        if (!/^[\d\s()+-]{10,}$/.test(form.phone.trim()))
            e.phone = "Enter a valid phone number.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
            e.email = "Enter a valid email.";
        if (orderType === "delivery") {
            if (form.address.trim().length < 5)
                e.address = "Delivery address is required.";
            if (!/^[A-Za-z]\d[A-Za-z]\s?\d[A-Za-z]\d$/.test(form.postal.trim()))
                e.postal = "Enter a valid postal code (e.g. H3N 1H2).";
        }
        setErrs(e);
        return Object.keys(e).length === 0;
    };
    const placeOrder = (ev) => {
        ev.preventDefault();
        if (!validate())
            return;
        const num = "PD-" + Date.now().toString(36).toUpperCase().slice(-6);
        setOrder({
            num, items: cart.map((i) => ({ ...i })), promo, orderType, loc,
            subtotal, fee, gst, qst, total, name: form.name.trim(),
            eta: orderType === "pickup" ? "20–25 min" : "40–55 min",
        });
        setStage("done");
        clearCart();
        setPromo(false);
        setCodeInput("");
        setPromoMsg(null);
    };
    const resetAndClose = () => { setStage("cart"); setOrder(null); onClose(); };
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "backdrop " + (open ? "on" : ""), onClick: onClose, "aria-hidden": "true" }),
        React.createElement("aside", { className: "drawer " + (open ? "open" : ""), role: "dialog", "aria-modal": "true", "aria-label": "Shopping cart", "aria-hidden": !open },
            React.createElement("div", { className: "dr-head" },
                React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } },
                    stage === "checkout" && (React.createElement("button", { className: "tst-btn", style: { width: 38, height: 38 }, onClick: () => setStage("cart"), "aria-label": "Back to cart" },
                        React.createElement(ChevronLeft, { size: 17 }))),
                    stage === "cart" && React.createElement(ShoppingBag, { size: 19, color: "var(--saffron)", "aria-hidden": "true" }),
                    React.createElement("b", { className: "disp", style: { fontSize: 17, letterSpacing: ".04em" } }, stage === "cart" ? `Your Cart${count ? ` (${count})` : ""}` : stage === "checkout" ? "Checkout" : "Order Confirmed")),
                React.createElement("button", { ref: closeRef, className: "cart-btn", style: { width: 40, height: 40 }, onClick: resetAndClose, "aria-label": "Close cart" },
                    React.createElement(X, { size: 17 }))),
            stage === "cart" && (React.createElement(React.Fragment, null,
                React.createElement("div", { className: "dr-body" }, cart.length === 0 ? (React.createElement("div", { style: { textAlign: "center", padding: "56px 10px", color: "var(--cream-60)" } },
                    React.createElement("div", { style: { width: 74, height: 74, borderRadius: 99, background: "var(--ink-3)", display: "grid", placeItems: "center", margin: "0 auto 18px" } },
                        React.createElement(ShoppingBag, { size: 28 })),
                    React.createElement("p", { style: { marginBottom: 6, color: "var(--cream)" } },
                        React.createElement("b", null, "Your cart is empty \u2014 for now.")),
                    React.createElement("p", { style: { fontSize: 14 } }, "The tandoor is hot. Add a signature fusion pie to get started."),
                    React.createElement("button", { className: "btn btn-mint btn-sm", style: { marginTop: 20 }, onClick: () => { onClose(); navigate("menu"); } },
                        "Browse the menu ",
                        React.createElement(ArrowRight, { size: 15 })))) : (React.createElement(React.Fragment, null,
                    cart.map((i) => (React.createElement("div", { className: "ci", key: i.key },
                        React.createElement("div", { className: "ci-th" },
                            React.createElement(DishGlyph, { cat: i.cat, uid: "c" + i.key.replace(/[^a-z0-9]/gi, "") }),
                            React.createElement(Foto, { src: dishImg(i.id, i.cat), alt: "" })),
                        React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", gap: 10 } },
                                React.createElement("b", { style: { fontSize: 14.5, lineHeight: 1.3 } }, i.name),
                                React.createElement("b", { style: { fontSize: 14.5 } }, fmt(i.unitPrice * i.qty))),
                            React.createElement("div", { style: { fontSize: 12.5, color: "var(--cream-60)", margin: "3px 0 9px" } },
                                i.size,
                                " \u00B7 ",
                                fmt(i.unitPrice),
                                " each"),
                            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                                React.createElement("span", { className: "qty" },
                                    React.createElement("button", { onClick: () => setQty(i.key, i.qty - 1), "aria-label": "Decrease quantity of " + i.name },
                                        React.createElement(Minus, { size: 14 })),
                                    React.createElement("b", null, i.qty),
                                    React.createElement("button", { onClick: () => setQty(i.key, i.qty + 1), "aria-label": "Increase quantity of " + i.name },
                                        React.createElement(Plus, { size: 14 }))),
                                React.createElement("button", { onClick: () => removeItem(i.key), "aria-label": "Remove " + i.name, style: { color: "var(--cream-35)", display: "flex", padding: 6 }, onMouseEnter: (e) => e.currentTarget.style.color = "var(--chili)", onMouseLeave: (e) => e.currentTarget.style.color = "var(--cream-35)" },
                                    React.createElement(Trash2, { size: 16 }))))))),
                    promo && (React.createElement("div", { className: "ci", style: { borderBottom: "none" } },
                        React.createElement("div", { className: "ci-th", style: { background: "rgba(124,255,178,.1)" } },
                            React.createElement(Sparkles, { size: 22, color: "#7CFFB2" })),
                        React.createElement("div", { style: { flex: 1 } },
                            React.createElement("div", { style: { display: "flex", justifyContent: "space-between" } },
                                React.createElement("b", { style: { fontSize: 14.5 }, className: "free-line" }, "Signature Dipping Sauce"),
                                React.createElement("b", { style: { fontSize: 14.5 }, className: "free-line" },
                                    React.createElement("span", { className: "strike" }, fmt(dipValue)),
                                    "FREE")),
                            React.createElement("div", { style: { fontSize: 12.5, color: "var(--cream-60)", marginTop: 3 } },
                                "Promo ",
                                PROMO.code,
                                " applied")))),
                    React.createElement("div", { style: { display: "grid", gap: 16, marginTop: 22 } },
                        React.createElement("div", null,
                            React.createElement("label", { style: { fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--cream-60)", display: "block", marginBottom: 8 } }, "Order type"),
                            React.createElement("div", { className: "seg", role: "radiogroup", "aria-label": "Order type" },
                                React.createElement("button", { className: orderType === "pickup" ? "on" : "", role: "radio", "aria-checked": orderType === "pickup", onClick: () => setOrderType("pickup") },
                                    React.createElement(Store, { size: 15 }),
                                    " Pickup"),
                                React.createElement("button", { className: orderType === "delivery" ? "on" : "", role: "radio", "aria-checked": orderType === "delivery", onClick: () => setOrderType("delivery") },
                                    React.createElement(Bike, { size: 15 }),
                                    " Delivery"))),
                        React.createElement("div", null,
                            React.createElement("label", { style: { fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--cream-60)", display: "block", marginBottom: 8 } }, orderType === "pickup" ? "Pickup location" : "Preparing store"),
                            React.createElement("div", { className: "loc-pick" }, LOCATIONS.map((l) => (React.createElement("button", { key: l.id, className: locId === l.id ? "on" : "", onClick: () => setLocId(l.id) },
                                React.createElement("span", null,
                                    React.createElement("b", { style: { fontSize: 13.5 } }, l.name),
                                    " ",
                                    React.createElement("span", { style: { color: "var(--cream-60)" } },
                                        "\u00B7 ",
                                        l.sub),
                                    React.createElement("br", null),
                                    React.createElement("span", { style: { color: "var(--cream-60)", fontSize: 12 } }, l.address)),
                                locId === l.id && React.createElement(Check, { size: 16, color: "#7CFFB2" })))))),
                        orderType === "delivery" && (React.createElement("div", null,
                            React.createElement("label", { style: { fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--cream-60)", display: "block", marginBottom: 8 } }, "Or order via delivery app"),
                            React.createElement("div", { className: "dlv-row" },
                                React.createElement("a", { className: "dlv-btn", href: DELIVERY.ubereats[locId], target: "_blank", rel: "noreferrer" },
                                    React.createElement("span", { className: "dlv-dot", style: { background: "#06C167" } }),
                                    " Uber Eats ",
                                    React.createElement(ArrowUpRight, { size: 13, "aria-hidden": "true" })),
                                React.createElement("a", { className: "dlv-btn", href: DELIVERY.doordash[locId] || DELIVERY.doordash.all, target: "_blank", rel: "noreferrer" },
                                    React.createElement("span", { className: "dlv-dot", style: { background: "#FF3008" } }),
                                    " DoorDash ",
                                    React.createElement(ArrowUpRight, { size: 13, "aria-hidden": "true" }))),
                            React.createElement("p", { style: { fontSize: 12, marginTop: 7, color: "var(--cream-35)" } }, "Opens this location's official store \u2014 partner app prices may vary."))),
                        React.createElement("div", null,
                            React.createElement("label", { htmlFor: "promo-in", style: { fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--cream-60)", display: "block", marginBottom: 8 } }, "Promo code"),
                            React.createElement("div", { className: "promo-row" },
                                React.createElement("input", { id: "promo-in", value: codeInput, onChange: (e) => setCodeInput(e.target.value), placeholder: PROMO.code, disabled: promo, onKeyDown: (e) => e.key === "Enter" && applyCode() }),
                                React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: applyCode, disabled: promo }, promo ? "Applied" : "Apply")),
                            promoMsg && (React.createElement("p", { style: { fontSize: 12.5, marginTop: 7, color: promoMsg.ok ? "var(--mint)" : "var(--chili)", display: "flex", gap: 6, alignItems: "center" } },
                                promoMsg.ok ? React.createElement(CheckCircle2, { size: 14 }) : React.createElement(AlertCircle, { size: 14 }),
                                " ",
                                promoMsg.t)),
                            !promo && (React.createElement("p", { style: { fontSize: 12, marginTop: 7, color: "var(--cream-35)" } },
                                "Tip: ",
                                PROMO.code,
                                " = free signature dip with any large pizza (pickup & walk-in)."))))))),
                cart.length > 0 && (React.createElement("div", { className: "dr-foot" },
                    React.createElement("div", { className: "tot-row" },
                        React.createElement("span", null, "Subtotal"),
                        React.createElement("span", null, fmt(subtotal))),
                    fee > 0 && React.createElement("div", { className: "tot-row" },
                        React.createElement("span", null, "Delivery fee"),
                        React.createElement("span", null, fmt(fee))),
                    promo && React.createElement("div", { className: "tot-row free-line" },
                        React.createElement("span", null,
                            "Signature dip (",
                            PROMO.code,
                            ")"),
                        React.createElement("span", null, "FREE")),
                    React.createElement("div", { className: "tot-row" },
                        React.createElement("span", null, "TPS/GST (5%)"),
                        React.createElement("span", null, fmt(gst))),
                    React.createElement("div", { className: "tot-row" },
                        React.createElement("span", null, "TVQ/QST (9.975%)"),
                        React.createElement("span", null, fmt(qst))),
                    React.createElement("div", { className: "tot-row big" },
                        React.createElement("span", null, "Total"),
                        React.createElement("span", null, fmt(total))),
                    React.createElement("button", { className: "btn btn-heat", style: { width: "100%", marginTop: 14 }, onClick: () => setStage("checkout") },
                        "Checkout ",
                        React.createElement(ArrowRight, { size: 16 })))))),
            stage === "checkout" && (React.createElement("form", { className: "dr-body", onSubmit: placeOrder, noValidate: true },
                React.createElement("p", { style: { fontSize: 13.5, color: "var(--cream-60)", marginBottom: 18 } }, orderType === "pickup"
                    ? React.createElement(React.Fragment, null,
                        "Picking up at ",
                        React.createElement("b", { style: { color: "var(--cream)" } }, loc.name),
                        " \u2014 ",
                        loc.address)
                    : React.createElement(React.Fragment, null,
                        "Delivery from ",
                        React.createElement("b", { style: { color: "var(--cream)" } }, loc.name),
                        " \u2014 ",
                        loc.address)),
                React.createElement("div", { className: "fld " + (errs.name ? "err" : "") },
                    React.createElement("label", { htmlFor: "co-name" }, "Full name *"),
                    React.createElement("input", { id: "co-name", value: form.name, onChange: F("name"), autoComplete: "name", placeholder: "Priya Sharma" }),
                    errs.name && React.createElement("span", { className: "f-err" },
                        React.createElement(AlertCircle, { size: 13 }),
                        errs.name)),
                React.createElement("div", { className: "form-2" },
                    React.createElement("div", { className: "fld " + (errs.phone ? "err" : "") },
                        React.createElement("label", { htmlFor: "co-phone" }, "Phone *"),
                        React.createElement("input", { id: "co-phone", value: form.phone, onChange: F("phone"), inputMode: "tel", autoComplete: "tel", placeholder: "(514) 555-0192" }),
                        errs.phone && React.createElement("span", { className: "f-err" },
                            React.createElement(AlertCircle, { size: 13 }),
                            errs.phone)),
                    React.createElement("div", { className: "fld " + (errs.email ? "err" : "") },
                        React.createElement("label", { htmlFor: "co-email" }, "Email *"),
                        React.createElement("input", { id: "co-email", value: form.email, onChange: F("email"), inputMode: "email", autoComplete: "email", placeholder: "you@email.com" }),
                        errs.email && React.createElement("span", { className: "f-err" },
                            React.createElement(AlertCircle, { size: 13 }),
                            errs.email))),
                orderType === "delivery" && (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "fld " + (errs.address ? "err" : "") },
                        React.createElement("label", { htmlFor: "co-addr" }, "Delivery address *"),
                        React.createElement("input", { id: "co-addr", value: form.address, onChange: F("address"), autoComplete: "street-address", placeholder: "1234 Rue Saint-Denis, apt 5" }),
                        errs.address && React.createElement("span", { className: "f-err" },
                            React.createElement(AlertCircle, { size: 13 }),
                            errs.address)),
                    React.createElement("div", { className: "form-2" },
                        React.createElement("div", { className: "fld" },
                            React.createElement("label", { htmlFor: "co-city" }, "City"),
                            React.createElement("input", { id: "co-city", value: form.city, onChange: F("city"), autoComplete: "address-level2" })),
                        React.createElement("div", { className: "fld " + (errs.postal ? "err" : "") },
                            React.createElement("label", { htmlFor: "co-postal" }, "Postal code *"),
                            React.createElement("input", { id: "co-postal", value: form.postal, onChange: F("postal"), autoComplete: "postal-code", placeholder: "H3N 1H2" }),
                            errs.postal && React.createElement("span", { className: "f-err" },
                                React.createElement(AlertCircle, { size: 13 }),
                                errs.postal))))),
                React.createElement("div", { className: "fld" },
                    React.createElement("label", { htmlFor: "co-notes" }, "Notes for the kitchen"),
                    React.createElement("textarea", { id: "co-notes", rows: 2, value: form.notes, onChange: F("notes"), placeholder: "Extra spicy? No cilantro? Tell us." })),
                React.createElement("div", { className: "g-border card-r", style: { padding: "16px 18px", margin: "6px 0 18px" } },
                    React.createElement("div", { className: "tot-row" },
                        React.createElement("span", null,
                            count,
                            " item",
                            count === 1 ? "" : "s"),
                        React.createElement("span", null, fmt(subtotal))),
                    fee > 0 && React.createElement("div", { className: "tot-row" },
                        React.createElement("span", null, "Delivery"),
                        React.createElement("span", null, fmt(fee))),
                    promo && React.createElement("div", { className: "tot-row free-line" },
                        React.createElement("span", null,
                            "Free dip (",
                            PROMO.code,
                            ")"),
                        React.createElement("span", null, "$0.00")),
                    React.createElement("div", { className: "tot-row big" },
                        React.createElement("span", null, "Total (taxes in)"),
                        React.createElement("span", null, fmt(total)))),
                React.createElement("p", { style: { fontSize: 12, color: "var(--cream-35)", marginBottom: 14 } },
                    "Demo checkout \u2014 payment is collected ",
                    orderType === "pickup" ? "in store" : "on delivery",
                    "."),
                React.createElement("button", { type: "submit", className: "btn btn-mint", style: { width: "100%" } },
                    "Place order \u00B7 ",
                    fmt(total)))),
            stage === "done" && order && (React.createElement("div", { className: "dr-body" },
                React.createElement("div", { className: "conf" },
                    React.createElement("div", { className: "ok" },
                        React.createElement(Check, { size: 36 })),
                    React.createElement("h3", { className: "disp", style: { fontSize: 24 } },
                        "Shukriya, ",
                        order.name.split(" ")[0],
                        "!"),
                    React.createElement("p", { style: { color: "var(--cream-60)", fontSize: 14.5 } }, "Your order is in the tandoor."),
                    React.createElement("div", { className: "ord-n" }, order.num),
                    React.createElement("div", { className: "glass card-r", style: { width: "100%", padding: "18px 20px", textAlign: "left", marginTop: 8 } },
                        React.createElement("div", { className: "tot-row" },
                            React.createElement("span", null, order.orderType === "pickup" ? "Pickup at" : "Delivery from"),
                            React.createElement("span", { style: { color: "var(--cream)", textAlign: "right" } }, order.loc.name)),
                        React.createElement("div", { className: "tot-row" },
                            React.createElement("span", null, "Estimated time"),
                            React.createElement("span", { style: { color: "var(--mint)" } }, order.eta)),
                        order.items.map((i) => (React.createElement("div", { className: "tot-row", key: i.key },
                            React.createElement("span", null,
                                i.qty,
                                "\u00D7 ",
                                i.name,
                                " (",
                                i.size,
                                ")"),
                            React.createElement("span", null, fmt(i.unitPrice * i.qty))))),
                        order.promo && React.createElement("div", { className: "tot-row free-line" },
                            React.createElement("span", null, "Signature dip"),
                            React.createElement("span", null, "FREE")),
                        React.createElement("div", { className: "tot-row big" },
                            React.createElement("span", null,
                                "Paid ",
                                order.orderType === "pickup" ? "in store" : "on delivery"),
                            React.createElement("span", null, fmt(order.total)))),
                    React.createElement("button", { className: "btn btn-ghost btn-sm", style: { marginTop: 12 }, onClick: () => { resetAndClose(); navigate("home"); } }, "Back to home")))))));
}
/* ——— FAQ / Privacy / Terms modal ——— */
const LEGAL = {
    faq: {
        title: "FAQ",
        body: [
            ["Is everything made fresh?", "Yes — dough is hand-stretched daily and sauces are made in-house at each location."],
            ["How spicy is 'spicy'?", "Every item shows a 1–3 chili meter. Level 3 (like our Desi Fire Wings) brings real heat — mango lassi recommended."],
            ["Do you have vegetarian options?", "Plenty. Look for the green veg badge — Shahi Paneer, Paneer Tikka, our 3-topping veg pies, Aloo Tikki Noodle Burger and more."],
            ["How does DIPIT26 work?", "Order any large pizza for walk-in or pickup at either of our locations and enter code DIPIT26 — a free signature dipping sauce is added to your order."],
        ],
    },
    privacy: {
        title: "Privacy Policy",
        body: [
            ["What we collect", "When you place an order we collect your name, contact details and, for delivery, your address — only to prepare and deliver your order."],
            ["What we don't do", "We don't sell your data. We don't send marketing without your consent. Order info is kept only as long as needed."],
            ["Questions", "Contact any of our locations or reach out via the Contact page and we'll help."],
        ],
    },
    terms: {
        title: "Terms of Service",
        body: [
            ["Orders", "Prices are in CAD and exclude taxes until checkout. Menu items and prices may change without notice."],
            ["Promos", "DIPIT26 is valid for walk-in and pickup orders at all 3 Montréal locations, one free dip per large pizza, while the promotion runs."],
            ["Allergies", "Our kitchens handle dairy, gluten and nuts. Tell us about allergies in the order notes or by phone."],
        ],
    },
};
function LegalModal({ kind, onClose }) {
    useEffect(() => {
        const onKey = (e) => { if (e.key === "Escape")
            onClose(); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);
    if (!kind)
        return null;
    const d = LEGAL[kind];
    return (React.createElement("div", { className: "modal", role: "dialog", "aria-modal": "true", "aria-label": d.title },
        React.createElement("div", { className: "backdrop on", onClick: onClose, style: { zIndex: -1 } }),
        React.createElement("div", { className: "modal-c g-border-glass" },
            React.createElement("button", { className: "cart-btn", style: { position: "absolute", top: 16, right: 16, width: 38, height: 38 }, onClick: onClose, "aria-label": "Close" },
                React.createElement(X, { size: 16 })),
            React.createElement("h4", { className: "grad-text", style: { paddingRight: 40 } }, d.title),
            d.body.map(([q, a], i) => (React.createElement("div", { key: i },
                React.createElement("h6", null, q),
                React.createElement("p", null, a)))))));
}
/* ============================================================
   MENU CARD (shared: menu page + today's special)
   ============================================================ */
function MenuCard({ item, addToCart, compact = false, delay = 0 }) {
    const [size, setSize] = useState(item.sizes.length > 1 ? 1 : 0); // default Medium for pizzas
    const [qty, setQtyL] = useState(1);
    const ref = useRef(null);
    const fine = useFinePointer();
    const reduced = useReducedMotion();
    const price = item.sizes[size].p * qty;
    const onMove = (e) => {
        const el = ref.current;
        if (!el)
            return;
        const r = el.getBoundingClientRect();
        const mx = e.clientX - r.left, my = e.clientY - r.top;
        el.style.setProperty("--mx", mx + "px");
        el.style.setProperty("--my", my + "px");
        if (!fine || reduced)
            return;
        const rx = ((my / r.height) - 0.5) * -7;
        const ry = ((mx / r.width) - 0.5) * 9;
        el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    };
    const onLeave = () => { const el = ref.current; if (el)
        el.style.transform = ""; };
    return (React.createElement("article", { ref: ref, className: "mcard pop-in", style: { animationDelay: delay + "ms" }, onMouseMove: onMove, onMouseLeave: onLeave },
        React.createElement(DishVisual, { cat: item.cat, img: dishImg(item.id, item.cat), alt: item.name }),
        React.createElement("div", { className: "mcard-body" },
            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" } },
                React.createElement("h4", null, item.name),
                React.createElement(VegBadge, { veg: item.veg })),
            React.createElement("div", { className: "badges" },
                React.createElement(SpiceMeter, { level: item.spice }),
                item.tag && React.createElement("span", { className: "chip-tag" }, item.tag)),
            !compact && React.createElement("p", { className: "desc" }, item.desc),
            item.sizes.length > 1 && (React.createElement("div", { className: "size-row", role: "radiogroup", "aria-label": "Size for " + item.name }, item.sizes.map((s, i) => (React.createElement("button", { key: s.l, className: "size-c " + (size === i ? "on" : ""), role: "radio", "aria-checked": size === i, onClick: () => setSize(i) },
                s.l,
                " \u00B7 ",
                fmt(s.p)))))),
            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: compact ? 12 : 2 } },
                React.createElement("span", { className: "qty" },
                    React.createElement("button", { onClick: () => setQtyL(Math.max(1, qty - 1)), "aria-label": "Decrease quantity" },
                        React.createElement(Minus, { size: 14 })),
                    React.createElement("b", null, qty),
                    React.createElement("button", { onClick: () => setQtyL(Math.min(12, qty + 1)), "aria-label": "Increase quantity" },
                        React.createElement(Plus, { size: 14 }))),
                React.createElement("span", { className: "price-x" }, fmt(price)),
                React.createElement("button", { className: "add-btn", onClick: () => { addToCart(item, size, qty); setQtyL(1); } },
                    React.createElement(Plus, { size: 15 }),
                    " Add")))));
}
/* ============================================================
   HERO — the signature "tandoor pizza" scene
   ============================================================ */
const HERO_TOPPINGS = [
    { x: 30, y: 26, c: "tk" }, { x: 55, y: 18, c: "tk" }, { x: 74, y: 32, c: "tk" },
    { x: 22, y: 52, c: "tk" }, { x: 47, y: 44, c: "tk" }, { x: 70, y: 56, c: "tk" },
    { x: 34, y: 74, c: "tk" }, { x: 58, y: 68, c: "tk" }, { x: 78, y: 74, c: "tk" },
    { x: 40, y: 32, c: "pn" }, { x: 64, y: 42, c: "pn" }, { x: 28, y: 64, c: "pn" },
    { x: 50, y: 80, c: "pn" }, { x: 72, y: 22, c: "pn" },
    { x: 44, y: 58, c: "gp" }, { x: 62, y: 28, c: "gp" }, { x: 30, y: 40, c: "gp" }, { x: 66, y: 78, c: "gp" },
    { x: 52, y: 30, c: "on" }, { x: 36, y: 56, c: "on" }, { x: 68, y: 64, c: "on" },
    { x: 45, y: 22, c: "cl" }, { x: 25, y: 36, c: "cl" }, { x: 57, y: 52, c: "cl" },
    { x: 75, y: 46, c: "cl" }, { x: 38, y: 84, c: "cl" }, { x: 62, y: 86, c: "cl" },
    { x: 18, y: 44, c: "ch" }, { x: 84, y: 58, c: "ch" }, { x: 48, y: 12, c: "ch" }, { x: 55, y: 90, c: "ch" },
];
function HeroPizza() {
    const tiltRef = useRef(null);
    const fine = useFinePointer();
    const reduced = useReducedMotion();
    useEffect(() => {
        if (!fine || reduced)
            return;
        let raf, tx = 0, ty = 0, cx = 0, cy = 0;
        const move = (e) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            tx = ny * -10;
            ty = nx * 14;
        };
        const loop = () => {
            cx += (tx - cx) * 0.06;
            cy += (ty - cy) * 0.06;
            if (tiltRef.current)
                tiltRef.current.style.transform = `rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
            raf = requestAnimationFrame(loop);
        };
        window.addEventListener("mousemove", move, { passive: true });
        raf = requestAnimationFrame(loop);
        return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
    }, [fine, reduced]);
    return (React.createElement("div", { className: "pizza-stage", "aria-hidden": "true" },
        React.createElement("div", { className: "pizza-tilt" },
            React.createElement("div", { style: { perspective: "1100px" } },
                React.createElement("div", { ref: tiltRef, style: { transformStyle: "preserve-3d", willChange: "transform" } },
                    React.createElement("div", { className: "pz-glow" }),
                    React.createElement("div", { className: "pizza-3d" },
                        React.createElement("div", { className: "pz-plate" },
                            HERO_TOPPINGS.map((t, i) => (React.createElement("span", { key: i, className: "pz-top " + t.c, style: { left: t.x + "%", top: t.y + "%" } }))),
                            React.createElement(Foto, { className: "pz-photo", srcs: IMAGES.hero, alt: "", priority: true }),
                            React.createElement("span", { className: "pz-ring", "aria-hidden": "true" }))),
                    React.createElement("div", { className: "pz-shadow" }))),
            React.createElement("div", { className: "pz-steam s1" }),
            React.createElement("div", { className: "pz-steam s2" }),
            React.createElement("div", { className: "pz-steam s3" }))));
}
/* ============================================================
   HOME PAGE
   ============================================================ */
function CopyCode({ addToast }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        let ok = false;
        try {
            await navigator.clipboard.writeText(PROMO.code);
            ok = true;
        }
        catch (e) {
            try {
                const ta = document.createElement("textarea");
                ta.value = PROMO.code;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                document.body.removeChild(ta);
                ok = true;
            }
            catch (e2) {
                ok = false;
            }
        }
        if (ok) {
            setCopied(true);
            addToast("Code " + PROMO.code + " copied");
            setTimeout(() => setCopied(false), 2400);
        }
    };
    return (React.createElement("button", { className: "code-chip", onClick: copy, "aria-label": "Copy promo code " + PROMO.code },
        React.createElement("code", null, PROMO.code),
        React.createElement("span", { className: "btn btn-mint btn-sm", style: { pointerEvents: "none" } }, copied ? React.createElement(React.Fragment, null,
            React.createElement(Check, { size: 14 }),
            " Copied") : React.createElement(React.Fragment, null,
            React.createElement(Copy, { size: 14 }),
            " Copy"))));
}
function Testimonials() {
    const [i, setI] = useState(0);
    const [hover, setHover] = useState(false);
    const reduced = useReducedMotion();
    const n = REVIEWS.length;
    useEffect(() => {
        if (reduced || hover)
            return;
        const t = setInterval(() => setI((x) => (x + 1) % n), 5600);
        return () => clearInterval(t);
    }, [reduced, hover, n]);
    return (React.createElement("div", { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) },
        React.createElement("div", { className: "tst-view g-border-glass", role: "region", "aria-roledescription": "carousel", "aria-label": "Customer reviews" },
            React.createElement("div", { className: "tst-track", style: { transform: `translateX(-${i * 100}%)` } }, REVIEWS.map((r, k) => (React.createElement("figure", { className: "tst", key: k, "aria-hidden": k !== i },
                React.createElement(Quote, { size: 30, color: "var(--saffron)", style: { marginBottom: 18, opacity: .9 }, "aria-hidden": "true" }),
                React.createElement("p", null,
                    "\u201C",
                    r.text,
                    "\u201D"),
                React.createElement("figcaption", { style: { marginTop: 22, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" } },
                    React.createElement("span", { style: { width: 44, height: 44, borderRadius: 99, background: "var(--heat)", display: "grid", placeItems: "center", fontFamily: "var(--disp)", fontSize: 16 } }, r.name[0]),
                    React.createElement("span", null,
                        React.createElement("b", { style: { display: "block", fontSize: 15 } }, r.name),
                        React.createElement(Stars, { n: r.stars, size: 13 })))))))),
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18, flexWrap: "wrap", gap: 14 } },
            React.createElement("div", { className: "dots" }, REVIEWS.map((_, k) => (React.createElement("i", { key: k, className: k === i ? "on" : "", onClick: () => setI(k), role: "button", tabIndex: 0, "aria-label": "Go to review " + (k + 1), onKeyDown: (e) => (e.key === "Enter" || e.key === " ") && setI(k) })))),
            React.createElement("div", { className: "tst-nav" },
                React.createElement("button", { className: "tst-btn", onClick: () => setI((i - 1 + n) % n), "aria-label": "Previous review" },
                    React.createElement(ChevronLeft, { size: 18 })),
                React.createElement("button", { className: "tst-btn", onClick: () => setI((i + 1) % n), "aria-label": "Next review" },
                    React.createElement(ChevronRight, { size: 18 }))))));
}
function Home({ navigate, addToCart, addToast, setFilter }) {
    const jarry = LOCATIONS[0];
    const status = openStatus(jarry);
    const [tab, setTab] = useState("fusion");
    const specialTabs = [
        { id: "fusion", label: "Fusion", items: MENU.filter((m) => m.cat === "fusion").slice(0, 3) },
        { id: "classic", label: "Classics", items: MENU.filter((m) => m.cat === "classic").slice(0, 3) },
        { id: "veg", label: "Veg", items: MENU.filter((m) => m.veg && PIZZA_CATS.includes(m.cat)).slice(0, 3) },
    ];
    const cur = specialTabs.find((t) => t.id === tab);
    const goMenu = (f) => { setFilter(f); navigate("menu"); };
    const lassi = MENU.find((m) => m.id === "mango-lassi");
    const wings = MENU.find((m) => m.id === "desi-wings");
    const RAIL = [
        { id: "hero", label: "Top" }, { id: "explore", label: "Explore" }, { id: "special", label: "Specials" },
        { id: "deal", label: "Deal" }, { id: "love", label: "Reviews" }, { id: "locs", label: "Locations" },
    ];
    return (React.createElement("main", { id: "main" },
        React.createElement(ProgressRail, { ids: RAIL }),
        React.createElement("section", { className: "hero", id: "hero" },
            React.createElement(EmberField, null),
            React.createElement("div", { className: "hero-grid" },
                React.createElement("div", null,
                    React.createElement(Reveal, { delay: 60 },
                        React.createElement("span", { className: "status glass " + (status.isOpen ? "" : "closed") },
                            React.createElement("span", { className: "dot" }),
                            " ",
                            status.label,
                            " \u00B7 Jarry flagship")),
                    React.createElement("h1", { className: "disp hero-h", style: { marginTop: 26 } },
                        React.createElement("span", { className: "ln" },
                            React.createElement(SplitText, { text: "PIZZA,", baseDelay: 150 }),
                            " ",
                            React.createElement(SplitText, { text: "REBORN", baseDelay: 420 })),
                        React.createElement("span", { className: "ln grad-text" },
                            React.createElement(SplitText, { text: "IN", baseDelay: 720, step: 26 }),
                            " ",
                            React.createElement(SplitText, { text: "MONTREAL.", baseDelay: 840, step: 40 }))),
                    React.createElement(Reveal, { delay: 1350 },
                        React.createElement("p", { className: "lede hero-sub" },
                            "Montr\u00E9al's Indian-fusion pizza \u2014 hand-stretched dough, tandoori spirit, real spice. Butter chicken to shahi paneer, Jarry to Queen Mary. ",
                            React.createElement("span", { className: "mint-text" }, "Le tandoor rencontre la 'za."))),
                    React.createElement(Reveal, { delay: 1450 },
                        React.createElement("div", { className: "hero-ctas" },
                            React.createElement(Magnetic, null,
                                React.createElement("button", { className: "btn btn-mint", onClick: () => goMenu("all") },
                                    "Order Online ",
                                    React.createElement(ArrowRight, { size: 17 }))),
                            React.createElement(Magnetic, null,
                                React.createElement("button", { className: "btn btn-ghost", onClick: () => navigate("locations") },
                                    React.createElement(MapPin, { size: 16 }),
                                    " Find a Location")))),
                    React.createElement(Reveal, { delay: 1550 },
                        React.createElement("div", { className: "hero-meta" },
                            React.createElement("span", null,
                                React.createElement("b", null,
                                    BRAND.rating,
                                    "\u2605"),
                                " \u00B7 ",
                                BRAND.reviews,
                                "+ Google reviews"),
                            React.createElement("span", null,
                                React.createElement("b", null, "3"),
                                " locations across MTL"),
                            React.createElement("span", null,
                                React.createElement("b", null,
                                    "Est. ",
                                    BRAND.est),
                                " \u00B7 ",
                                BRAND.price,
                                " / person")))),
                React.createElement(HeroPizza, null)),
            React.createElement("span", { className: "scroll-hint" }, "Scroll")),
        React.createElement(Marquee, { className: "mq-heat", speed: 26, items: [
                "Butter Chicken", "Tikka", "Tandoori", "MTL", "Shahi Paneer", "Mango Lassi", "Jarry St", "Est. 2020",
            ] }),
        React.createElement("section", { className: "section", id: "explore" },
            React.createElement("div", { className: "wrap" },
                React.createElement(Reveal, null,
                    React.createElement("span", { className: "eyebrow" }, "Explore the menu")),
                React.createElement(Reveal, { delay: 80 },
                    React.createElement("h2", { className: "disp h-sec" },
                        "Pick your ",
                        React.createElement("span", { className: "grad-text" }, "heat"))),
                React.createElement("div", { className: "tiles", style: { marginTop: 30 } }, CATEGORIES.map((c, i) => {
                    const Ic = c.icon;
                    return (React.createElement(Reveal, { key: c.id, delay: i * 70 },
                        React.createElement("button", { className: "tile", onClick: () => goMenu(c.filter), "aria-label": "Browse " + c.label },
                            React.createElement("span", { className: "t-ic" },
                                React.createElement(Ic, { size: 22, "aria-hidden": "true" })),
                            React.createElement("b", null, c.label),
                            React.createElement("span", null, c.blurb))));
                })))),
        React.createElement(Divider, null),
        React.createElement("section", { className: "section", id: "special", style: { paddingTop: 30 } },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 18 } },
                    React.createElement("div", null,
                        React.createElement(Reveal, null,
                            React.createElement("span", { className: "eyebrow" }, "Today's special")),
                        React.createElement(Reveal, { delay: 80 },
                            React.createElement("h2", { className: "disp h-sec", style: { marginBottom: 0 } },
                                "Straight from",
                                React.createElement("br", null),
                                "the ",
                                React.createElement("span", { className: "grad-text" }, "flame")))),
                    React.createElement(Reveal, { delay: 140 },
                        React.createElement("div", { className: "tab-row", role: "tablist", "aria-label": "Special categories" }, specialTabs.map((t) => (React.createElement("button", { key: t.id, role: "tab", "aria-selected": tab === t.id, className: "tab " + (tab === t.id ? "on" : ""), onClick: () => setTab(t.id) }, t.label)))))),
                React.createElement("div", { className: "m-grid", key: tab }, cur.items.map((m, i) => (React.createElement(MenuCard, { key: m.id, item: m, addToCart: addToCart, delay: i * 90 })))),
                React.createElement(Reveal, { delay: 120 },
                    React.createElement("div", { style: { textAlign: "center", marginTop: 36 } },
                        React.createElement("button", { className: "btn btn-ghost", onClick: () => goMenu("all") },
                            "Full menu & ordering ",
                            React.createElement(ArrowUpRight, { size: 16 })))))),
        React.createElement(Marquee, { className: "mq-mint", speed: 20, items: [
                "Free signature dip with every large pizza", "Code DIPIT26", "Walk-in & pickup · both locations",
            ] }),
        React.createElement("section", { className: "section", id: "deal" },
            React.createElement("div", { className: "wrap" },
                React.createElement(Reveal, null,
                    React.createElement("div", { className: "deal-box g-border-glass" },
                        React.createElement("div", { className: "blob", style: { width: 340, height: 340, right: -80, top: -110, background: "rgba(176,19,90,.5)" } }),
                        React.createElement("div", { className: "blob", style: { width: 260, height: 260, left: -70, bottom: -110, background: "rgba(255,158,27,.4)" } }),
                        React.createElement("div", { style: { position: "relative", display: "grid", gap: 22, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "center" } },
                            React.createElement("div", null,
                                React.createElement("span", { className: "eyebrow" },
                                    React.createElement(BadgePercent, { size: 14 }),
                                    " Deal of the day"),
                                React.createElement("h2", { className: "disp", style: { fontSize: "clamp(1.9rem,4.4vw,3.4rem)", margin: "14px 0 12px" } },
                                    "Free dip.",
                                    React.createElement("br", null),
                                    React.createElement("span", { className: "grad-text" }, "Every large.")),
                                React.createElement("p", { className: "lede", style: { fontSize: 15.5 } },
                                    PROMO.title,
                                    ". ",
                                    PROMO.terms,
                                    " Tap the code, apply it in your cart, and the dip rides free.")),
                            React.createElement("div", { style: { display: "grid", gap: 16, justifyItems: "start" } },
                                React.createElement(CopyCode, { addToast: addToast }),
                                React.createElement("button", { className: "btn btn-heat btn-sm", onClick: () => goMenu("pizza") },
                                    "Grab a large pizza ",
                                    React.createElement(ArrowRight, { size: 15 })))))))),
        React.createElement("section", { className: "section", id: "features", style: { paddingTop: 0 } },
            React.createElement("div", { className: "wrap feat" },
                React.createElement(Reveal, null,
                    React.createElement("div", { className: "f-panel g-border" },
                        React.createElement("div", { className: "blob", style: { width: 300, height: 300, right: -60, top: -90, background: "rgba(255,158,27,.55)" } }),
                        React.createElement("div", { className: "blob", style: { width: 180, height: 180, right: 90, top: 30, background: "rgba(124,255,178,.3)" } }),
                        React.createElement(Foto, { src: IMAGES.panels.lassi, alt: "A tall glass of mango lassi" }),
                        React.createElement("div", { className: "f-ov", "aria-hidden": "true" }),
                        React.createElement("span", { className: "eyebrow" }, "Signature sip"),
                        React.createElement("h3", { className: "disp" },
                            "Mango bliss",
                            React.createElement("br", null),
                            "in a glass!"),
                        React.createElement("p", { className: "lede", style: { fontSize: 15 } }, "Thick, ice-cold lassi made with real Alphonso pulp \u2014 the only thing that outruns our spice."),
                        React.createElement("div", null,
                            React.createElement("button", { className: "add-btn", onClick: () => addToCart(lassi, 0, 1) },
                                React.createElement(Plus, { size: 15 }),
                                " Add Mango Lassi \u00B7 ",
                                fmt(lassi.sizes[0].p))))),
                React.createElement(Reveal, { delay: 120 },
                    React.createElement("div", { className: "f-panel g-border" },
                        React.createElement("div", { className: "blob", style: { width: 320, height: 320, left: -80, bottom: -120, background: "rgba(230,59,46,.55)" } }),
                        React.createElement(Foto, { src: IMAGES.panels.wings, alt: "Tandoori-glazed chicken wings" }),
                        React.createElement("div", { className: "f-ov", "aria-hidden": "true" }),
                        React.createElement("span", { className: "eyebrow" }, "Spice check"),
                        React.createElement("h3", { className: "disp" },
                            "Handle",
                            React.createElement("br", null),
                            "the heat? \uD83D\uDD25"),
                        React.createElement("p", { className: "lede", style: { fontSize: 15 } }, "Desi Fire Wings \u2014 a spicy flavour explosion in chili-garlic tandoori glaze."),
                        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" } },
                            React.createElement(SpiceMeter, { level: 3, size: 17 }),
                            React.createElement("button", { className: "add-btn", onClick: () => addToCart(wings, 0, 1) },
                                React.createElement(Plus, { size: 15 }),
                                " Add 6 pc \u00B7 ",
                                fmt(wings.sizes[0].p))))))),
        React.createElement("section", { className: "section", style: { paddingTop: 0 } },
            React.createElement("div", { className: "wrap stats" }, [
                { v: React.createElement(Counter, { to: 990, suffix: "+" }), l: "Google reviews" },
                { v: React.createElement(Counter, { to: 4.5, decimals: 1, suffix: "\u2605" }), l: "Average rating" },
                { v: React.createElement(Counter, { to: 2 }), l: "Montréal locations" },
                { v: React.createElement(Counter, { to: 2020, duration: 1800 }), l: "Firing since" },
            ].map((s, i) => (React.createElement(Reveal, { key: i, delay: i * 90 },
                React.createElement("div", { className: "stat glass card-r" },
                    React.createElement("b", { className: "grad-text" }, s.v),
                    React.createElement("span", null, s.l))))))),
        React.createElement(Divider, null),
        React.createElement("section", { className: "section", id: "love", style: { paddingTop: 40 } },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 18, marginBottom: 30 } },
                    React.createElement("div", null,
                        React.createElement(Reveal, null,
                            React.createElement("span", { className: "eyebrow" }, "Word on the street")),
                        React.createElement(Reveal, { delay: 80 },
                            React.createElement("h2", { className: "disp h-sec", style: { marginBottom: 0 } },
                                "Montr\u00E9al ",
                                React.createElement("span", { className: "grad-text" }, "approves")))),
                    React.createElement(Reveal, { delay: 140 },
                        React.createElement("a", { className: "pill-link", href: BRAND.googleReviews, target: "_blank", rel: "noreferrer" },
                            React.createElement(Stars, { n: 5, size: 13 }),
                            " ",
                            BRAND.rating,
                            " \u00B7 ",
                            BRAND.reviews,
                            "+ Google reviews ",
                            React.createElement(ArrowUpRight, { size: 14 })))),
                React.createElement(Reveal, { delay: 100 },
                    React.createElement(Testimonials, null)))),
        React.createElement("section", { className: "section", id: "locs", style: { paddingTop: 20 } },
            React.createElement("div", { className: "wrap" },
                React.createElement(Reveal, null,
                    React.createElement("span", { className: "eyebrow" }, "Three tandoors, one city")),
                React.createElement(Reveal, { delay: 80 },
                    React.createElement("h2", { className: "disp h-sec" },
                        "Find your ",
                        React.createElement("span", { className: "grad-text" }, "flame"))),
                React.createElement("div", { className: "loc-grid", style: { marginTop: 26 } }, LOCATIONS.map((l, i) => {
                    const st = openStatus(l);
                    return (React.createElement(Reveal, { key: l.id, delay: i * 100 },
                        React.createElement("div", { className: "loc-card glass" },
                            React.createElement("div", { className: "loc-map" },
                                React.createElement("span", { className: "street", style: { top: "38%" } }),
                                React.createElement("span", { className: "street", style: { top: "66%" } }),
                                React.createElement(Foto, { src: IMAGES.locations[l.id], alt: "Inside Pizza Desi " + l.name }),
                                React.createElement("span", { className: "lm-ov", "aria-hidden": "true" }),
                                React.createElement(MapPin, { className: "pin", size: 30, "aria-hidden": "true" })),
                            React.createElement("div", { className: "loc-body" },
                                React.createElement("div", null,
                                    React.createElement("b", { className: "disp", style: { fontSize: 17 } }, l.name),
                                    React.createElement("span", { style: { color: "var(--saffron)", fontSize: 12.5, marginLeft: 10, letterSpacing: ".12em", textTransform: "uppercase" } }, l.sub)),
                                React.createElement("p", { style: { fontSize: 14, color: "var(--cream-60)", lineHeight: 1.55 } }, l.address),
                                React.createElement("span", { style: { fontSize: 13, color: st.isOpen ? "var(--mint)" : "var(--chili)", display: "flex", gap: 7, alignItems: "center" } },
                                    React.createElement(Clock, { size: 13 }),
                                    " ",
                                    st.label),
                                React.createElement("div", { className: "loc-links" },
                                    React.createElement("a", { className: "pill-link", href: "tel:" + l.tel },
                                        React.createElement(Phone, { size: 14 }),
                                        " Call"),
                                    React.createElement("a", { className: "pill-link", href: mapsUrl(l.address), target: "_blank", rel: "noreferrer" },
                                        React.createElement(Navigation, { size: 14 }),
                                        " Directions"))))));
                })))),
        React.createElement("section", { className: "section", id: "insta", style: { paddingTop: 10 } },
            React.createElement("div", { className: "wrap" },
                React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 18, marginBottom: 26 } },
                    React.createElement("div", null,
                        React.createElement(Reveal, null,
                            React.createElement("span", { className: "eyebrow" }, "On the feed")),
                        React.createElement(Reveal, { delay: 80 },
                            React.createElement("h2", { className: "disp h-sec", style: { marginBottom: 0 } }, BRAND.instaHandle))),
                    React.createElement(Reveal, { delay: 140 },
                        React.createElement("a", { className: "pill-link", href: BRAND.instagram, target: "_blank", rel: "noreferrer" },
                            React.createElement(Instagram, { size: 15 }),
                            " Follow us ",
                            React.createElement(ArrowUpRight, { size: 14 })))),
                React.createElement(Reveal, { delay: 100 },
                    React.createElement("div", { className: "ig-strip", tabIndex: 0, "aria-label": "Instagram highlights \u2014 scroll horizontally" }, ["fusion", "drinks", "chicken", "classic", "burgers", "desserts"].map((cat, i) => {
                        const [a, b] = DISH_PALETTES[cat];
                        return (React.createElement("a", { key: i, className: "ig-tile", href: BRAND.instagram, target: "_blank", rel: "noreferrer", style: { background: `radial-gradient(120% 130% at 50% 115%, ${a}, transparent 62%), radial-gradient(90% 90% at 85% -10%, ${b}, transparent 60%), var(--ink-3)` }, "aria-label": "See " + cat + " posts on Instagram" },
                            React.createElement(DishGlyph, { cat: cat, uid: "ig" + i }),
                            React.createElement(Foto, { src: IMAGES.insta[i], alt: "" }),
                            React.createElement("span", { className: "ig-ov" },
                                React.createElement(Instagram, { size: 16, style: { marginRight: 8 } }),
                                " VIEW POST")));
                    })))))));
}
/* ============================================================
   MENU / ORDER ONLINE PAGE
   ============================================================ */
function MenuPage({ addToCart, filter, setFilter }) {
    const items = useMemo(() => {
        if (filter === "all")
            return MENU;
        if (filter === "pizza")
            return MENU.filter((m) => PIZZA_CATS.includes(m.cat));
        if (filter === "veg")
            return MENU.filter((m) => m.veg);
        if (filter === "fusion")
            return MENU.filter((m) => m.cat === "fusion");
        return MENU.filter((m) => m.cat === filter);
    }, [filter]);
    return (React.createElement("main", { id: "main", className: "section", style: { paddingTop: 140 } },
        React.createElement("div", { className: "wrap" },
            React.createElement("span", { className: "eyebrow" }, "Menu \u00B7 Order online"),
            React.createElement("h1", { className: "disp", style: { fontSize: "clamp(2.6rem,7vw,5.4rem)", margin: "14px 0 10px" } },
                "The full ",
                React.createElement("span", { className: "grad-text" }, "tandoor")),
            React.createElement("p", { className: "lede", style: { marginBottom: 30 } },
                "Every pie hand-stretched, every sauce made in-house. Pick a size, stack the cart, and don't forget code ",
                React.createElement("b", { className: "mint-text" }, PROMO.code),
                " for a free dip with any large."),
            React.createElement("div", { className: "f-row", role: "tablist", "aria-label": "Menu filters" }, FILTERS.map((f) => (React.createElement("button", { key: f.id, role: "tab", "aria-selected": filter === f.id, className: "f-pill " + (filter === f.id ? "on" : ""), onClick: () => setFilter(f.id) }, f.label)))),
            React.createElement("div", { className: "m-grid", key: filter }, items.map((m, i) => (React.createElement(MenuCard, { key: m.id, item: m, addToCart: addToCart, delay: Math.min(i, 8) * 60 })))),
            items.length === 0 && (React.createElement("p", { style: { color: "var(--cream-60)", marginTop: 40, textAlign: "center" } }, "Nothing in this category yet \u2014 try another filter.")))));
}
/* ============================================================
   ABOUT PAGE
   ============================================================ */
const TIMELINE = [
    { y: "2020", t: "The first tandoor fires up", p: "Pizza Desi opens on Jarry St W with one oven, one idea: the comfort of pizza, the fire of desi cooking." },
    { y: "2021", t: "Butter chicken meets mozzarella", p: "The signature fusion line lands — Butter Chicken, Chicken Tikka, Shahi Paneer, Paneer Tikka — and Montréal takes notice." },
    { y: "2023", t: "Queen Mary joins the family", p: "A second kitchen opens in Côte-des-Neiges to keep up with the west side." },
    { y: "2025", t: "990+ reviews strong", p: "Montréal keeps coming back — a 4.5★ average across nearly a thousand Google reviews." },
    { y: "2026", t: "990+ reviews strong", p: "A 4.5★ average across nearly a thousand Google reviews — and we're just heating up." },
];
function About({ navigate }) {
    return (React.createElement("main", { id: "main", className: "section", style: { paddingTop: 140 } },
        React.createElement("div", { className: "wrap" },
            React.createElement("div", { className: "grid2", style: { alignItems: "flex-start" } },
                React.createElement("div", null,
                    React.createElement("span", { className: "eyebrow" }, "Our story"),
                    React.createElement("h1", { className: "disp", style: { fontSize: "clamp(2.6rem,6.4vw,5rem)", margin: "14px 0 20px" } },
                        "Born in MTL.",
                        React.createElement("br", null),
                        "Raised in the ",
                        React.createElement("span", { className: "grad-text" }, "tandoor.")),
                    React.createElement("p", { className: "lede", style: { marginBottom: 18 } }, "Pizza Desi started in 2020 with a simple bet: that Montr\u00E9al \u2014 a city that already loves its pizza all-dressed \u2014 was ready for pies with tandoori spirit. Hand-stretched dough, slow-simmered makhani, paneer grilled over real heat."),
                    React.createElement("p", { className: "lede", style: { marginBottom: 30 } }, "Six years later, the bet paid off. We're the city's premier destination for bold South Asian fusion pizza, from our Jarry flagship to Queen Mary."),
                    React.createElement("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", marginBottom: 40 } }, [
                        { ic: Flame, t: "Hand-crafted", p: "Dough stretched daily, pies built to order — never off a line." },
                        { ic: Sparkles, t: "Authentic spices", p: "Whole-spice masalas ground in-house; heat you can dial 1–3." },
                        { ic: Award, t: "Fusion first", p: "Desi classics reimagined on a crust that's crispy outside, soft inside." },
                    ].map((v, i) => {
                        const Ic = v.ic;
                        return (React.createElement(Reveal, { key: i, delay: i * 90 },
                            React.createElement("div", { className: "glass card-r", style: { padding: "22px 20px" } },
                                React.createElement("span", { className: "t-ic", style: { width: 42, height: 42, borderRadius: 11, display: "grid", placeItems: "center", background: "rgba(255,158,27,.12)", color: "var(--saffron)", marginBottom: 12 } },
                                    React.createElement(Ic, { size: 20 })),
                                React.createElement("b", { style: { display: "block", marginBottom: 5 } }, v.t),
                                React.createElement("span", { style: { fontSize: 13.5, color: "var(--cream-60)" } }, v.p))));
                    })),
                    React.createElement(Magnetic, null,
                        React.createElement("button", { className: "btn btn-mint", onClick: () => navigate("menu") },
                            "Taste the story ",
                            React.createElement(ArrowRight, { size: 16 })))),
                React.createElement("div", null,
                    React.createElement(Reveal, null,
                        React.createElement("div", { className: "g-border-glass card-r", style: { padding: "clamp(24px,3vw,40px)", marginBottom: 26 } },
                            React.createElement("span", { className: "eyebrow", style: { marginBottom: 20, display: "inline-flex" } }, "The timeline"),
                            React.createElement("div", { className: "tl", style: { marginTop: 20 } }, TIMELINE.map((t, i) => (React.createElement(Reveal, { key: i, delay: i * 110, className: "tl-i" },
                                React.createElement("b", null, t.y),
                                React.createElement("h4", null, t.t),
                                React.createElement("p", null, t.p))))))),
                    React.createElement(Reveal, { delay: 120 },
                        React.createElement("div", { className: "card-r", style: { position: "relative", overflow: "hidden" } },
                            React.createElement(DishVisual, { cat: "fusion", img: IMAGES.about, alt: "Hands stretching fresh pizza dough in flour", cursorOrder: false })),
                        React.createElement("p", { style: { fontSize: 12.5, color: "var(--cream-35)", marginTop: 10 } }, "Every pie starts here \u2014 dough hand-stretched daily at both kitchens.")))))));
}
/* ============================================================
   LOCATIONS PAGE
   ============================================================ */
function Locations({ navigate, setLocId }) {
    return (React.createElement("main", { id: "main", className: "section", style: { paddingTop: 140 } },
        React.createElement("div", { className: "wrap" },
            React.createElement("span", { className: "eyebrow" }, "Locations"),
            React.createElement("h1", { className: "disp", style: { fontSize: "clamp(2.6rem,7vw,5.4rem)", margin: "14px 0 10px" } },
                "Three ",
                React.createElement("span", { className: "grad-text" }, "tandoors")),
            React.createElement("p", { className: "lede", style: { marginBottom: 36 } }, "Jarry is the flagship and Queen Mary covers the west. Dine-in, takeout and delivery at both."),
            React.createElement("div", { className: "loc-grid" }, LOCATIONS.map((l, i) => {
                const st = openStatus(l);
                return (React.createElement(Reveal, { key: l.id, delay: i * 100 },
                    React.createElement("div", { className: "loc-card g-border" },
                        React.createElement("div", { className: "loc-map", style: { height: 190 } },
                            React.createElement("span", { className: "street", style: { top: "30%" } }),
                            React.createElement("span", { className: "street", style: { top: "56%" } }),
                            React.createElement("span", { className: "street", style: { top: "80%" } }),
                            React.createElement(Foto, { src: IMAGES.locations[l.id], alt: "Inside Pizza Desi " + l.name }),
                            React.createElement("span", { className: "lm-ov", "aria-hidden": "true" }),
                            React.createElement(MapPin, { className: "pin", size: 34, "aria-hidden": "true" })),
                        React.createElement("div", { className: "loc-body" },
                            React.createElement("div", null,
                                React.createElement("b", { className: "disp", style: { fontSize: 19 } }, l.name),
                                React.createElement("div", { style: { color: "var(--saffron)", fontSize: 12.5, letterSpacing: ".14em", textTransform: "uppercase", marginTop: 4 } }, l.sub)),
                            React.createElement("p", { style: { fontSize: 14.5, color: "var(--cream-60)", lineHeight: 1.6 } }, l.address),
                            React.createElement("div", { style: { display: "grid", gap: 8, fontSize: 13.5 } },
                                React.createElement("span", { style: { display: "flex", gap: 8, alignItems: "center", color: st.isOpen ? "var(--mint)" : "var(--chili)" } },
                                    React.createElement(Clock, { size: 14 }),
                                    " ",
                                    st.label),
                                React.createElement("a", { href: "tel:" + l.tel, style: { display: "flex", gap: 8, alignItems: "center", color: "var(--cream-60)" } },
                                    React.createElement(Phone, { size: 14 }),
                                    " ",
                                    l.phone),
                                React.createElement("span", { style: { display: "flex", gap: 8, alignItems: "center", color: "var(--cream-60)" } },
                                    React.createElement(Store, { size: 14 }),
                                    " Dine-in \u00B7 Takeout \u00B7 Delivery")),
                            React.createElement("div", { className: "loc-links" },
                                React.createElement("a", { className: "pill-link", href: mapsUrl(l.address), target: "_blank", rel: "noreferrer" },
                                    React.createElement(Navigation, { size: 14 }),
                                    " Get directions"),
                                React.createElement("a", { className: "pill-link", href: DELIVERY.ubereats[l.id], target: "_blank", rel: "noreferrer" },
                                    React.createElement("span", { className: "dlv-dot", style: { background: "#06C167" } }),
                                    " Uber Eats"),
                                React.createElement("a", { className: "pill-link", href: DELIVERY.doordash[l.id] || DELIVERY.doordash.all, target: "_blank", rel: "noreferrer" },
                                    React.createElement("span", { className: "dlv-dot", style: { background: "#FF3008" } }),
                                    " DoorDash"),
                                React.createElement("a", { className: "pill-link", href: "tel:" + l.tel },
                                    React.createElement(Phone, { size: 14 }),
                                    " Call")),
                            React.createElement("button", { className: "btn btn-heat btn-sm", style: { marginTop: 12, width: "100%" }, onClick: () => { setLocId(l.id); navigate("menu"); } },
                                "Order from ",
                                l.name,
                                " ",
                                React.createElement(ArrowRight, { size: 15 }))))));
            })),
            React.createElement(Reveal, { delay: 140 },
                React.createElement("p", { style: { marginTop: 26, fontSize: 13, color: "var(--cream-35)" } }, "Interactive Google Maps embeds are sandboxed out of this preview \u2014 \"Get directions\" opens each address in Google Maps.")))));
}
/* ============================================================
   FRANCHISE PAGE
   ============================================================ */
function Franchise() {
    const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", msg: "" });
    const [errs, setErrs] = useState({});
    const [done, setDone] = useState(false);
    const F = (k) => (e) => setForm({ ...form, [k]: e.target.value });
    const submit = (ev) => {
        ev.preventDefault();
        const e = {};
        if (form.name.trim().length < 2)
            e.name = "Please enter your name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
            e.email = "Enter a valid email.";
        if (!/^[\d\s()+-]{10,}$/.test(form.phone.trim()))
            e.phone = "Enter a valid phone number.";
        if (form.city.trim().length < 2)
            e.city = "Which city are you eyeing?";
        setErrs(e);
        if (Object.keys(e).length === 0)
            setDone(true);
    };
    return (React.createElement("main", { id: "main", className: "section", style: { paddingTop: 140 } },
        React.createElement("div", { className: "wrap grid2", style: { alignItems: "flex-start" } },
            React.createElement("div", null,
                React.createElement("span", { className: "eyebrow" }, "Franchise"),
                React.createElement("h1", { className: "disp", style: { fontSize: "clamp(2.6rem,6.4vw,5rem)", margin: "14px 0 20px" } },
                    "Bring the fire",
                    React.createElement("br", null),
                    "to ",
                    React.createElement("span", { className: "grad-text" }, "your city")),
                React.createElement("p", { className: "lede", style: { marginBottom: 34 } }, "Three locations and growing \u2014 a 4.5\u2605 brand with 990+ reviews, a proven fusion menu, and a concept Montr\u00E9al can't stop talking about. The next tandoor could be yours."),
                React.createElement("div", { style: { display: "grid", gap: 14, gridTemplateColumns: "1fr 1fr" } }, [
                    { ic: TrendingUp, t: "Proven demand", p: "Est. 2020 → 3 stores in 6 years, all corporately profitable." },
                    { ic: Users, t: "Full training", p: "Recipes, tandoor technique, ops playbooks and launch support." },
                    { ic: Flame, t: "Distinct brand", p: "Indian-fusion pizza owns a lane no chain can copy overnight." },
                    { ic: Globe, t: "Flexible formats", p: "Counter takeout, full dine-in, or the & Bar concept." },
                ].map((b, i) => {
                    const Ic = b.ic;
                    return (React.createElement(Reveal, { key: i, delay: i * 80 },
                        React.createElement("div", { className: "glass card-r", style: { padding: "20px 18px", height: "100%" } },
                            React.createElement(Ic, { size: 20, color: "var(--saffron)", style: { marginBottom: 10 } }),
                            React.createElement("b", { style: { display: "block", marginBottom: 4, fontSize: 15 } }, b.t),
                            React.createElement("span", { style: { fontSize: 13, color: "var(--cream-60)" } }, b.p))));
                }))),
            React.createElement(Reveal, { delay: 100 },
                React.createElement("div", { className: "g-border-glass card-r", style: { padding: "clamp(24px,3vw,38px)" } }, done ? (React.createElement("div", { className: "conf" },
                    React.createElement("div", { className: "ok" },
                        React.createElement(Check, { size: 34 })),
                    React.createElement("h3", { className: "disp", style: { fontSize: 22 } }, "Inquiry received!"),
                    React.createElement("p", { style: { color: "var(--cream-60)", fontSize: 14.5 } },
                        "Thanks ",
                        form.name.split(" ")[0],
                        " \u2014 our franchise team will reach out within 2 business days."))) : (React.createElement("form", { onSubmit: submit, noValidate: true },
                    React.createElement("h3", { className: "disp", style: { fontSize: 20, marginBottom: 20 } }, "Franchise inquiry"),
                    React.createElement("div", { className: "fld " + (errs.name ? "err" : "") },
                        React.createElement("label", { htmlFor: "fr-name" }, "Full name *"),
                        React.createElement("input", { id: "fr-name", value: form.name, onChange: F("name"), autoComplete: "name" }),
                        errs.name && React.createElement("span", { className: "f-err" },
                            React.createElement(AlertCircle, { size: 13 }),
                            errs.name)),
                    React.createElement("div", { className: "form-2" },
                        React.createElement("div", { className: "fld " + (errs.email ? "err" : "") },
                            React.createElement("label", { htmlFor: "fr-email" }, "Email *"),
                            React.createElement("input", { id: "fr-email", value: form.email, onChange: F("email"), inputMode: "email" }),
                            errs.email && React.createElement("span", { className: "f-err" },
                                React.createElement(AlertCircle, { size: 13 }),
                                errs.email)),
                        React.createElement("div", { className: "fld " + (errs.phone ? "err" : "") },
                            React.createElement("label", { htmlFor: "fr-phone" }, "Phone *"),
                            React.createElement("input", { id: "fr-phone", value: form.phone, onChange: F("phone"), inputMode: "tel" }),
                            errs.phone && React.createElement("span", { className: "f-err" },
                                React.createElement(AlertCircle, { size: 13 }),
                                errs.phone))),
                    React.createElement("div", { className: "fld " + (errs.city ? "err" : "") },
                        React.createElement("label", { htmlFor: "fr-city" }, "Target city / neighbourhood *"),
                        React.createElement("input", { id: "fr-city", value: form.city, onChange: F("city"), placeholder: "Laval, Toronto, Ottawa\u2026" }),
                        errs.city && React.createElement("span", { className: "f-err" },
                            React.createElement(AlertCircle, { size: 13 }),
                            errs.city)),
                    React.createElement("div", { className: "fld" },
                        React.createElement("label", { htmlFor: "fr-msg" }, "Tell us about you"),
                        React.createElement("textarea", { id: "fr-msg", rows: 3, value: form.msg, onChange: F("msg"), placeholder: "Restaurant experience, budget range, timeline\u2026" })),
                    React.createElement("button", { type: "submit", className: "btn btn-mint", style: { width: "100%" } },
                        "Send inquiry ",
                        React.createElement(Send, { size: 15 })))))))));
}
/* ============================================================
   CONTACT PAGE
   ============================================================ */
function Contact() {
    const [form, setForm] = useState({ name: "", email: "", phone: "", msg: "" });
    const [errs, setErrs] = useState({});
    const [done, setDone] = useState(false);
    const F = (k) => (e) => setForm({ ...form, [k]: e.target.value });
    const submit = (ev) => {
        ev.preventDefault();
        const e = {};
        if (form.name.trim().length < 2)
            e.name = "Please enter your name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
            e.email = "Enter a valid email.";
        if (form.phone.trim() && !/^[\d\s()+-]{10,}$/.test(form.phone.trim()))
            e.phone = "Enter a valid phone number.";
        if (form.msg.trim().length < 5)
            e.msg = "Tell us a little more.";
        setErrs(e);
        if (Object.keys(e).length === 0)
            setDone(true);
    };
    return (React.createElement("main", { id: "main", className: "section", style: { paddingTop: 140 } },
        React.createElement("div", { className: "wrap grid2", style: { alignItems: "flex-start" } },
            React.createElement("div", null,
                React.createElement("span", { className: "eyebrow" }, "Contact"),
                React.createElement("h1", { className: "disp", style: { fontSize: "clamp(2.6rem,6.4vw,5rem)", margin: "14px 0 20px" } },
                    "Say ",
                    React.createElement("span", { className: "grad-text" }, "salut")),
                React.createElement("p", { className: "lede", style: { marginBottom: 30 } }, "Feedback, catering, events, or just craving advice \u2014 reach any kitchen directly or drop us a note."),
                React.createElement("div", { style: { display: "grid", gap: 12 } },
                    LOCATIONS.map((l) => (React.createElement("a", { key: l.id, className: "glass card-r", href: "tel:" + l.tel, style: { padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 } },
                        React.createElement("span", null,
                            React.createElement("b", { style: { fontSize: 15 } }, l.name),
                            React.createElement("span", { style: { color: "var(--cream-60)", fontSize: 13 } },
                                " \u00B7 ",
                                l.sub)),
                        React.createElement("span", { className: "mint-text", style: { display: "flex", gap: 8, alignItems: "center", fontSize: 14, whiteSpace: "nowrap" } },
                            React.createElement(Phone, { size: 14 }),
                            " ",
                            l.phone)))),
                    React.createElement("a", { className: "glass card-r", href: BRAND.instagram, target: "_blank", rel: "noreferrer", style: { padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" } },
                        React.createElement("b", { style: { fontSize: 15 } }, "Instagram"),
                        React.createElement("span", { className: "mint-text", style: { display: "flex", gap: 8, alignItems: "center", fontSize: 14 } },
                            React.createElement(Instagram, { size: 14 }),
                            " ",
                            BRAND.instaHandle)))),
            React.createElement(Reveal, { delay: 100 },
                React.createElement("div", { className: "g-border-glass card-r", style: { padding: "clamp(24px,3vw,38px)" } }, done ? (React.createElement("div", { className: "conf" },
                    React.createElement("div", { className: "ok" },
                        React.createElement(Check, { size: 34 })),
                    React.createElement("h3", { className: "disp", style: { fontSize: 22 } }, "Message sent!"),
                    React.createElement("p", { style: { color: "var(--cream-60)", fontSize: 14.5 } },
                        "Merci, ",
                        form.name.split(" ")[0],
                        " \u2014 we'll get back to you shortly."))) : (React.createElement("form", { onSubmit: submit, noValidate: true },
                    React.createElement("h3", { className: "disp", style: { fontSize: 20, marginBottom: 20 } }, "Send a message"),
                    React.createElement("div", { className: "fld " + (errs.name ? "err" : "") },
                        React.createElement("label", { htmlFor: "ct-name" }, "Name *"),
                        React.createElement("input", { id: "ct-name", value: form.name, onChange: F("name"), autoComplete: "name" }),
                        errs.name && React.createElement("span", { className: "f-err" },
                            React.createElement(AlertCircle, { size: 13 }),
                            errs.name)),
                    React.createElement("div", { className: "form-2" },
                        React.createElement("div", { className: "fld " + (errs.email ? "err" : "") },
                            React.createElement("label", { htmlFor: "ct-email" }, "Email *"),
                            React.createElement("input", { id: "ct-email", value: form.email, onChange: F("email"), inputMode: "email" }),
                            errs.email && React.createElement("span", { className: "f-err" },
                                React.createElement(AlertCircle, { size: 13 }),
                                errs.email)),
                        React.createElement("div", { className: "fld " + (errs.phone ? "err" : "") },
                            React.createElement("label", { htmlFor: "ct-phone" }, "Phone (optional)"),
                            React.createElement("input", { id: "ct-phone", value: form.phone, onChange: F("phone"), inputMode: "tel" }),
                            errs.phone && React.createElement("span", { className: "f-err" },
                                React.createElement(AlertCircle, { size: 13 }),
                                errs.phone))),
                    React.createElement("div", { className: "fld " + (errs.msg ? "err" : "") },
                        React.createElement("label", { htmlFor: "ct-msg" }, "Message *"),
                        React.createElement("textarea", { id: "ct-msg", rows: 4, value: form.msg, onChange: F("msg"), placeholder: "Catering for 40? Feedback on the wings? We're listening." }),
                        errs.msg && React.createElement("span", { className: "f-err" },
                            React.createElement(AlertCircle, { size: 13 }),
                            errs.msg)),
                    React.createElement("button", { type: "submit", className: "btn btn-mint", style: { width: "100%" } },
                        "Send message ",
                        React.createElement(Mail, { size: 15 })))))))));
}
/* ============================================================
   FOOTER
   ============================================================ */
function Footer({ navigate, openLegal }) {
    return (React.createElement("footer", { className: "foot" },
        React.createElement("div", { className: "wrap" },
            React.createElement("div", { className: "foot-grid" },
                React.createElement("div", null,
                    React.createElement("span", { className: "logo", style: { marginBottom: 16 } },
                        React.createElement(BrandLogo, { size: 36 }),
                        React.createElement("span", null,
                            "Pizza\u00A0",
                            React.createElement("span", { className: "desi" }, "Desi"))),
                    React.createElement("p", { style: { fontSize: 14, color: "var(--cream-60)", maxWidth: "30ch", marginTop: 14 } },
                        BRAND.tagline,
                        ". Est. ",
                        BRAND.est,
                        ", Montr\u00E9al. The comfort of pizza, the fire of desi cooking."),
                    React.createElement("div", { className: "soc" },
                        React.createElement("a", { href: BRAND.instagram, target: "_blank", rel: "noreferrer", "aria-label": "Instagram" },
                            React.createElement(Instagram, { size: 17 })),
                        React.createElement("a", { href: BRAND.site, target: "_blank", rel: "noreferrer", "aria-label": "Website" },
                            React.createElement(Globe, { size: 17 })),
                        React.createElement("a", { href: "tel:" + LOCATIONS[0].tel, "aria-label": "Call the Jarry flagship" },
                            React.createElement(Phone, { size: 17 })))),
                React.createElement("div", null,
                    React.createElement("h5", null, "Menu"),
                    NAV_PAGES.map((p) => (React.createElement("button", { key: p.id, className: "foot-l", onClick: () => navigate(p.id) }, p.label)))),
                React.createElement("div", null,
                    React.createElement("h5", null, "Help"),
                    React.createElement("button", { className: "foot-l", onClick: () => navigate("about") }, "About"),
                    React.createElement("button", { className: "foot-l", onClick: () => navigate("franchise") }, "Franchise"),
                    React.createElement("button", { className: "foot-l", onClick: () => openLegal("faq") }, "FAQ"),
                    React.createElement("button", { className: "foot-l", onClick: () => openLegal("privacy") }, "Privacy"),
                    React.createElement("button", { className: "foot-l", onClick: () => openLegal("terms") }, "Terms"),
                    React.createElement("button", { className: "foot-l", onClick: () => navigate("contact") }, "Contact")),
                React.createElement("div", null,
                    React.createElement("h5", null, "Locations"),
                    LOCATIONS.map((l) => (React.createElement("div", { key: l.id, style: { marginBottom: 14 } },
                        React.createElement("b", { style: { fontSize: 14 } },
                            l.name,
                            " ",
                            React.createElement("span", { style: { color: "var(--cream-35)", fontWeight: 400 } },
                                "\u00B7 ",
                                l.sub)),
                        React.createElement("p", { style: { fontSize: 13, color: "var(--cream-60)" } }, l.address),
                        React.createElement("a", { href: "tel:" + l.tel, style: { fontSize: 13, color: "var(--mint)" } }, l.phone)))))),
            React.createElement("div", { style: { borderTop: "1px solid var(--line)", marginTop: 44, paddingTop: 22, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13, color: "var(--cream-35)" } },
                React.createElement("span", null, "\u00A9 2026 Pizza Desi Montr\u00E9al. All rights reserved."),
                React.createElement("span", null,
                    "4.5\u2605 \u00B7 990+ Google reviews \u00B7 ",
                    BRAND.price,
                    " per person")))));
}
/* ============================================================
   APP — routing, cart state, SEO, wipe
   ============================================================ */
function PizzaDesiApp() {
    const [page, setPage] = useState("home");
    const [wipe, setWipe] = useState("idle");
    const [cart, setCart] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [orderType, setOrderType] = useState("pickup");
    const [locId, setLocId] = useState("jarry");
    const [promo, setPromo] = useState(false);
    const [filter, setFilter] = useState("all");
    const [toast, setToast] = useState(null);
    const [bump, setBump] = useState(false);
    const [legal, setLegal] = useState(null);
    const reduced = useReducedMotion();
    const toastT = useRef(null);
    const wipeT = useRef([]);
    /* SEO — title + LocalBusiness JSON-LD for all locations.
       Skips injection when index.html already ships these statically (GitHub Pages build). */
    useEffect(() => {
        document.title = "Pizza Desi | Authentic Indian Fusion Pizza Montreal";
        const added = [];
        if (!document.querySelector('meta[name="description"]')) {
            const meta = document.createElement("meta");
            meta.name = "description";
            meta.content = "Montreal's premier Indian fusion & tandoori pizza — Butter Chicken, Chicken Tikka, Shahi Paneer. 2 locations: Jarry & Queen Mary. Order online for pickup or delivery.";
            document.head.appendChild(meta);
            added.push(meta);
        }
        if (!document.getElementById("pd-jsonld")) {
            const ld = document.createElement("script");
            ld.type = "application/ld+json";
            ld.id = "pd-jsonld";
            ld.textContent = JSON.stringify({
                "@context": "https://schema.org",
                "@graph": LOCATIONS.map((l) => ({
                    "@type": "Restaurant",
                    name: "Pizza Desi — " + l.name,
                    servesCuisine: ["Pizza", "Indian", "Fusion"],
                    priceRange: BRAND.price,
                    telephone: l.phone,
                    url: BRAND.site,
                    address: { "@type": "PostalAddress", streetAddress: l.address, addressLocality: "Montréal", addressRegion: "QC", addressCountry: "CA" },
                    aggregateRating: { "@type": "AggregateRating", ratingValue: BRAND.rating, reviewCount: BRAND.reviews },
                })),
            });
            document.head.appendChild(ld);
            added.push(ld);
        }
        return () => added.forEach((el) => document.head.removeChild(el));
    }, []);
    const navigate = useCallback((p) => {
        if (p === page) {
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
            return;
        }
        if (reduced) {
            setPage(p);
            window.scrollTo(0, 0);
            return;
        }
        setWipe("cover");
        wipeT.current.forEach(clearTimeout);
        wipeT.current = [
            setTimeout(() => { setPage(p); window.scrollTo(0, 0); setWipe("reveal"); }, 480),
            setTimeout(() => setWipe("idle"), 1060),
        ];
    }, [page, reduced]);
    useEffect(() => () => wipeT.current.forEach(clearTimeout), []);
    const addToast = useCallback((msg) => {
        setToast(msg);
        clearTimeout(toastT.current);
        toastT.current = setTimeout(() => setToast(null), 2200);
    }, []);
    const addToCart = useCallback((item, sizeIdx, qty) => {
        const s = item.sizes[sizeIdx];
        const key = item.id + "::" + s.l;
        setCart((c) => {
            const ex = c.find((i) => i.key === key);
            if (ex)
                return c.map((i) => (i.key === key ? { ...i, qty: Math.min(24, i.qty + qty) } : i));
            return [...c, {
                    key, id: item.id, name: item.name, size: s.l, unitPrice: s.p, qty,
                    cat: item.cat, isPizza: PIZZA_CATS.includes(item.cat),
                }];
        });
        addToast(qty + "× " + item.name + " added");
        setBump(true);
        setTimeout(() => setBump(false), 520);
    }, [addToast]);
    const setQty = useCallback((key, q) => {
        setCart((c) => q <= 0 ? c.filter((i) => i.key !== key) : c.map((i) => (i.key === key ? { ...i, qty: Math.min(24, q) } : i)));
    }, []);
    const removeItem = useCallback((key) => setCart((c) => c.filter((i) => i.key !== key)), []);
    const clearCart = useCallback(() => setCart([]), []);
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);
    return (React.createElement("div", { className: "pd-app" },
        React.createElement("style", null, CSS),
        React.createElement("a", { href: "#main", style: { position: "absolute", left: -9999, top: 0, zIndex: 999, background: "var(--mint)", color: "var(--ink)", padding: "10px 18px", borderRadius: 8, fontWeight: 700 }, onFocus: (e) => { e.currentTarget.style.left = "12px"; e.currentTarget.style.top = "12px"; }, onBlur: (e) => { e.currentTarget.style.left = "-9999px"; } }, "Skip to content"),
        React.createElement(CustomCursor, null),
        React.createElement(FlameWipe, { phase: wipe }),
        React.createElement(Navbar, { page: page, navigate: navigate, cartCount: cartCount, bump: bump, onCart: () => setCartOpen(true) }),
        page === "home" && React.createElement(Home, { navigate: navigate, addToCart: addToCart, addToast: addToast, setFilter: setFilter }),
        page === "menu" && React.createElement(MenuPage, { addToCart: addToCart, filter: filter, setFilter: setFilter }),
        page === "about" && React.createElement(About, { navigate: navigate }),
        page === "locations" && React.createElement(Locations, { navigate: navigate, setLocId: setLocId }),
        page === "franchise" && React.createElement(Franchise, null),
        page === "contact" && React.createElement(Contact, null),
        React.createElement(Footer, { navigate: navigate, openLegal: setLegal }),
        React.createElement(CartDrawer, { open: cartOpen, onClose: () => setCartOpen(false), cart: cart, setQty: setQty, removeItem: removeItem, clearCart: clearCart, orderType: orderType, setOrderType: setOrderType, locId: locId, setLocId: setLocId, promo: promo, setPromo: setPromo, addToast: addToast, navigate: navigate }),
        React.createElement(MobileOrderBar, { navigate: navigate, cart: cart, onCart: () => setCartOpen(true), hidden: cartOpen }),
        React.createElement(Toast, { msg: toast }),
        React.createElement(LegalModal, { kind: legal, onClose: () => setLegal(null) })));
}

var __root = document.getElementById("root");
ReactDOM.createRoot(__root).render(React.createElement(PizzaDesiApp));
})();
