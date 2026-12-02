// PRODUCTS — add a product by copying one block { ... } below and changing the values.
//   name      product name
//   cat       category key: tshirts, jerseys, pants, footwear, accessories, hoodies
//   price     normal price in taka
//   sale      discounted price (0 = no discount). The site shows the old price crossed out and the -% automatically
//   sizes     sizes customers can pick, e.g. ["S","M","L"]
//   soldOut   sizes that are out of stock, e.g. ["XL"]
//   colors    colour hex codes (names come from the colour list at the bottom)
//   badge     "New", "Sale", "Bestseller", "Limited Stock" or ""
//   photos    list of image paths, any number: ["images/products/a.jpg","images/products/b.jpg"]. Empty [] shows a placeholder tile
//   desc      the description shown on the product page
//   icon      emoji used only for the placeholder tile (when there are no photos)
//   rating    star rating shown on the card
// The LAST product in the list is shown FIRST on the site.
var PRODUCTS=[
  {
    name: "Pro Training T‑Shirt",
    cat: "tshirts",
    price: 850,
    sale: 690,
    sizes: ["S", "M", "L", "XL"],
    soldOut: ["XL"],
    colors: ["#141414", "#c9a227", "#d9d4c7"],
    badge: "New",
    photos: [],
    desc: "A lightweight training tee for workouts and everyday wear. Soft, breathable feel with a comfortable regular fit that moves with you.",
    icon: "👕",
    rating: 4.6
  },
  {
    name: "Classic Polo Shirt",
    cat: "tshirts",
    price: 1100,
    sale: 0,
    sizes: ["M", "L", "XL"],
    soldOut: [],
    colors: ["#1f3a5f", "#141414", "#e8e1d0"],
    badge: "",
    photos: [],
    desc: "A smart polo with a clean collar and a neat regular fit. Easy to wear to the market, to work or out with family.",
    icon: "👔",
    rating: 4.4
  },
  {
    name: "Zip Hoodie",
    cat: "hoodies",
    price: 2200,
    sale: 1850,
    sizes: ["M", "L", "XL", "XXL"],
    soldOut: ["XXL"],
    colors: ["#2b2a26", "#7a6a4f"],
    badge: "Bestseller",
    photos: [],
    desc: "A warm zip-up hoodie with a relaxed fit and front pockets. A good layer for cool mornings and evenings.",
    icon: "🧥",
    rating: 4.8
  },
  {
    name: "Everyday Fleece Hoodie",
    cat: "hoodies",
    price: 1950,
    sale: 0,
    sizes: ["S", "M", "L"],
    soldOut: [],
    colors: ["#d9d4c7", "#141414"],
    badge: "New",
    photos: [],
    desc: "A cosy everyday hoodie that feels soft and warm. Roomy, comfortable and easy to wear on cold days.",
    icon: "🧥",
    rating: 4.5
  },
  {
    name: "Track Pants",
    cat: "pants",
    price: 1400,
    sale: 0,
    sizes: ["S", "M", "L", "XL"],
    soldOut: ["S"],
    colors: ["#141414", "#4a4a4a"],
    badge: "",
    photos: [],
    desc: "Comfortable track pants with an easy fit. Good for sports, running and relaxing at home.",
    icon: "👖",
    rating: 4.3
  },
  {
    name: "Slim Fit Jeans",
    cat: "pants",
    price: 1900,
    sale: 1650,
    sizes: ["30", "32", "34", "36"],
    soldOut: ["36"],
    colors: ["#2d4a6b", "#141414"],
    badge: "Sale",
    photos: [],
    desc: "Slim-fit jeans with a clean, modern cut. Wear them with a t-shirt or shirt for an easy everyday look.",
    icon: "👖",
    rating: 4.5
  },
  {
    name: "Running Shoes",
    cat: "footwear",
    price: 3200,
    sale: 2790,
    sizes: ["40", "41", "42", "43", "44"],
    soldOut: ["44"],
    colors: ["#141414", "#e8e1d0", "#c9a227"],
    badge: "Bestseller",
    photos: [],
    desc: "Comfortable running shoes for walking, running and daily wear. Light on the foot and easy to match with sportswear.",
    icon: "👟",
    rating: 4.7
  },
  {
    name: "Sports Sandals",
    cat: "footwear",
    price: 950,
    sale: 0,
    sizes: ["40", "41", "42", "43"],
    soldOut: [],
    colors: ["#141414", "#6b5a3c"],
    badge: "",
    photos: [],
    desc: "Easy-to-wear sports sandals with a secure fit. Light and comfortable for everyday use.",
    icon: "🩴",
    rating: 4.2
  },
  {
    name: "Everyday Backpack",
    cat: "accessories",
    price: 1600,
    sale: 0,
    sizes: ["One size"],
    soldOut: [],
    colors: ["#141414", "#2d4a6b"],
    badge: "Limited Stock",
    photos: [],
    desc: "A practical backpack with space for books, clothes and daily essentials. Simple design that goes with everything.",
    icon: "🎒",
    rating: 4.4
  },
  {
    name: "Flex Cap",
    cat: "accessories",
    price: 450,
    sale: 0,
    sizes: ["One size"],
    soldOut: [],
    colors: ["#141414", "#c9a227", "#e8e1d0"],
    badge: "",
    photos: [],
    desc: "A simple adjustable cap with the Flexwear look. Light and easy to match with any outfit.",
    icon: "🧢",
    rating: 4.1
  },
  {
    name: "Football Jersey",
    cat: "jerseys",
    price: 1250,
    sale: 990,
    sizes: ["S", "M", "L", "XL"],
    soldOut: [],
    colors: ["#c0392b", "#1f3a5f"],
    badge: "Sale",
    photos: [],
    desc: "A sporty football-style jersey. Light and breathable, for match days or everyday wear.",
    icon: "⚽",
    rating: 4.6
  },
  {
    name: "Windbreaker Jacket",
    cat: "hoodies",
    price: 2600,
    sale: 0,
    sizes: ["M", "L", "XL"],
    soldOut: ["M"],
    colors: ["#141414", "#7a6a4f"],
    badge: "New",
    photos: [],
    desc: "A lightweight jacket for windy days. Easy to carry and to wear over any outfit.",
    icon: "🧥",
    rating: 4.5
  },
  {
    name: "Beige Slim-Fit Trousers",
    cat: "pants",
    price: 1650,
    sale: 0,
    sizes: ["30", "32", "34", "36"],
    soldOut: [],
    colors: ["#d8c3a5"],
    badge: "New",
    photos: ["images/products/beige-trousers.jpg"],
    desc: "Slim-fit trousers in soft beige with a neat front crease and button waist. Smart enough for work and easy to wear every day.",
    icon: "👖",
    rating: 4.5
  },
  {
    name: "Mocha Belted Trousers",
    cat: "pants",
    price: 1850,
    sale: 0,
    sizes: ["30", "32", "34", "36"],
    soldOut: [],
    colors: ["#a98c7a"],
    badge: "New",
    photos: ["images/products/mocha-belted-trousers.jpg"],
    desc: "Mocha-brown trousers with a belted waist detail and a clean straight leg. A smart choice for work, events and Eid.",
    icon: "👖",
    rating: 4.6
  },
  {
    name: "Oversized Graphic T-Shirt",
    cat: "tshirts",
    price: 850,
    sale: 0,
    sizes: ["S", "M", "L", "XL"],
    soldOut: [],
    colors: ["#141414","#f4efe4"],
    badge: "New",
    photos: ["images/products/graphic-tshirt-black.jpg","images/products/FB_IMG_1796219086330.jpg"],
    desc: "A black oversized t-shirt with a relaxed drop-shoulder fit and a simple chest print. Comfortable and easy to style.",
    icon: "👕",
    rating: 4.5
  },
  {
    name: "Retro Long-Sleeve Football Jersey",
    cat: "jerseys",
    price: 1350,
    sale: 0,
    sizes: ["M", "L", "XL"],
    soldOut: [],
    colors: ["#f4efe4","#141414"],
    badge: "New",
    photos: ["images/products/retro-football-jersey.jpg","images/products/FB_IMG_1796219039402.jpg"],
    desc: "A retro-style long-sleeve football jersey in white with red and black stripes along the sleeves. Great for match days and everyday wear.",
    icon: "⚽",
    rating: 4.6
  }
];
var P=PRODUCTS.map(function(p,i){return{id:i,name:p.name,cat:p.cat,ic:p.icon||"🛍",price:p.price,sale:p.sale||0,rate:p.rating||4.5,sizes:p.sizes,out:p.soldOut||[],colors:p.colors,tag:p.badge||"",ph:p.photos&&p.photos.length?[].concat(p.photos):null,desc:p.desc||""}});

// CATEGORY names shown as filter buttons: key: [English name, second name]
var CATS={all:["All", "အားလုံး"],new:["New", "အသစ်"],sale:["Sale", "လျှော့ဈေး"],tshirts:["T‑Shirts", "တီရှပ်"],jerseys:["Jerseys", "ဂျာစီ"],pants:["Pants & Jeans", "ဘောင်းဘီနှင့် ဂျင်း"],footwear:["Footwear", "ဖိနပ်"],accessories:["Accessories", "ဆက်စပ်ပစ္စည်းများ"],hoodies:["Hoodies & Jackets", "ဟူဒီနှင့် ဂျာကင်"]};

// COLOUR names: hex code -> name shown to the customer
var COLN={"#d8c3a5":"Beige","#a98c7a":"Mocha","#141414":"Black","#c9a227":"Gold","#d9d4c7":"Stone","#1f3a5f":"Navy","#e8e1d0":"Cream","#2b2a26":"Charcoal","#7a6a4f":"Khaki","#4a4a4a":"Grey","#2d4a6b":"Blue","#6b5a3c":"Brown","#c0392b":"Red","#f4efe4":"White"};function cn(h){return COLN[h]||h}
