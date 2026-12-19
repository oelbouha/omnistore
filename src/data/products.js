// Local product catalog (Week 1).
// From Week 3 on, the store loads live products from the FakeStore API and
// this file is kept as the offline fallback if the API can't be reached.
const products = [
  {
    id: 1,
    title: "Everyday Canvas Backpack",
    price: 79.99,
    category: "bags",
    description:
      "A sturdy everyday backpack with a padded 15-inch laptop sleeve, water-repellent canvas and plenty of pockets for the small stuff.",
    image: "https://placehold.co/600x600/e0e7ff/4338ca?text=Backpack",
    onSale: true,
  },
  {
    id: 2,
    title: "Slim Fit Cotton T-Shirt",
    price: 24.5,
    category: "men's clothing",
    description:
      "Soft breathable cotton with a modern slim fit. Pre-shrunk so it keeps its shape wash after wash.",
    image: "https://placehold.co/600x600/fce7f3/be185d?text=T-Shirt",
    onSale: false,
  },
  {
    id: 3,
    title: "Classic Denim Jacket",
    price: 89.0,
    category: "men's clothing",
    description:
      "A timeless denim jacket with metal buttons, two chest pockets and a fit that layers over anything.",
    image: "https://placehold.co/600x600/dbeafe/1d4ed8?text=Jacket",
    onSale: true,
  },
  {
    id: 4,
    title: "Minimalist Leather Wallet",
    price: 39.95,
    category: "accessories",
    description:
      "Full-grain leather bifold with RFID shielding, six card slots and a slim profile that disappears in your pocket.",
    image: "https://placehold.co/600x600/fef3c7/b45309?text=Wallet",
    onSale: false,
  },
  {
    id: 5,
    title: "Wireless Noise-Cancelling Headphones",
    price: 149.99,
    category: "electronics",
    description:
      "40 hours of battery, active noise cancellation and plush memory-foam ear cups for all-day listening.",
    image: "https://placehold.co/600x600/e0e7ff/4338ca?text=Headphones",
    onSale: true,
  },
  {
    id: 6,
    title: "Stainless Steel Water Bottle 1L",
    price: 19.99,
    category: "accessories",
    description:
      "Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12. Leak-proof cap included.",
    image: "https://placehold.co/600x600/d1fae5/047857?text=Bottle",
    onSale: false,
  },
  {
    id: 7,
    title: "Ceramic Pour-Over Coffee Set",
    price: 54.0,
    category: "home",
    description:
      "Hand-glazed ceramic dripper and carafe for a clean, slow-brewed cup. Dishwasher safe.",
    image: "https://placehold.co/600x600/ffedd5/c2410c?text=Coffee+Set",
    onSale: false,
  },
  {
    id: 8,
    title: "Mechanical Keyboard 75%",
    price: 119.0,
    category: "electronics",
    description:
      "Hot-swappable switches, PBT keycaps and a solid aluminium frame. Connects via USB-C or Bluetooth.",
    image: "https://placehold.co/600x600/ede9fe/6d28d9?text=Keyboard",
    onSale: true,
  },
  {
    id: 9,
    title: "Organic Cotton Hoodie",
    price: 64.99,
    category: "women's clothing",
    description:
      "Heavyweight organic cotton fleece with a kangaroo pocket and a relaxed, cozy fit.",
    image: "https://placehold.co/600x600/fce7f3/be185d?text=Hoodie",
    onSale: false,
  },
  {
    id: 10,
    title: "Desk Lamp with Wireless Charger",
    price: 45.5,
    category: "home",
    description:
      "Dimmable warm-to-cool light with a built-in 15W wireless charging pad in the base.",
    image: "https://placehold.co/600x600/fef9c3/a16207?text=Desk+Lamp",
    onSale: false,
  },
];

export default products;
