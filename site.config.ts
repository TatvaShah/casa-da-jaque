import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Casa da Jaque",
  tagline: "Homemade Brazilian food, cakes and a private event lounge in Scarborough, Toronto.",
  category: "Brazilian food and events",
  schemaType: "FoodEstablishment",
  area: "Scarborough, Toronto, ON",
  siteUrl: "https://casa-da-jaque-ca.vercel.app",

  theme: {
    preset: "catering-events",
    colors: { accent: "#c26256" },
    wordmark: "display",
  },

  hero: {
    eyebrow: "Brazilian food in Scarborough",
    headline: "Homemade marmitas, cakes and a private lounge",
    subhead: "Casa da Jaque is a Scarborough kitchen for homemade Brazilian food, cakes and a private event and karaoke lounge. Marmitas are 800g at $18.50. Book or order on WhatsApp, or DM to reserve a date.",
    primaryCta: { label: "Order on WhatsApp", href: "https://wa.me/16476256180" },
    images: [
      { src: "/images/post-10.jpg", alt: "A table of homemade Brazilian marmitas in the pink lounge at Casa da Jaque", width: 1088, height: 1264 },
      { src: "/images/post-3.jpg", alt: "A homemade Brazilian bundt cake from Casa da Jaque", width: 720, height: 754 },
      { src: "/images/post-5.jpg", alt: "The karaoke setup in the pink event lounge at Casa da Jaque", width: 632, height: 1120 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Homemade Brazilian marmitas, 800g, $18.50",
    "Cakes from $45, with custom flavours on request",
    "Private event and karaoke lounge, up to 30 guests",
    "Deliveries in Toronto and the GTA",
  ],

  about: {
    title: "Welcome to Casa da Jaque",
    body: [
      "Casa da Jaque is a Scarborough kitchen for homemade Brazilian food, cakes, karaoke and birthday gatherings, as listed in the bio. A heated pool is also listed. Marmitas are 800g portions, prepared the day they are delivered, with deliveries in Toronto and the GTA.",
      "The private event and karaoke lounge holds up to 30 guests, at $100 per hour with a 4 hour minimum. Birthdays, girls nights and showers have been listed, and dessert tables are offered with partner Roots and Roast. Book or order on WhatsApp at 647-625-6180, or DM to reserve a date.",
    ],
    image: { src: "/images/post-10.jpg", alt: "A table of homemade Brazilian marmitas in the pink lounge at Casa da Jaque", width: 1088, height: 1264 },
  },

  menu: {
    label: "Menu",
    title: "Food, cakes and the lounge",
    variant: "list",
    showPrices: true,
    priceNote: "Prices as posted. Cake orders and reservations by WhatsApp at 647-625-6180, or by Instagram DM.",
    groups: [
      {
        title: "Marmitas",
        items: [
          { name: "Homemade Brazilian marmitas", description: "800g portions of homemade Brazilian food, as listed in the bio. Deliveries in Toronto and the GTA.", price: "$18.50" },
          { name: "5 dinners for $107", description: "A weekly bundle of five dinners, as posted." },
          { name: "Buy 6 marmitas, get 1 cake", description: "A posted offer with cake orders." },
        ],
      },
      {
        title: "Cakes",
        items: [
          { name: "Homemade cakes", description: "Cakes from $45. Custom flavours are offered if a favourite is not on the catalogue, as posted.", price: "from $45" },
        ],
      },
      {
        title: "Private events",
        items: [
          { name: "Private event and karaoke lounge", description: "Up to 30 guests, $100 per hour, 4 hour minimum. Birthdays, girls nights and showers have been listed.", price: "$100/hour" },
          { name: "Dessert tables with Roots and Roast", description: "A partnership for dessert tables at celebrations, as posted." },
          { name: "Heated pool, in summer", description: "Listed in the bio as a summer offering." },
        ],
      },
    ],
    footnote: "Book or order on WhatsApp at 647-625-6180, or DM to reserve a date. Scarborough, Toronto.",
  },

  gallery: {
    title: "Recent work",
    items: [
      { src: "/images/post-10.jpg", width: 1088, height: 1264, alt: "A table of homemade Brazilian marmitas in the pink lounge at Casa da Jaque", caption: "A day of marmita production", href: "https://www.instagram.com/p/DgJKkmPsPn-/" },
      { src: "/images/post-3.jpg", width: 720, height: 754, alt: "A homemade Brazilian bundt cake from Casa da Jaque", caption: "Homemade cakes, from $45", href: "https://www.instagram.com/p/DgegbBpx7YQ/" },
      { src: "/images/post-5.jpg", width: 632, height: 1120, alt: "The karaoke setup in the pink event lounge at Casa da Jaque", caption: "The karaoke lounge", href: "https://www.instagram.com/p/DgQ0zEEMkpR/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "casa.da.jaque",
    embeds: ["https://www.instagram.com/p/DgJKkmPsPn-/", "https://www.instagram.com/p/DgegbBpx7YQ/", "https://www.instagram.com/p/DgQ0zEEMkpR/"],
  },

  order: {
    label: "How to order",
    title: "Order or reserve",
    intro: "Book or order on WhatsApp at 647-625-6180, or DM to reserve a date. Cake orders have also been listed at that number. Casa da Jaque is in Scarborough, Toronto, with deliveries in Toronto and the GTA.",
    headerCtaLabel: "Order on WhatsApp",
    dmMessage: "Hi Casa da Jaque! I would like to place an order or reserve a date.\nMarmitas, cake or lounge:\nDate:\nQuantity or guest count:",
    links: [
      { label: "Message on WhatsApp", href: "https://wa.me/16476256180" },
      { label: "Message on Instagram", href: "https://ig.me/m/casa.da.jaque" },
    ],
    note: "Scarborough, Toronto. Deliveries in Toronto and the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order or book?", a: "Book or order on WhatsApp at 647-625-6180, or DM to reserve a date." },
    { q: "Where are you based?", a: "Scarborough, Toronto, as listed in the bio. Deliveries have been posted for Toronto and the GTA." },
    { q: "What do you offer?", a: "Homemade Brazilian marmitas at $18.50 for 800g, a five dinner weekly bundle at $107, cakes from $45, and a private event and karaoke lounge at $100 per hour with a 4 hour minimum, up to 30 guests." },
  ],

  contact: {
    title: "Contact",
    area: "Scarborough, Toronto, ON",
    phone: "647-625-6180",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/casa.da.jaque/" },
    ],
  },

  seo: {
    title: "Casa da Jaque | Brazilian food and events in Scarborough",
    description: "Homemade Brazilian marmitas, cakes from $45 and a private karaoke lounge in Scarborough, Toronto. Book or order on WhatsApp.",
    keywords: ["Casa da Jaque", "Brazilian food Scarborough", "marmitas Toronto", "karaoke lounge Scarborough"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
