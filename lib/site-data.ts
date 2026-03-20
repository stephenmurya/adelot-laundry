export type IconName =
  | "sparkles"
  | "droplet"
  | "iron"
  | "shirt"
  | "shield"
  | "bed"
  | "clock"
  | "community"
  | "hanger"
  | "check"
  | "phone"
  | "message"
  | "map";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Service = {
  name: string;
  price: string;
  summary: string;
  description: string;
  icon: IconName;
};

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

const unsplash = (id: string) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=1600`;

export const business = {
  name: "ADELOT LAUNDRY AND DRY CLEANING SERVICES",
  shortName: "ADELOT LAUNDRY",
  tagline: "Spotless Results • Professional Pressing • Fresh Every Day",
  description:
    "Trusted neighborhood laundry and dry cleaning in Agege, Lagos for busy families, professionals, and anyone who wants crisp, fresh, well-finished clothes.",
  address: "23 Ijaiye Road, Agege, Lagos, Nigeria",
  locationNote: "Near Ogba/Ifako, Agege, Lagos",
  phoneDisplay: "0802 959 3270",
  phoneTel: "08029593270",
  whatsappLink:
    "https://wa.me/2348029593270?text=Hello%20ADELOT%20Laundry%2C%20I%20would%20like%20to%20ask%20about%20your%20laundry%20and%20dry%20cleaning%20services%20in%20Agege.",
  callLink: "tel:08029593270",
  mapEmbed:
    "https://www.google.com/maps?q=23%20Ijaiye%20Road%2C%20Agege%2C%20Lagos%2C%20Nigeria&z=15&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=23+Ijaiye+Road,+Agege,+Lagos,+Nigeria",
  formAction: "https://formspree.io/f/your-form-id",
  hours: [
    { day: "Mon – Fri", time: "8:00 AM – 5:30 PM" },
    { day: "Saturday", time: "7:30 AM – 5:30 PM" },
    { day: "Sunday", time: "Closed" },
  ],
} as const;

export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const heroImages = {
  home: {
    src: pexels(7269483),
    alt: "Black African woman choosing clothes on hangers in sunlight.",
    caption:
      "Suggested replacement brief: smiling Black African Nigerian laundry professional presenting freshly pressed shirts at the Agege counter.",
  },
  services: {
    src: pexels(7269505),
    alt: "Crop black woman folding clothes on bed at home.",
    caption:
      "Suggested replacement brief: Black African Nigerian staff member folding freshly cleaned garments for same-day pickup.",
  },
  about: {
    src: unsplash("ZpPdp_8daVE"),
    alt: "Black African Nigerian woman standing beside a yellow wall in Lagos.",
    caption:
      "Suggested replacement brief: welcoming ADELOT team member greeting customers outside the shop on Ijaiye Road.",
  },
  contact: {
    src: pexels(4837097),
    alt: "Black family in stylish outfits with their daughter together indoors.",
    caption:
      "Suggested replacement brief: happy Agege family collecting neatly packed laundry and pressed occasion wear.",
  },
} as const;

export const services: Service[] = [
  {
    name: "Dry Cleaning",
    price: "From ₦3,500 / item",
    summary: "Professional stain care for suits, dresses, blazers, and delicate wear.",
    description:
      "Careful solvent cleaning, fabric-safe finishing, and a crisp handover for office wear, owambe outfits, and occasion pieces.",
    icon: "sparkles",
  },
  {
    name: "Laundry & Wash",
    price: "From ₦2,500 / load",
    summary: "Fresh daily washing for everyday clothes, uniforms, and casual wear.",
    description:
      "Sorted washing, clean rinsing, and neat folding for busy households, students, and working professionals around Agege.",
    icon: "droplet",
  },
  {
    name: "Expert Pressing & Ironing",
    price: "From ₦1,500 / item",
    summary: "Sharp finishing that keeps shirts, trousers, skirts, and native wear looking polished.",
    description:
      "Professional pressing for office clothes, church outfits, event wear, and garments that need a smooth, confident finish.",
    icon: "iron",
  },
  {
    name: "Shirt Specials",
    price: "From ₦1,200 / shirt",
    summary: "Affordable bulk shirt care for bankers, teachers, and everyday professionals.",
    description:
      "Wash, starch options, collar attention, and ready-to-wear finishing that makes weekday dressing easier.",
    icon: "shirt",
  },
  {
    name: "Fabric Care",
    price: "From ₦4,000 / item",
    summary: "Gentle handling for lace, senator wear, aso-ebi, silk, chiffon, and delicate pieces.",
    description:
      "Every garment gets the right temperature, handling, and treatment so special fabrics keep their texture and shape.",
    icon: "shield",
  },
  {
    name: "Bedding & Household Items",
    price: "From ₦4,500 / set",
    summary: "Sheets, duvet covers, blankets, curtains, and household fabrics washed with care.",
    description:
      "Fresh-smelling household laundry for family homes that want clean bedding, tidy curtains, and a polished home feel.",
    icon: "bed",
  },
] as const;

export const reasons = [
  {
    title: "Spotless Guarantee",
    description:
      "We inspect garments closely and focus on neat finishing, bright presentation, and dependable quality.",
    icon: "sparkles",
  },
  {
    title: "Careful Handling",
    description:
      "From office shirts to aso-ebi, we treat each fabric with attention to texture, color, and shape.",
    icon: "shield",
  },
  {
    title: "Fast Turnaround",
    description:
      "Busy week? We keep drop-off and pickup simple so fresh clothes are ready when you need them.",
    icon: "clock",
  },
  {
    title: "Agege Trusted",
    description:
      "A neighborhood-focused service built for families, professionals, and repeat customers around Ijaiye Road.",
    icon: "community",
  },
] as const;

export const testimonials = [
  {
    quote:
      "My work shirts always come back sharp, clean, and ready for the week. Very dependable service.",
    name: "Tola A.",
    area: "Pen Cinema, Agege",
  },
  {
    quote:
      "They handled my lace and native wear carefully and the pressing was excellent. I keep coming back.",
    name: "Mrs. Bisi O.",
    area: "Ogba / Ifako",
  },
  {
    quote:
      "The team is friendly, quick on WhatsApp, and great for family laundry when the house gets busy.",
    name: "Kunle D.",
    area: "Iju Road axis",
  },
] as const;

export const processSteps = [
  {
    title: "Drop-off",
    description:
      "Bring your clothes to the shop or call ahead on WhatsApp so we can guide you on timing and garment type.",
  },
  {
    title: "Cleaning",
    description:
      "Items are sorted and treated according to fabric, color, and stain level for the right wash or dry-cleaning method.",
  },
  {
    title: "Pressing",
    description:
      "Each finished item is pressed neatly so shirts, trousers, dresses, and native wear leave looking polished.",
  },
  {
    title: "Pickup",
    description:
      "Come back for fresh, folded, and well-finished clothes that are ready for home, office, church, or events.",
  },
] as const;

export const teamMembers = [
  {
    name: "Adetola",
    role: "Customer Care & Front Desk",
    bio:
      "Welcomes walk-in customers, confirms garment details, and keeps pickup communication clear on calls and WhatsApp.",
    image: {
      src: unsplash("ZpPdp_8daVE"),
      alt: "Black African Nigerian woman standing beside a yellow wall in Lagos.",
      caption:
        "Suggested replacement brief: Black African Nigerian woman in ADELOT uniform greeting customers at the front desk.",
    },
  },
  {
    name: "Kunle",
    role: "Pressing & Finishing Lead",
    bio:
      "Focuses on crisp shirts, smooth trousers, and polished finishing for office wear, native outfits, and special garments.",
    image: {
      src: unsplash("Ba1eGcAFj5w"),
      alt: "Black African man in a white long sleeve shirt wearing black-framed eyeglasses.",
      caption:
        "Suggested replacement brief: Black African Nigerian man supervising garment finishing and final quality checks.",
    },
  },
  {
    name: "ADELOT Service Team",
    role: "Sorting, Washing & Pickup Support",
    bio:
      "Works behind the scenes to keep household laundry, shirt bundles, and fast-turnaround orders moving smoothly.",
    image: {
      src: unsplash("LWkFHEGpleE"),
      alt: "Black African man and woman wearing t-shirts standing against a yellow background.",
      caption:
        "Suggested replacement brief: two Black African Nigerian team members handling sorting and collection support.",
    },
  },
] as const;

export const homeGallery: GalleryImage[] = [
  {
    src: pexels(7269505),
    alt: "Crop black woman folding clothes on bed at home.",
    caption:
      "Suggested replacement brief: Black African Nigerian woman folding fresh household laundry for next-day pickup.",
  },
  {
    src: pexels(4837097),
    alt: "Black family in stylish outfits with their daughter together indoors.",
    caption:
      "Suggested replacement brief: Agege family receiving neatly folded laundry and freshly pressed weekend outfits.",
  },
  {
    src: pexels(10452412),
    alt: "Black African woman in vibrant traditional clothes.",
    caption:
      "Suggested replacement brief: customer bringing aso-ebi and native wear for careful dry cleaning and expert pressing.",
  },
  {
    src: pexels(20653689),
    alt: "Black woman doing laundry outdoors by a river.",
    caption:
      "Suggested replacement brief: careful fabric handling and hand-finished attention for delicate items and household washing.",
  },
  {
    src: unsplash("ZpPdp_8daVE"),
    alt: "Black African Nigerian woman standing beside a yellow wall in Lagos.",
    caption:
      "Suggested replacement brief: friendly ADELOT team member ready to welcome walk-in customers on Ijaiye Road.",
  },
  {
    src: unsplash("Ba1eGcAFj5w"),
    alt: "Black African man in a white long sleeve shirt wearing black-framed eyeglasses.",
    caption:
      "Suggested replacement brief: Black African Nigerian professional in crisp white attire after expert laundry finishing.",
  },
];

export const contactGallery: GalleryImage[] = [
  ...homeGallery,
  {
    src: unsplash("erk7OBthDp0"),
    alt: "Black African Nigerian man in a dark jacket standing outdoors in Lagos.",
    caption:
      "Suggested replacement brief: Lagos professional stopping by ADELOT for pickup after work.",
  },
  {
    src: unsplash("4Q2vhpovzWg"),
    alt: "Black African Nigerian man and woman standing together in Lagos.",
    caption:
      "Suggested replacement brief: neighborhood customers sharing referral-worthy service moments after pickup.",
  },
];

export const stats = [
  { label: "Location", value: "23 Ijaiye Road, Agege" },
  { label: "Fast Support", value: "Call & WhatsApp response" },
  { label: "Best For", value: "Shirts, native wear, bedding" },
] as const;
