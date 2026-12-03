export const siteUrl = "https://dev.berrystudio.shop";
export const contactEmail = "contact@berrystudio.shop";
export const siteDescription =
  "Berry Studio builds fast, polished websites, online stores and web apps for local shops and growing brands. Websites with a bit of flavor.";
// Date the public content last changed. Update it when you edit pages or projects.
export const contentUpdated = new Date("2026-12-03T00:00:00Z");
export const siteTitle = "Berry Studio – Websites and online stores with flavor";
const whatsappMessage = "Hi Berry, I have a project I'd like to talk about.";
export const whatsappUrl = `https://wa.me/15483993923?text=${encodeURIComponent(whatsappMessage)}`;

export const mascot = {
  src: "/berry/mascot.png",
  width: 640,
  height: 835,
  alt: "Berry mascot",
} as const;

export type Sprite = {
  src: string;
  alt: string;
};

const sprite = (src: string, alt: string): Sprite => ({
  src: `/berry/${src}`,
  alt,
});

export const navLinks = [
  { href: "/#services", label: "Services", tone: "red" as const },
  { href: "/#projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#skills", label: "Skills" },
  { href: "/#achievements", label: "Certifications" },
  { href: "/#follow", label: "Follow", tone: "red" as const },
  { href: "/contact", label: "Contact", tone: "red" as const },
];

export const marquee = ["NEXT.JS", "REACT", "TYPESCRIPT", "NODE.JS", "TAILWIND", "MONGODB", "SEO"];

export const featuredSkills = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "SEO",
];

export const skillGroups: { title: string; icon: Sprite; items: string[] }[] = [
  {
    title: "Web",
    icon: sprite("idea-admin.png", ""),
    items: [
      "SEO",
      "Admin panel",
      "Fixing and refining existing code",
      "Connecting a domain",
    ],
  },
  {
    title: "Dev",
    icon: sprite("skill-dev.png", ""),
    items: [
      "React",
      "Redux",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "HTML/CSS/JS",
      "Python",
      "C",
      "Java",
      "PHP",
      "Dart & Flutter",
      "OOP",
    ],
  },
  {
    title: "Databases",
    icon: sprite("skill-db.png", ""),
    items: ["MongoDB", "SQL", "MySQL", "phpMyAdmin", "PL/SQL"],
  },
  {
    title: "Networking & systems",
    icon: sprite("skill-net.png", ""),
    items: ["Networking", "Cisco", "Linux", "Windows Admin", "HPC", "SSL"],
  },
  {
    title: "Parallel computing",
    icon: sprite("skill-parallel.png", ""),
    items: ["CUDA", "GPU", "Parallel Computing"],
  },
  {
    title: "Cybersecurity",
    icon: sprite("skill-cyber.png", ""),
    items: ["Network Security", "Cryptography", "Wireless Security", "Windows Security"],
  },
];

export const achievements: { title: string; by: string; icon: Sprite }[] = [
  {
    title: "Introduction to CUDA Parallel Computing in C/C++",
    by: "NVIDIA",
    icon: sprite("logo-nvidia.webp", "NVIDIA"),
  },
  {
    title: "CCNA 1 – Introduction to Networks",
    by: "Cisco",
    icon: sprite("logo-cisco.png", "Cisco"),
  },
  {
    title: "Master's Degree",
    by: "Software Engineering",
    icon: sprite("logo-degree.png", "Software Engineering"),
  },
  {
    title: "Advanced Digital Marketing with AI skills",
    by: "Meta Certified",
    icon: sprite("logo-meta.png", "Meta"),
  },
];

export type StackGroup = { label: string; items: string[] };

export type ProjectGroup = "client" | "personal";

export type ProjectShot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  number: number;
  group: ProjectGroup;
  hidden?: boolean;
  title: string;
  category: string;
  summary: string;
  cardLine: string;
  tags: string[];
  url?: string;
  /** Show the first screenshot on the project card. */
  cover?: boolean;
  /** Looping clip shown first on the card and the project page. */
  video?: string;
  shots?: ProjectShot[];
  story: string;
  features: string[];
  stack: StackGroup[];
};

export const projects: Project[] = [
  {
    slug: "badee",
    number: 1,
    group: "client",
    title: "Badee Beauty",
    category: "E-COMMERCE · DESIGN + DEV",
    summary: "A beauty online store with a full catalog, cart and contact form.",
    cardLine: "Beauty e-commerce website.",
    tags: ["React", "Redux", "E-commerce"],
    url: "https://badeee.netlify.app/",
    cover: true,
    shots: [
      {
        src: "/berry/badee-devices.jpg",
        alt: "Badee Beauty on a phone and a tablet, with the product page and the favorites panel.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/badee-desktop.jpg",
        alt: "Badee Beauty desktop storefront, with the shop menu, hero, and cart.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/badee-shot.jpg",
        alt: "Badee Beauty online store, with the homepage and a note that it is a live store with 50+ products, a cart, and a mobile-first layout.",
        width: 1024,
        height: 576,
      },
    ],
    story:
      "Badee Beauty is a beauty e-commerce website that I designed and developed from the first sketch to the deployed store.",
    features: [
      "Catalog of 50+ products",
      "Shopping cart",
      "Contact form sending emails through EmailJS",
      "Accounts, orders, blog and hero content served by a separate REST API with JWT authentication",
    ],
    stack: [
      { label: "FRONT-END", items: ["React 18", "React Router 7", "Redux Toolkit", "Axios", "EmailJS"] },
      { label: "BACK-END", items: ["REST API", "JWT auth"] },
      { label: "HOSTING", items: ["Netlify"] },
    ],
  },
  {
    slug: "vesper",
    number: 2,
    group: "personal",
    hidden: true,
    title: "Vesper",
    category: "AI APP · FULL STACK",
    summary: "Interactive storytelling powered by AI, with characters and chat-based play.",
    cardLine: "AI-powered interactive storytelling, full stack.",
    tags: ["Next.js", "AI", "MongoDB"],
    url: "https://chatbot-frontend-olive-kappa.vercel.app/",
    shots: [
      {
        src: "/berry/vesper-shot.jpg",
        alt: "Vesper screens: a new story setup, and settings for theme and story preferences.",
        width: 1024,
        height: 576,
      },
    ],
    story:
      "Vesper is a full stack app where you play interactive stories with AI characters. Stories, play sessions, settings and profiles are all saved in MongoDB.",
    features: [
      "Stories with characters, played as a chat",
      "AI story generation with fallback models through OpenRouter",
      "Guest sessions and JWT accounts",
      "Themes and Arabic translation",
      "Image uploads with Cloudinary",
    ],
    stack: [
      {
        label: "FRONT-END",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Radix UI"],
      },
      {
        label: "BACK-END",
        items: [
          "Node.js",
          "Express 5",
          "MongoDB + Mongoose",
          "JWT + bcrypt",
          "Multer + Cloudinary",
          "OpenRouter",
        ],
      },
      { label: "HOSTING", items: ["Vercel / Netlify (serverless)"] },
    ],
  },
  {
    slug: "ajbloks",
    number: 3,
    group: "client",
    hidden: true,
    title: "AJBloks",
    category: "E-COMMERCE · BRAND IDENTITY",
    summary: "A website, logo and brand identity for a plastic injection toy manufacturer.",
    cardLine: "Website and brand identity for a toy manufacturer.",
    tags: ["Next.js", "E-commerce", "Branding"],
    url: "https://ajbloks-frontend-3xpe.vercel.app/",
    shots: [
      {
        src: "/berry/ajbloks-shot.jpg",
        alt: "AJBloks toy store homepage, with age filters and an outdoor toys banner.",
        width: 1024,
        height: 576,
      },
    ],
    story:
      "AJBloks makes toys through plastic injection. I created its website, its logo and its brand identity. The site is inspired by Toys R Us and built to be playful for kids and practical for parents.",
    features: [
      "Product catalog and checkout",
      "TikTok-style scrolling videos",
      "Printable activity PDFs for children",
      "Detailed admin dashboard",
      "Email system (Resend)",
      "Loyalty card linked to order status",
    ],
    stack: [
      {
        label: "STACK",
        items: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS 4",
          "Next.js API routes",
          "MongoDB + Mongoose",
        ],
      },
      { label: "SERVICES", items: ["JWT + bcrypt", "Cloudinary", "Resend"] },
      { label: "BRAND", items: ["Logo", "Visual identity"] },
    ],
  },
  {
    slug: "wellnest",
    number: 4,
    group: "client",
    title: "WELLNEST",
    category: "FULL STACK WEBSITE",
    summary: "A family nutrition website built on a split front-end and API architecture.",
    cardLine: "Family nutrition website.",
    tags: ["Next.js", "Express", "MongoDB"],
    url: "https://wellnest-hazel.vercel.app/",
    cover: true,
    shots: [
      {
        src: "/berry/wellnest-devices.jpg",
        alt: "WELLNEST on a phone and a tablet, with the nutrition questionnaire and the family homepage.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/wellnest-desktop.jpg",
        alt: "WELLNEST desktop homepage, with the family nutrition logo and a mother and children at the table.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/wellnest-shot.jpg",
        alt: "WELLNEST homepage, with the family nutrition logo and a mother and children at the table.",
        width: 1024,
        height: 576,
      },
    ],
    story:
      "WELLNEST is a nutrition website for families. The Next.js front-end talks to a separate Express API, with MongoDB behind it.",
    features: [
      "Local JSON nutrition data",
      "Email sending through Next.js API routes (Nodemailer)",
      "User authentication with JWT",
      "Spreadsheet handling with xlsx",
      "Media storage with Cloudinary",
    ],
    stack: [
      {
        label: "FRONT-END",
        items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Nodemailer", "xlsx"],
      },
      {
        label: "BACK-END",
        items: [
          "Node.js 18+",
          "Express 5",
          "MongoDB + Mongoose 9",
          "JWT + bcrypt",
          "Multer + Cloudinary",
        ],
      },
      { label: "HOSTING", items: ["Vercel"] },
    ],
  },
  {
    slug: "racelia",
    number: 5,
    group: "client",
    hidden: true,
    title: "Racélia",
    category: "FULL STACK WEBSITE",
    summary:
      "A luxury fashion store for an Algerian e-commerce company, built as a Next.js shop in front of a separate API.",
    cardLine: "Luxury fashion store for an Algerian e-commerce company.",
    tags: ["Next.js", "Express", "MongoDB"],
    url: "https://racelia-f.vercel.app/#home",
    shots: [
      {
        src: "/berry/racelia-shot.jpg",
        alt: "Racélia fashion store: product categories, a handbag, and the shop menu.",
        width: 1024,
        height: 576,
      },
    ],
    story:
      "RACÈLIA is the online store for the RACÈLIA fashion house (L'ART DU GESTE, collection 2026): bags, shoes, accessories, fragrance, kids, bridal, and hammam. The Next.js front-end talks to a separate Express API, with MongoDB behind it. Product photos live on Cloudinary. Both apps run on Vercel, and the public site is racelia.com.",
    features: [
      "Catalog by world (femme, homme, enfants, mariée, hammam, sacs, shoes, parfums, and a wholesale catalogue), with search, product pages, and a wishlist.",
      "Shopping bag and checkout for Algerian wilayas and communes, with cash on delivery plus Visa, Mastercard, PayPal, CIB, and Edahabia.",
      "Prices stored in DZD and shown in DZD, euro, or dollar. The shop is in French and English.",
      "Customer accounts: profile, order history, reviews, returns, gift cards, and a loyalty discount at checkout.",
      "Admin dashboard for products, orders, users, blogs, boutiques, collected emails, reviews, and RACÈLIASTYLE looks.",
      "Boutique list (shops, corners, ateliers) managed from the dashboard and shown on the storefront.",
    ],
    stack: [
      { label: "FRONT-END", items: ["Next.js 16", "React 19", "CSS"] },
      {
        label: "BACK-END",
        items: [
          "Node.js",
          "Express 5",
          "MongoDB Atlas with Mongoose",
          "JWT auth",
          "Cloudinary image uploads",
        ],
      },
      {
        label: "HOSTING",
        items: ["Vercel"],
      },
    ],
  },
  {
    slug: "wedding-invitation",
    number: 6,
    group: "personal",
    title: "All-Occasion Invitations",
    category: "FRONT-END · ANIMATION",
    summary: "Animated online invitations for any occasion, shared with a link.",
    cardLine: "Animated invitations with a language switch and RSVP form.",
    tags: ["Next.js", "Animation", "Demo"],
    url: "https://wedding-card-demo2.vercel.app/weddinginvitation.html",
    video: "/berry/wedding-invitation.mp4",
    cover: true,
    shots: [
      {
        src: "/berry/wedding-scroll-1.jpg",
        alt: "Invitation screens: floral cover for Alex and Diane, and the dress code page.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/wedding-rsvp.jpg",
        alt: "All-occasion invitation guest list: Google Sheets, an admin dashboard, and live RSVP counts.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/wedding-scroll-2b.jpg",
        alt: "Invitation screens: wax-seal envelope, a note that the invitation is exclusively for you, and the lakeside cover for Alex and Diane.",
        width: 1024,
        height: 576,
      },
    ],
    story:
      "A demo of online invitations for weddings and other occasions. Guests open an animated envelope, read the details in their language and fill in an RSVP form.",
    features: [
      "Animated envelope opening and a confetti celebration",
      "Language switch",
      "RSVP form that checks the fields in the browser (demo: replies are not saved yet)",
      "Embedded Google Map and an add-to-Google-Calendar link",
      "Elegant fonts: Great Vibes, Cormorant Garamond and Montserrat",
    ],
    stack: [
      {
        label: "FRONT-END",
        items: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "HTML5 + CSS animations",
          "Vanilla JavaScript",
          "Canvas confetti",
          "Tailwind CSS 4",
        ],
      },
      { label: "HOSTING", items: ["Vercel"] },
    ],
  },
  {
    slug: "digital-shop",
    number: 7,
    group: "personal",
    title: "Digital Shop (Etsy-style)",
    category: "CONCEPT · E-COMMERCE UI/UX",
    summary: "A marketplace app concept for digital coloring packs, inspired by Etsy.",
    cardLine: "Marketplace concept for digital coloring packs.",
    tags: ["Concept", "E-commerce", "UI/UX"],
    story:
      "A shop concept for selling digital coloring packs, designed from screenshots of a marketplace app and branded Berry Studio. It covers the whole journey from browsing to buying.",
    features: [
      "Home and shop pages with category pills and scrolling banners",
      "Product page with an image carousel, reviews and description",
      "Cart, log in and sign up, with show and hide password",
      "Account area: messages with the store owner, notifications, reviews, downloads, purchases and gift cards",
      "Admin dashboard: users, products, top sales and totals",
    ],
    stack: [{ label: "TYPE", items: ["Concept", "E-commerce", "UI/UX"] }],
  },
  {
    slug: "berry-link-page",
    number: 9,
    group: "personal",
    title: "Berry Link Page",
    category: "CONCEPT · LINK-IN-BIO",
    summary: "A Linktree-style page for Berry, Graphic Designer.",
    cardLine: "Link-in-bio page for Berry, Graphic Designer.",
    tags: ["Concept", "UI", "Social"],
    story:
      "A link-in-bio page with the strawberry avatar, a share button and the Berry Studio logo. It gathers socials and products in one place.",
    features: [
      "Profile with avatar, name and title",
      "Links to YouTube, Instagram, TikTok and Pinterest",
      "Cards for Canva social templates, coloring books, PPTX presentations and a Canva training",
      'A "Let\'s collab!" card and a final call to action',
    ],
    stack: [{ label: "TYPE", items: ["Concept", "UI design", "Social media"] }],
  },
  {
    slug: "my-portfolio",
    number: 10,
    group: "personal",
    title: "Portfolio",
    category: "WEBSITE · PORTFOLIO",
    summary: "A bilingual portfolio website in English and French.",
    cardLine: "Bilingual portfolio website, English and French.",
    tags: ["React", "Vite", "Framer Motion"],
    url: "https://portfolio-ruddy-six-33.vercel.app/",
    cover: true,
    shots: [
      {
        src: "/berry/portfolio-devices.jpg",
        alt: "Portfolio on a phone and a tablet, with project cards and a project inquiry form.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/portfolio-desktop.jpg",
        alt: "Portfolio homepage on a desktop, with the name, project inquiry button, and client notes.",
        width: 1024,
        height: 576,
      },
      {
        src: "/berry/portfolio-banner.jpg",
        alt: "Portfolio homepage with the Berry Studio logo and links to social profiles.",
        width: 1024,
        height: 576,
      },
    ],
    story:
      "My personal portfolio, built as a fast single-page app with smooth page transitions. It presents my projects and lets visitors contact me or request a project.",
    features: [
      "English and French versions",
      "Smooth animations and page transitions",
      "A page with details for each project",
      "Project request form (Tally) and a contact form that saves to Google Sheets",
      "Images served from Cloudinary",
    ],
    stack: [
      {
        label: "FRONT-END",
        items: ["React 19", "Vite", "React Router 7", "Framer Motion", "Tailwind CSS"],
      },
      { label: "SERVICES", items: ["Cloudinary", "Tally", "Google Sheets"] },
      { label: "HOSTING", items: ["Vercel"] },
    ],
  },
];

export const publicProjects = projects.filter((project) => !project.hidden);

export function getProject(slug: string) {
  return publicProjects.find((project) => project.slug === slug);
}

export function projectNeighbors(slug: string) {
  const index = publicProjects.findIndex((project) => project.slug === slug);
  if (index < 0) return { prev: publicProjects[publicProjects.length - 1], next: publicProjects[0] };
  return {
    prev: publicProjects[(index + publicProjects.length - 1) % publicProjects.length],
    next: publicProjects[(index + 1) % publicProjects.length],
  };
}

export const ideas: {
  title: string;
  type: string;
  price: string;
  audience: string;
  problem: string;
  delivers: string;
  icon: Sprite;
  cta: string;
}[] = [
  {
    title: "Portfolio",
    type: "Personal portfolio",
    price: "FROM $150",
    audience: "For freelancers, designers, photographers and creatives",
    problem: "Your best work is buried in drives, DMs and Instagram highlights.",
    delivers: "A personal site with your selected projects, about page and a clear contact path.",
    icon: sprite("idea-portfolio.png", ""),
    cta: "Start this project →",
  },
  {
    title: "E-commerce store",
    type: "Online store / e-commerce",
    price: "FROM $600",
    audience: "For shops and brands that sell products online",
    problem: "You need a real store, not a form and a bank transfer.",
    delivers: "A catalog, cart, checkout and an admin dashboard to manage orders.",
    icon: sprite("idea-store.png", ""),
    cta: "Start this project →",
  },
  {
    title: "Landing page",
    type: "Landing page",
    price: "FROM $100",
    audience: "For launches, offers and one clear campaign",
    problem: "A full website is too much when you only need one conversion.",
    delivers: "One focused page built to turn visitors into leads or buyers.",
    icon: sprite("idea-landing.png", ""),
    cta: "Start this project →",
  },
  {
    title: "Wedding invitation",
    type: "Wedding invitation",
    price: "FROM $80",
    audience: "For couples planning a wedding",
    problem: "Paper invites and group chats get messy fast.",
    delivers: "An animated online invitation you share with a link, with RSVP when you need it.",
    icon: sprite("idea-wedding.png", ""),
    cta: "Start this project →",
  },
  {
    title: "Business website",
    type: "Brand / company website",
    price: "FROM $300",
    audience: "For local businesses and growing brands",
    problem: "Without a clear site, you look less serious than you are.",
    delivers: "A professional site that explains who you are, what you offer and how to reach you.",
    icon: sprite("idea-business.png", ""),
    cta: "Start this project →",
  },
  {
    title: "Booking website",
    type: "Web app / platform",
    price: "FROM $500",
    audience: "For salons, consultants, clinics and coaches",
    problem: "Booking over DMs and calls wastes time and loses appointments.",
    delivers: "An online booking flow so clients pick a slot themselves.",
    icon: sprite("idea-booking.png", ""),
    cta: "Start this project →",
  },
  {
    title: "AI chatbot app",
    type: "Web app / platform",
    price: "FROM $700",
    audience: "For products and brands that need chat or storytelling",
    problem: "A static page cannot answer questions or guide users.",
    delivers: "A custom AI chat or story experience built around your use case.",
    icon: sprite("idea-chat.png", ""),
    cta: "Start this project →",
  },
  {
    title: "Admin dashboard",
    type: "Web app / platform",
    price: "FROM $500",
    audience: "For stores and apps that need day-to-day control",
    problem: "Orders, users and content are scattered across tools and spreadsheets.",
    delivers: "One place to manage orders, users and content.",
    icon: sprite("idea-admin.png", ""),
    cta: "Start this project →",
  },
  {
    title: "Logo & brand identity",
    type: "Logo / brand identity",
    price: "FROM $60",
    audience: "For new businesses and simple rebrands",
    problem: "You have no consistent look that people remember.",
    delivers: "A logo, colors and a simple visual style you can use everywhere.",
    icon: sprite("idea-logo.png", ""),
    cta: "Start this project →",
  },
  {
    title: "Your own idea",
    type: "Other",
    price: "CUSTOM QUOTE",
    audience: "For anyone with a specific brief",
    problem: "Your project does not fit a ready-made package.",
    delivers: "A scoped custom build quoted around your goals.",
    icon: sprite("idea-custom.png", ""),
    cta: "Let's talk →",
  },
];

export const businessTypes: { value: string; label: string; icon: Sprite }[] = [
  { value: "Online store / e-commerce", label: "Online store", icon: sprite("idea-store.png", "") },
  { value: "Brand / company website", label: "Brand website", icon: sprite("idea-business.png", "") },
  { value: "Web app / platform", label: "Web app", icon: sprite("idea-admin.png", "") },
  { value: "Personal portfolio", label: "Portfolio", icon: sprite("idea-portfolio.png", "") },
  { value: "Logo / brand identity", label: "Brand identity", icon: sprite("idea-logo.png", "") },
  { value: "Landing page", label: "Landing page", icon: sprite("idea-landing.png", "") },
  { value: "Wedding invitation", label: "Wedding invitation", icon: sprite("idea-wedding.png", "") },
  { value: "Other", label: "Other", icon: sprite("idea-custom.png", "") },
];

export const reviews = [
  {
    quote:
      "Berry took care of everything: the website, the logo and our brand identity. The result is colorful, playful and exactly the toy-store feel we wanted.",
    initial: "A",
    name: "AJBloks · Toy manufacturer",
    color: "#E01E28",
  },
  {
    quote:
      "Berry designed and built our online store from scratch. The catalog, the cart and the contact form all work smoothly, and the design fits our brand.",
    initial: "B",
    name: "Badee Beauty · Beauty store",
    color: "#E01E28",
  },
  {
    quote:
      "Berry turned our idea into a clean, easy-to-use nutrition website. Communication was clear from start to finish and the final result looks professional.",
    initial: "W",
    name: "WELLNEST · Family nutrition",
    color: "#E01E28",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "How does it work?",
    a: "1. Brief: you tell me your goal, your content and examples you like.\n2. Design: I show you a first look so you can approve it.\n3. Build: I develop it and share progress along the way.\n4. Launch: we test everything together, then go live.",
  },
  {
    q: "How long does a project take?",
    a: "Landing pages and invitations usually take a few days. Stores and apps take a few weeks, depending on their size.",
  },
  {
    q: "How does payment work?",
    a: "A deposit to start the project, and the rest when it is delivered.",
  },
  {
    q: "Can I ask for changes?",
    a: "Yes. A few rounds of changes are included, so the result matches what you imagined.",
  },
  {
    q: "Do you handle hosting and domain?",
    a: "Yes. I can set up hosting and a domain name for you, or deploy on the ones you already have.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your goal, your content (text, logo, images) and a few examples of sites you like.",
  },
  {
    q: "Which languages do you work in?",
    a: "English, French and Arabic.",
  },
  {
    q: "Do you help after the launch?",
    a: "Yes. I can fix issues, update content and add new features when you need them.",
  },
];

export const socials: { name: string; handle: string; href: string; icon: Sprite; shadow: string }[] = [
  {
    name: "WHATSAPP",
    handle: "+1 (548) 399-3923",
    href: whatsappUrl,
    icon: sprite("social-whatsapp.png", ""),
    shadow: "#25D366",
  },
  {
    name: "EMAIL",
    handle: contactEmail,
    href: `mailto:${contactEmail}`,
    icon: sprite("social-email.png", ""),
    shadow: "#E8202A",
  },
  {
    name: "INSTAGRAM",
    handle: "@strawb.dev",
    href: "https://www.instagram.com/strawb.dev/",
    icon: sprite("social-instagram.png", ""),
    shadow: "#E1306C",
  },
  {
    name: "TIKTOK",
    handle: "@strawb.dev",
    href: "https://www.tiktok.com/@strawb.dev",
    icon: sprite("social-tiktok.png", ""),
    shadow: "#25F4EE",
  },
  {
    name: "YOUTUBE",
    handle: "@berry.studiodev",
    href: "https://www.youtube.com/channel/UCEt7mRObbZ4R8yUAltu7APQ",
    icon: sprite("social-youtube.png", ""),
    shadow: "#E8202A",
  },
];

export const aboutSheet = [
  ["CLASS", "Full-stack developer"],
  ["MAIN SKILLS", "React, Next.js, Node.js, TypeScript, MongoDB"],
  ["SIDE QUESTS", "UI design, branding, content writing"],
  ["LANGUAGES", "English, French, Arabic"],
  ["EDUCATION", "Master's in Software Engineering"],
  ["CERTIFIED", "NVIDIA CUDA, Cisco CCNA 1, Master's Degree in Software Engineering, Meta Digital Marketing"],
] as const;

export const mascotLines = [
  "Hi, I am Berry!",
  "Ship it!",
  "Coffee + code = ♥",
  "Bug? What bug?",
  "Press START!",
];

export function cardShadow(index: number) {
  return ["shadow-[5px_5px_0_#1A7BFF]", "shadow-[5px_5px_0_#E8202A]", "shadow-[5px_5px_0_#3FAE3F]"][
    index % 3
  ];
}
