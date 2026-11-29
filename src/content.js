// All site copy lives here. Edit text in this file, then run `node build.js`.
// In titles, *asterisks* mark the words shown in the italic serif accent.

const site = {
  name: 'ORYQEN STUDIOS',
  url: 'https://www.oryqenstudio.com',
  tagline: 'A division of Oryqen Labs',
  email: 'oryqenstudios@gmail.com',
  phoneDisplay: '+65 8683 9176',
  // social profiles: [name, handle, link, QR image in site/assets/img]
  socials: [
    ['Instagram', '@oryqenstudio.sg', 'https://www.instagram.com/oryqenstudio.sg/', 'qr-instagram.png'],
    ['TikTok', '@oryqenstudiosg', 'https://www.tiktok.com/@oryqenstudiosg', 'qr-tiktok.png'],
  ],
  whatsapp: 'https://wa.me/6586839176?text=Hi%20Oryqen%20Studio%2C%20I%27d%20like%20to%20enquire%20about%20a%20website.',
  description: 'ORYQEN STUDIOS, a division of Oryqen Labs. Web design and development for Singapore businesses, from strategy to launch.',
  footerLine: 'Web design and development for Singapore businesses, from strategy to launch.',
};

const processSteps = [
  { name: 'Discover', what: 'We establish your business, your customers, your goals and what the website must achieve.', provide: 'Background on your business, your current website (if any) and examples you admire.', deliver: 'A summary of goals and a recommended approach.', next: 'We confirm scope and provide a quotation.' },
  { name: 'Plan', what: 'We define the pages, features, content requirements and integrations.', provide: 'Content, service details, branding assets and any required integrations.', deliver: 'A sitemap, page outline and project timeline.', next: 'Design direction begins once the plan is approved.' },
  { name: 'Design', what: 'We set the visual direction and design the key pages.', provide: 'Feedback on the design direction.', deliver: 'Desktop and mobile designs for key pages.', next: 'Approved designs move into development.' },
  { name: 'Develop', what: 'We build the website: responsive layouts, SEO foundations and integrations.', provide: 'Final content and prompt answers to questions.', deliver: 'A working staging website for review.', next: 'Testing and refinement.' },
  { name: 'Test and Refine', what: 'We test across devices and browsers, and verify forms, speed and metadata.', provide: 'A review of the staging site and a consolidated list of changes.', deliver: 'Refinements and a final pre-launch checklist.', next: 'Launch scheduling.' },
  { name: 'Launch and Handover', what: 'We connect your domain, publish the website and confirm everything performs as intended.', provide: 'Domain access or DNS assistance from your provider.', deliver: 'A live website, handover notes and guidance on updates.', next: 'Optional ongoing maintenance and support.' },
];

const faq = {
  start: { q: 'What do you need from me to start?', a: 'A short description of your business, what you want the website to achieve, any existing branding, and a few websites you admire. We guide the rest during discovery.' },
  templates: { q: 'Do you use templates?', a: 'No. Every website is designed for the specific business, its content and its customers.' },
  onepage: { q: 'What is the difference between a one-page website and a full website?', a: 'A one-page website presents your business, your offer and a way to get in touch on a single page. A full website has separate pages for services, work, about and contact, and suits businesses with more to explain or more to rank for in search.' },
  cost: { q: 'How much does a website cost?', a: 'Cost depends on the number of pages, the content, the features and any integrations. We provide a quotation once we understand your requirements.' },
  fixed: { q: "Why don't you list fixed prices?", a: 'Requirements vary widely between businesses. We provide a quotation once we understand your pages, content and features.' },
  payment: { q: 'How does payment work?', a: 'A 50% deposit begins the project, and the remaining 50% is due before launch.' },
  extra: { q: 'Are there costs beyond design and development?', a: 'Possibly: domain registration, hosting, third-party subscriptions, photography, copywriting and ongoing maintenance. We list what applies in your quotation.' },
  time: { q: 'How long does a website take?', a: 'It depends on the scope and on how quickly content and feedback are provided. A schedule is agreed during planning.' },
  process: { q: 'How does the process work?', a: 'Six stages: Discover, Plan, Design, Develop, Test and Refine, Launch and Handover. Each has defined inputs and deliverables, so you always know what happens next.' },
  revisions: { q: 'How many rounds of revisions are included?', a: 'Revision stages are defined in your proposal before work begins.' },
  mobile: { q: 'Will my website work on phones?', a: 'Yes. Every website is designed for the phone first and tested on phones, tablets and desktops.' },
  seo: { q: 'Is SEO included?', a: 'On-page and technical foundations are included: metadata, headings, page addresses, sitemap, structured data and performance. Ongoing SEO campaigns are separate.' },
  rank: { q: 'Will my website rank first on Google?', a: 'No one can guarantee rankings, which also depend on competition, content and time. We build the foundations that make ranking possible.' },
  care: { q: 'What does the website care plan cover?', a: 'Hosting, content updates and technical checks after launch, scoped to what your website needs.' },
  update: { q: 'Can I update the website myself?', a: 'Yes. We can set up an update workflow suited to how often you make changes, or handle updates for you under the care plan.' },
  own: { q: 'Who owns the website?', a: 'You do. You hold the access, and we provide guidance for long-term ownership at handover.' },
  domain: { q: 'Do you help with domains and hosting?', a: 'Yes. We help you connect a domain and set up hosting as part of launch.' },
};

const faqGroups = [
  { title: 'General', items: [faq.start, faq.templates] },
  { title: 'Services', items: [faq.onepage] },
  { title: 'Pricing', items: [faq.cost, faq.fixed, faq.payment, faq.extra] },
  { title: 'Timeline and process', items: [faq.time, faq.process, faq.revisions] },
  { title: 'Search and performance', items: [faq.mobile, faq.seo, faq.rank] },
  { title: 'After launch', items: [faq.care, faq.update, faq.own, faq.domain] },
];

const services = [
  {
    slug: 'website-design', nav: 'Website Design', short: 'Website Design',
    card: 'Custom, responsive websites for Singapore companies, structured for usability, performance and search visibility.',
    eyebrow: 'Website Design Services Singapore',
    title: 'Website Design Services for *Singapore Businesses*',
    lead: 'Custom business websites, designed and built from the ground up around your customers, your services and the enquiries you want to receive.',
    metaTitle: 'Website Design Services Singapore | ORYQEN STUDIOS',
    listEyebrow: "Who it's for", listTitle: 'Built for businesses *like yours*',
    list: ['SMEs launching their first professional website', 'Established businesses outgrowing a template site', 'Service providers that rely on enquiries and consultations', 'Companies preparing for a rebrand or new market'],
    features: [
      ['Custom business design', 'A visual direction built around your brand, never a reused theme.'],
      ['Mobile-first development', 'Layouts designed for the phone first, then refined for tablet and desktop.'],
      ['UX and interface design', 'Clear navigation, readable content and an obvious next step on every page.'],
      ['SEO-friendly architecture', 'Semantic markup, descriptive URLs, metadata and structured data.'],
      ['Performance optimisation', 'Optimised images, lean code and fast-loading pages.'],
      ['Conversion-focused layouts', 'Enquiry forms and calls to action placed where visitors are ready to act.'],
      ['Domain and launch support', 'Guidance on domain connection, go-live checks and handover.'],
      ['Post-launch maintenance', 'Optional ongoing updates and support, scoped to your needs.'],
    ],
    benefits: ['A credible first impression for new customers', 'Content that answers what customers actually ask', 'A site you can grow with new pages and services', 'Technical foundations that support long-term search visibility'],
    examples: ['c-studio-interior', 'daybreak-corner'],
    faqs: [
      { q: 'Do you use templates?', a: 'No. Each website is designed for the specific business, its content and its customers.' },
      { q: 'Will my website rank on Google?', a: 'We build strong technical and on-page SEO foundations. No one can guarantee rankings, which also depend on competition, content and time.' },
      { q: 'Can I update the content myself?', a: 'Yes. We can set up a content workflow suited to how often you plan to make changes.' },
    ],
    cta: "Let's discuss your *website design* project",
  },
  {
    slug: 'website-redesign', nav: 'Website Redesign', short: 'Website Redesign',
    card: 'A modern replacement for an outdated website: sharper design, stronger mobile usability, faster pages and a carefully managed SEO migration.',
    eyebrow: 'Website Redesign Singapore',
    title: 'Website Redesign for Businesses That Have *Outgrown Their Site*',
    lead: 'When a website no longer reflects the quality of the business behind it, a redesign restores credibility while protecting the search visibility you have already earned.',
    metaTitle: 'Website Redesign Singapore | ORYQEN STUDIOS',
    listEyebrow: 'Signs you need a redesign', listTitle: 'Is your website *holding you back?*',
    list: ['The site looks dated next to competitors', 'It is hard to use or read on a phone', 'Pages load slowly', 'Content is outdated or difficult to update', 'Visitors rarely make enquiries', 'The brand has changed but the website has not'],
    features: [
      ['Design and usability', 'A refreshed visual system and clearer page structure.'],
      ['Mobile responsiveness', 'Every page rebuilt to work properly on small screens.'],
      ['Performance improvements', 'Lighter pages, optimised media and modern code.'],
      ['SEO migration', 'URL mapping, redirects and metadata review to reduce ranking disruption.'],
      ['Content restructuring', 'Existing content reviewed, trimmed and reorganised.'],
      ['Conversion review', 'Clearer calls to action and simpler enquiry paths.'],
    ],
    benefits: ['A site that matches the standard of your business', 'Better experience for mobile visitors', 'Existing search equity handled with care'],
    note: { title: 'Before-and-after examples', text: 'Before-and-after comparisons will be published here as redesign projects are completed.' },
    examples: ['c-studio-interior', 'ellas-ethereal'],
    faqs: [
      { q: 'Will a redesign hurt my Google rankings?', a: 'Any redesign carries some risk. We reduce it by mapping old URLs to new ones, setting redirects and preserving important content.' },
      { q: 'Can you reuse my existing content?', a: 'Yes. We review what you have, keep what works, and recommend improvements where content is outdated or unclear.' },
      { q: 'Do I need a new domain?', a: 'Usually not. Most redesigns keep the existing domain.' },
    ],
    cta: "Let's discuss your *website redesign* project",
  },
  // Service pages added for the five newer offerings
  {
    "slug": "one-page-website",
    "nav": "One-Page Website",
    "short": "One-page website",
    "card": "A single, focused page that presents your business, your offer and a clear way to get in touch.",
    "eyebrow": "One-Page Website Singapore",
    "title": "One-Page Websites for *Focused Businesses*",
    "lead": "A single, well-structured page that introduces your business, explains your offer and gives visitors a clear way to get in touch. Suited to new ventures, launches and campaigns.",
    "metaTitle": "One-Page Website Design Singapore | ORYQEN STUDIOS",
    "listEyebrow": "Who it's for",
    "listTitle": "Built for businesses *like yours*",
    "list": [
      "New businesses that need a professional presence quickly",
      "Freelancers and sole proprietors",
      "Product, event or campaign launches",
      "Businesses testing a new offer before investing in a full website"
    ],
    "features": [
      [
        "Single-page structure",
        "Sections for your introduction, offer, proof and contact, in an order that makes sense."
      ],
      [
        "Custom design",
        "Designed around your brand, never a reused theme."
      ],
      [
        "Mobile-first build",
        "Designed for the phone first, then refined for larger screens."
      ],
      [
        "Enquiry form",
        "A contact form that delivers enquiries to your inbox."
      ],
      [
        "WhatsApp and social links",
        "One tap to message you or follow your profiles."
      ],
      [
        "On-page SEO setup",
        "Metadata, headings and structured data for search."
      ],
      [
        "Room to grow",
        "Built so more pages can be added later."
      ]
    ],
    "benefits": [
      "A professional presence without the scope of a full website",
      "A shorter path from visit to enquiry",
      "A foundation you can extend when the business grows"
    ],
    "examples": [
      "oryqen-labs",
      "cinematic"
    ],
    "faqs": [
      {
        "q": "Is one page enough for my business?",
        "a": "For many small businesses, yes. If you have several services to explain in depth, or want to appear for many different searches, a full website suits better. We will tell you which fits."
      },
      {
        "q": "Can I add pages later?",
        "a": "Yes. A one-page website is built so further pages can be added without starting again."
      },
      {
        "q": "How long does a one-page website take?",
        "a": "Less time than a full website, as there is less to design and build. A schedule is agreed during planning."
      }
    ],
    "cta": "Let's discuss your *one-page website*"
  },
  {
    "slug": "online-ordering-page",
    "nav": "Pre-Order and Online Ordering Page",
    "short": "Pre-order and online ordering page",
    "card": "A dedicated page where customers place pre-orders or orders with you directly.",
    "eyebrow": "Online Ordering Page Singapore",
    "title": "Pre-Order and Online Ordering Pages *for Your Customers*",
    "lead": "A dedicated page where customers place orders or pre-orders with you directly, with the items, options and collection or delivery details you need.",
    "metaTitle": "Pre-Order and Online Ordering Pages Singapore | ORYQEN STUDIOS",
    "listEyebrow": "Who it's for",
    "listTitle": "Built for businesses *like yours*",
    "list": [
      "Home-based food businesses and bakers",
      "Cafés and F&B brands taking festive or bulk pre-orders",
      "Florists, gift and craft businesses",
      "Businesses moving orders off chat messages and spreadsheets"
    ],
    "features": [
      [
        "Item listings",
        "Products with photos, descriptions, options and prices."
      ],
      [
        "Order form",
        "Customers choose items and quantities and give their details in one place."
      ],
      [
        "Collection and delivery details",
        "Dates, time slots and addresses captured up front."
      ],
      [
        "Pre-order windows",
        "Ordering opened and closed for festive seasons or limited batches."
      ],
      [
        "Order notifications",
        "Each order sent to you as soon as it is placed."
      ],
      [
        "Mobile-friendly ordering",
        "Built for customers ordering on their phones."
      ],
      [
        "Payment options",
        "Set up around how you take payment, agreed during planning."
      ]
    ],
    "benefits": [
      "Orders arrive complete, in one format",
      "Fewer back-and-forth messages",
      "A direct channel that carries your own brand"
    ],
    "examples": [
      "daybreak-corner"
    ],
    "faqs": [
      {
        "q": "Can customers pay online?",
        "a": "Payment is set up around how your business takes it. We agree the method with you during planning and build the page around it."
      },
      {
        "q": "Can I update items and prices myself?",
        "a": "Yes. The page can be structured so you can update items, prices and availability without technical help."
      },
      {
        "q": "Can I close orders when I am fully booked?",
        "a": "Yes. Ordering can be opened and closed, for example for festive pre-orders or limited batches."
      }
    ],
    "cta": "Let's discuss your *ordering page*"
  },
  {
    "slug": "booking-page",
    "nav": "Booking Page",
    "short": "Booking page",
    "card": "A page for taking appointments and reservations, connected to your booking system or a simple request form.",
    "eyebrow": "Booking Page Singapore",
    "title": "Booking Pages for *Appointments and Reservations*",
    "lead": "A page where customers request or make a booking without calling or messaging, connected to the booking system you already use or to a simple request form.",
    "metaTitle": "Booking Page Design Singapore | ORYQEN STUDIOS",
    "listEyebrow": "Who it's for",
    "listTitle": "Built for businesses *like yours*",
    "list": [
      "Salons, makeup artists and beauty services",
      "Clinics and wellness practices",
      "Consultants, tutors and coaches",
      "Studios, classes and workshops",
      "Restaurants taking reservations"
    ],
    "features": [
      [
        "Service menu",
        "Services with durations and prices where you want them shown."
      ],
      [
        "Booking system integration",
        "We embed or link the booking platform you already use."
      ],
      [
        "Request form",
        "Where no system is in place, a form collects the preferred date, time and service."
      ],
      [
        "Booking guidance",
        "Clear notes on deposits, cancellations and what to expect."
      ],
      [
        "Mobile-friendly booking",
        "Built for customers booking on their phones."
      ],
      [
        "WhatsApp contact",
        "One tap to message you with a question."
      ],
      [
        "Location and hours",
        "Maps, directions and opening hours that are easy to find."
      ]
    ],
    "benefits": [
      "Bookings come in at any hour, without a call",
      "Customers know what to expect before they arrive",
      "Less time spent arranging appointments by message"
    ],
    "examples": [
      "ellas-ethereal"
    ],
    "faqs": [
      {
        "q": "Do I need a booking system already?",
        "a": "No. If you use one, we connect it. If you do not, a request form collects the details and you confirm each booking yourself."
      },
      {
        "q": "Can customers pay a deposit?",
        "a": "Where your booking system supports deposits, we link to it. We confirm what is possible during planning."
      },
      {
        "q": "Can I change my services and prices?",
        "a": "Yes. The page can be structured so you can update services, prices and hours yourself."
      }
    ],
    "cta": "Let's discuss your *booking page*"
  },
  {
    "slug": "online-shop",
    "nav": "Online Shop",
    "short": "Online shop",
    "card": "A storefront with product pages, a basket and a checkout, so customers can buy from you directly.",
    "eyebrow": "Online Shop Design Singapore",
    "title": "Online Shops for *Selling Direct*",
    "lead": "A storefront with product pages, a basket and a checkout, so customers can buy from you directly on a website you own.",
    "metaTitle": "Online Shop Design Singapore | ORYQEN STUDIOS",
    "listEyebrow": "Who it's for",
    "listTitle": "Built for businesses *like yours*",
    "list": [
      "Retail and lifestyle brands",
      "Makers and independent labels",
      "Businesses selling on marketplaces that want their own shop",
      "Shops adding online sales to a physical store"
    ],
    "features": [
      [
        "Product pages",
        "Photos, descriptions, variants and prices presented clearly."
      ],
      [
        "Categories and filtering",
        "Customers find what they want quickly."
      ],
      [
        "Basket and checkout",
        "A straightforward path from product to purchase."
      ],
      [
        "Payment and delivery setup",
        "Configured around the payment and delivery methods you use, agreed during planning."
      ],
      [
        "Order notifications",
        "You and your customer are notified when an order is placed."
      ],
      [
        "Mobile-first design",
        "Built for customers shopping on their phones."
      ],
      [
        "On-page SEO setup",
        "Product and category pages structured for search."
      ],
      [
        "Product management",
        "Set up so you can add and update products yourself."
      ]
    ],
    "benefits": [
      "A shop that carries your brand, apart from marketplace listings",
      "A direct relationship with your customers",
      "Room to add products and categories as you grow"
    ],
    "examples": [
      "pineapple-crown",
      "cinematic"
    ],
    "faqs": [
      {
        "q": "Which platform do you build online shops on?",
        "a": "It depends on your products, order volume and budget. We recommend a platform during planning and explain the running costs before you commit."
      },
      {
        "q": "Are there ongoing costs?",
        "a": "Usually. Shop platforms and payment providers charge their own fees, which we set out in your quotation."
      },
      {
        "q": "Can I manage products myself?",
        "a": "Yes. The shop is set up so you can add products, change prices and track orders."
      }
    ],
    "cta": "Let's discuss your *online shop*"
  },
  {
    "slug": "website-care-plan",
    "nav": "Website Care Plan",
    "short": "Website care plan",
    "card": "Hosting, content updates and technical checks after launch, scoped to what your website needs.",
    "eyebrow": "Website Maintenance Singapore",
    "title": "Website Care Plans: *Hosting and Updates*",
    "lead": "Ongoing care for your website after launch: hosting, content updates and technical checks, scoped to what your website needs.",
    "metaTitle": "Website Care Plan and Maintenance Singapore | ORYQEN STUDIOS",
    "listEyebrow": "Who it's for",
    "listTitle": "Built for businesses *like yours*",
    "list": [
      "Businesses without the time to maintain a website",
      "Websites with content that changes regularly",
      "Owners who want one point of contact when something needs attention"
    ],
    "features": [
      [
        "Hosting",
        "Your website kept online, with its domain connected."
      ],
      [
        "Domain support",
        "Help with renewals and connection, so the address keeps working."
      ],
      [
        "Content updates",
        "Text, images, prices and pages changed when you ask."
      ],
      [
        "Technical checks",
        "Forms, links and loading speed checked after launch."
      ],
      [
        "Minor improvements",
        "Small refinements as your business changes."
      ],
      [
        "One point of contact",
        "The people who built your website look after it."
      ]
    ],
    "benefits": [
      "A website that stays current",
      "Problems found before your customers find them",
      "No need to learn the technical side"
    ],
    "examples": [],
    "noWorkflow": true,
    "faqs": [
      {
        "q": "What does a care plan cost?",
        "a": "It depends on how much hosting, updating and checking your website needs. Scope and pricing are agreed separately from the build."
      },
      {
        "q": "Do I need a care plan?",
        "a": "No. It is optional. At handover we give you guidance on running the website yourself."
      },
      {
        "q": "How do I request an update?",
        "a": "Send us the change by email or WhatsApp and we will confirm when it is done."
      }
    ],
    "cta": "Let's discuss a *care plan* for your website"
  },
];

const projects = [
  {
    slug: 'oryqen-labs', name: 'Oryqen Labs', img: 'oryqen-labs.webp',
    alt: 'Oryqen Labs live internal website showing its monochrome typography and animated wireframe design on desktop and mobile devices',
    industry: 'Creative Technology', type: 'Brand Ecosystem and Exhibition Website',
    badge: 'Internal Project', cats: ['internal'], live: 'https://oryqenlabs.dev/', liveLabel: 'View Live Website',
    theme: ['Futuristic', 'Monochrome', 'Motion-led'],
    summary: 'A dark, futuristic exhibition website presenting Oryqen Labs, its product ecosystem and its approach to creating AI products and digital experiences.',
    intro: 'A futuristic exhibition website created to introduce Oryqen Labs, present its growing ecosystem of independent products and digital experiences, and communicate how AI supports its exploration, design and development process.',
    direction: ['Futuristic monochrome', 'Animated wireframe visuals', 'Bold typography', 'Minimalist interface', 'Technology-focused presentation'],
    featuresLabel: 'Key features',
    features: ['Oryqen Labs brand introduction', 'Product ecosystem showcase', 'Omnira AI project link', 'Oryqen Studios link', 'Company working philosophy', 'Selected explorations', 'Contact section', 'Responsive animated interface'],
    objective: 'The objective was to create a central exhibition website for Oryqen Labs that introduces the brand, presents its growing ecosystem and explains how it explores, builds and refines AI products and digital experiences. The website needed to connect different initiatives under one recognisable identity without positioning them as unrelated businesses.',
    challenges: ['Presenting multiple products and creative directions under one parent brand', 'Creating a futuristic identity without making the interface cluttered', 'Communicating the role of AI clearly while preserving the importance of human judgement', 'Balancing experimental visuals with readable content and navigation', 'Making the animated experience perform well on mobile devices', 'Providing clear paths to Omnira AI and Oryqen Studios'],
    solution: 'The website uses a black-and-white visual system, bold typography and animated wireframe graphics to establish a distinctive creative-technology identity. A focused ecosystem section introduces Omnira AI and Oryqen Studios, while the About and How We Work sections explain the thinking and process behind Oryqen Labs.',
    whyTitle: 'Why the theme fits the organisation',
    why: 'Oryqen Labs explores AI products, technology and digital experiences. The monochrome interface, network-inspired graphics and restrained motion communicate experimentation and possibility while keeping the presentation professional, focused and easy to navigate.',
    approach: 'The website is a responsive, single-page exhibition experience with clearly organised content sections, animated visual elements and external links to the projects within the Oryqen ecosystem. Desktop and mobile presentation, navigation and reduced-motion behaviour were verified on the live website.',
    statusTitle: 'Project Status',
    status: 'Oryqen Labs is a live internal brand project. The website currently introduces the organisation, its working philosophy and its initial ecosystem of Omnira AI and ORYQEN STUDIOS. No traffic, conversion or commercial-performance results are being claimed.',
  },
  {
    slug: 'c-studio-interior', name: 'C Studio Interior', img: 'c-studio-interior-v2.webp',
    alt: 'C Studio Interior website concept opening on a warm, softly lit living room with the line “And it becomes a home.”',
    industry: 'Interior Design', type: 'Interactive Portfolio and Enquiry Website',
    badge: 'Independent Concept', cats: ['concept', 'interactive'], live: 'https://cstudiosinterior.vercel.app/', liveLabel: 'View Live Concept',
    theme: ['Warm Minimalism', 'Interactive', 'Scroll-driven'],
    summary: 'A warm, scroll-driven concept for a Singapore interior design studio that follows a home from first plan to finished space, with a material board and a guided enquiry.',
    intro: 'A warm, interactive website concept for a Singapore interior design studio. Scrolling takes a room from plan to finished home, and visitors can explore services, process and materials before starting a guided enquiry.',
    direction: ['Warm minimalism', 'Serif display type', 'Softly lit interior visuals', 'Scroll-driven storytelling', 'Natural materials'],
    featuresLabel: 'Key concept features',
    features: ['Scroll-driven opening from plan to finished home', 'A comparison the visitor moves across a line', 'Residential and commercial services', 'Process and materials sections', 'Material board that can render a room from chosen options', 'Step-by-step enquiry with project type and budget range'],
    objective: 'The objective of this concept was to explore how a Singapore interior design studio could present its work in a calm, professional and highly visual way. The website needed to help homeowners understand the studio’s design philosophy, explore its residential spaces and find a clear path towards discussing their renovation requirements.',
    challenges: ['Allowing interior photography and materials to remain the primary visual focus', 'Creating a premium identity without making the interface feel cold or unapproachable', 'Explaining the studio’s proposed design process using concise and understandable content', 'Balancing inspiration with a clear homeowner enquiry journey', 'Presenting placeholder content honestly while project information awaits confirmation', 'Maintaining a refined experience across desktop and mobile screens'],
    solution: 'The concept opens with a room that comes together as the visitor scrolls: the plan, the pieces arriving, and the finished home. Services, process and materials follow in warm neutral tones with elegant serif typography, and a material board lets visitors choose a look before a guided enquiry form collects their project type and budget range.',
    whyTitle: 'Why the theme fits the service',
    why: 'Interior design is experienced through space, material, light and atmosphere. A warm editorial direction allows the studio’s visual work to lead while the restrained colour palette and typography communicate care, refinement and attention to detail.',
    approach: 'The concept was developed as a responsive, scroll-driven single-page experience with interior visuals, an interactive comparison, a material board and a multi-step enquiry form. The portfolio cover was captured from the opening of the live concept.',
    statusTitle: 'Concept Status',
    status: 'This is an independent concept created to demonstrate ORYQEN STUDIOS’ proposed approach to an interior design portfolio website. Project names, descriptions, imagery and business content remain subject to the studio owner’s review and approval. No client or performance results are being claimed.',
  },
  {
    slug: 'ellas-ethereal', name: 'Ella’s Ethereal', img: 'ellas-ethereal.webp',
    alt: 'Ella’s Ethereal independent makeup website concept with romantic bridal photography shown on desktop and mobile devices',
    industry: 'Beauty and Makeup Artistry', type: 'Portfolio and Booking Website',
    badge: 'Independent Concept', cats: ['concept'], live: 'https://etherealbyella.com/', liveLabel: 'View Live Concept',
    theme: ['Ethereal', 'Romantic', 'Editorial'],
    summary: 'A romantic portfolio and appointment-booking concept for a Singapore makeup artist offering bridal, event, day and evening glam, and creative SFX services.',
    intro: 'A soft, elegant website concept for a Singapore makeup artist, created to showcase bridal, event, glam and creative SFX work while providing visitors with a clear journey towards requesting an appointment.',
    direction: ['Ethereal', 'Romantic', 'Editorial', 'Soft luxury', 'Beauty photography'],
    featuresLabel: 'Key concept features',
    features: ['Bridal-service presentation', 'Event, day-glam and night-glam categories', 'Creative SFX showcase', 'Filterable makeup portfolio', 'Before-and-after comparison', 'Appointment enquiry journey', 'Booking-process explanation', 'Responsive mobile experience'],
    objective: 'The objective of this concept was to create a professional digital home for a Singapore makeup artist whose services extend from soft bridal makeup to glamorous events and creative SFX transformations. The website needed to showcase the range of work, explain the available services and make appointment enquiries easy to understand and begin.',
    challenges: ['Presenting bridal, event, glam and SFX services within one cohesive identity', 'Creating a soft and elegant bridal experience without limiting the visibility of more creative work', 'Organising a photography-heavy portfolio so visitors can quickly find relevant styles', 'Building a clear appointment journey for mobile visitors', 'Balancing emotional visual storytelling with practical service information', 'Keeping placeholder reviews and contact information clearly identified until genuine content is supplied'],
    solution: 'The proposed solution combines blush pink, ivory and muted rose tones with refined serif typography and beauty-focused photography. Service categories, a filterable portfolio, before-and-after presentation, bridal information and a clear booking process help visitors understand Ella’s work and move towards submitting an appointment enquiry.',
    whyTitle: 'Why the theme fits the service',
    why: 'Makeup artistry is personal, visual and closely connected to important moments. The romantic colour palette and editorial typography create an intimate beauty experience, while the photography-led layout allows each bridal, glam and SFX transformation to remain the focus.',
    approach: 'The concept was developed as a responsive multi-page portfolio and appointment experience. Reusable service sections, portfolio categories, before-and-after interaction, booking guidance and mobile-friendly calls to action were used to organise a broad range of makeup services into one cohesive website.',
    statusTitle: 'Concept Status',
    status: 'This is an independent concept created to demonstrate ORYQEN STUDIOS’ proposed approach to a makeup-artist portfolio and booking website. Reviews, appointment details, contact information and selected imagery remain placeholders until genuine business content is supplied and approved. No client or performance results are being claimed.',
  },
  {
    slug: 'daybreak-corner', name: 'Daybreak Corner', fullName: 'Daybreak Corner — Singapore Café Website Concept', img: 'daybreak-corner.webp',
    alt: 'Actual Daybreak Corner mobile food-and-drink menu screenshot in two adjoining sections, showing café branding, Coffee & Tea, Toast & Eggs, Bakes and drink listings',
    industry: 'F&B', type: 'Café / F&B Website',
    badge: 'Concept Project', cats: ['concept'], live: 'https://daybreakcorner.store/', liveLabel: 'View Live Concept',
    theme: ['Welcoming', 'Neighbourhood café', 'Editorial'],
    summary: 'A café website concept designed for a Singapore neighbourhood café, featuring a welcoming visual style and an easy-to-browse menu.',
    intro: 'A café website concept designed for a Singapore neighbourhood café, featuring a welcoming visual style and an easy-to-browse menu.',
    direction: ['Warm neutral palette', 'Serif café branding', 'Food and drink photography', 'Simple menu layouts'],
    featuresLabel: 'Key concept features',
    features: ['Dedicated food-and-drink menu page', 'Coffee & Tea, Toast & Eggs and Bakes categories', 'Menu category jump links', 'Item descriptions and illustrative SGD prices', 'Home, Menu and Visit navigation', 'Phone-friendly menu presentation'],
    objective: 'Present a fictional Singapore neighbourhood café through a welcoming website where visitors can explore its food and drinks. The live concept introduces Daybreak Corner as a Tiong Bahru café concept centred on coffee, kaya toast and slow mornings.',
    challenges: ['Keeping café branding, menu categories and item details readable on a phone', 'Balancing food-and-drink photography with a straightforward menu', 'Making illustrative business information clearly distinguishable from real café details'],
    solution: 'The concept uses a dedicated menu page with Coffee & Tea, Toast & Eggs and Bakes sections. Category links lead to the relevant menu section, while descriptions and illustrative SGD prices sit alongside the food and drink listings. Home and Visit pages complete the browsing journey.',
    whyTitle: 'Why the theme fits the service',
    why: 'The warm neutral palette, serif branding and familiar café photography support the concept’s neighbourhood identity. Spacious menu rows and clear category headings keep practical information easy to browse.',
    approach: 'The portfolio cover was captured directly from the live menu page at a phone-sized viewport. Two adjoining sections of that screenshot are presented side by side to preserve the café branding, category links and drink listings within the portfolio’s existing image proportions. The website’s Home, Menu and Visit navigation and its mobile menu were reviewed for this case study.',
    statusTitle: 'Concept Status',
    status: 'Concept Project — an independent, fictional café website concept, not a live client project or a real café. The website labels its menu prices and opening hours as illustrative. No client or performance results are being claimed.',
  },
  {
    slug: 'cinematic', name: 'Curb Ritual', img: 'curb-ritual.webp',
    alt: 'Curb Ritual independent product-study website concept showing a skateboard floating above wet concrete against a red-lit brick wall with bold street typography',
    industry: 'Cinematic', type: 'Interactive Product Study Website',
    badge: 'Concept Project', cats: ['concept', 'cinematic'], live: 'https://curb-ritual-deck-reveal.lovable.app/', liveLabel: 'View Live Concept',
    theme: ['Cinematic', 'Streetwear', 'Motion-led'],
    summary: 'A dark, cinematic product-study concept that presents a single skateboard through interactive inspection, layered storytelling and a streetwear visual identity.',
    intro: 'A cinematic website concept built around one product: a skateboard presented as a story rather than a listing, with interactive inspection, a layer-by-layer breakdown and a street-culture visual identity.',
    direction: ['Dark cinematic lighting', 'Brushed display type with monospace detail labels', 'Interactive 3D product inspection', 'Layered product storytelling', 'Street-culture photography'],
    featuresLabel: 'Key concept features',
    features: ['Hero product presentation', '360° interactive product inspection', 'Layer-by-layer product breakdown', 'Foundation, hardware and ride sections', 'Scroll-linked progress indicator', 'Related products section', 'Responsive layout'],
    objective: 'The objective of this concept was to explore how a single product could hold attention online without a long product page. The website needed to present one skateboard as an experience — inviting visitors to inspect it, understand how it is built and stay engaged long enough to explore further.',
    challenges: ['Keeping one product interesting across a full page without repeating the same view', 'Balancing a dark, cinematic atmosphere with readable product information', 'Presenting technical detail such as construction and hardware without a dense specification table', 'Making an interactive inspection feel useful rather than decorative', 'Keeping motion and three-dimensional presentation responsive on smaller screens', 'Presenting fictional branding and illustrative prices honestly'],
    solution: 'The concept opens with a cinematic hero presentation of the board, then moves into an interactive inspection view where each layer of the product can be examined. Foundation, hardware and ride sections explain the construction in short, focused passages, while a related-products section extends the visit beyond the single item.',
    whyTitle: 'Why the theme fits the service',
    why: 'Skateboard culture is visual, physical and tied to the street. The dark palette, red-lit surfaces, brushed display lettering and monospace detail labels create an atmosphere closer to a product film than a catalogue, while the inspection view keeps the emphasis on how the board is actually made.',
    approach: 'The concept was developed as a responsive single-product experience with scroll-linked presentation, an interactive inspection view and clearly separated product sections. Desktop and mobile presentation, navigation and section order were reviewed on the live concept website.',
    statusTitle: 'Concept Status',
    status: 'Concept Project — an independent, fictional product-study website concept. Curb Ritual and Midnight Division 001 are invented concept branding, and the product names and prices shown are illustrative. No client, sales or performance results are being claimed.',
  },
  {
    slug: 'pineapple-crown', name: 'Pineapple Crown Pro', img: 'pineapple-crown.webp',
    alt: 'Pineapple Crown Pro independent product-launch website concept showing a gold-framed phone with a green and gold spiral screen on a dark background',
    industry: 'Interactive', type: 'Interactive Product Launch Website',
    badge: 'Concept Project', cats: ['concept', 'interactive'], live: 'https://pineapplestore-bice.vercel.app/', liveLabel: 'View Live Concept',
    theme: ['Interactive', 'Product launch', 'Scroll-driven'],
    summary: 'An interactive product-launch concept for a fictional phone, where scrolling and dragging turn, light and take apart the device.',
    intro: 'An interactive website concept for a fictional phone launch, built so visitors explore the product by scrolling, dragging and taking it apart rather than reading a specification sheet.',
    direction: ['Dark studio presentation', 'Bold display typography', 'Nature-inspired gold and green finishes', 'Scroll-driven product motion', 'Hands-on product interaction'],
    featuresLabel: 'Key concept features',
    features: ['Scroll-to-spin hero through five finishes', 'Finish selector with drag-to-turn control', 'Camera and etched-glass lighting sequences', 'Exploded ten-layer view', 'Drag-a-layer-out interaction', 'Key product numbers', 'Section navigation and buy call to action'],
    objective: 'The objective of this concept was to explore how a product launch page could let visitors handle a device on screen. The website needed to turn design, finishes and internal construction into interactions that invite people to keep exploring.',
    challenges: ['Making scroll and drag interactions feel natural rather than distracting', 'Presenting five finishes without repeating the same view', 'Explaining internal construction without a dense specification table', 'Keeping a dark, premium presentation readable', 'Presenting fictional branding and illustrative prices honestly'],
    solution: 'The concept opens with a phone that spins through its finishes as visitors scroll, then moves through lighting sequences on the camera and back glass, a finish selector and an exploded view of ten layers that visitors can pull apart themselves. A short set of key numbers and a buy call to action close the journey.',
    whyTitle: 'Why the theme fits the service',
    why: 'The pineapple theme gives the product a distinctive identity: spiral patterns, rind textures and finishes named Ripen, Rind, Golden Flesh, Crown Green and Core. The dark background keeps attention on the device and its interactions.',
    approach: 'The concept was developed as a scroll-driven product experience with section navigation, interactive finish controls and a hands-on exploded view. Navigation, section order and the interactive sections were reviewed on the live concept website.',
    statusTitle: 'Concept Status',
    status: 'Concept Project — an independent, fictional product-launch website concept. Pineapple and Crown Pro are invented concept branding, and the specifications and prices shown are illustrative. No client, sales or performance results are being claimed.',
  },
];

const filters = [
  { key: 'all', label: 'All Projects' },
  { key: 'internal', label: 'Internal Projects' },
  { key: 'concept', label: 'Concept Designs' },
  { key: 'cinematic', label: 'Cinematic' },
  { key: 'interactive', label: 'Interactive' },
];

// The "What we do" list on the home page, in display order.
// href: where the row goes. Rows without their own page lead to the contact form.
const offerings = [
  { title: 'Website design', text: 'Custom, responsive websites for Singapore companies, structured for usability, performance and search visibility.', href: '/website-design/', label: 'Learn more' },
  { title: 'One-page website', text: 'A single, focused page that presents your business, your offer and a clear way to get in touch. Suited to new ventures, launches and campaigns.', href: '/one-page-website/', label: 'Learn more' },
  { title: 'Pre-order and online ordering page', text: 'A dedicated page where customers place pre-orders or orders with you directly, with the items, options and collection or delivery details you need.', href: '/online-ordering-page/', label: 'Learn more' },
  { title: 'Booking page', text: 'A page for taking appointments and reservations, connected to the booking system you already use or to a simple enquiry form.', href: '/booking-page/', label: 'Learn more' },
  { title: 'Online shop', text: 'A storefront with product pages, a basket and a checkout, so customers can buy from you directly.', href: '/online-shop/', label: 'Learn more' },
  { title: 'Website redesign', text: 'A modern replacement for an outdated website: sharper design, stronger mobile usability, faster pages and a carefully managed SEO migration.', href: '/website-redesign/', label: 'Learn more' },
  { title: 'Website care plan', sub: 'Hosting and updates', text: 'Hosting, content updates and technical checks after launch, scoped to what your website needs.', href: '/website-care-plan/', label: 'Learn more' },
];

const home = {
  // [title, text, particle shape (eye | search | phone | key), how we address it]
  whyMatters: [
    ['First impressions', 'Customers assess your credibility online, often before they make contact.', 'eye', ['Clear visual hierarchy', 'Consistent branding', 'Fast-loading pages']],
    ['Discoverability', 'Clear structure helps visitors and search engines understand exactly what you offer.', 'search', ['Descriptive headings', 'Metadata and structured data', 'Sitemap and clean page addresses']],
    ['Mobile first', 'Most local searches happen on a phone. Your website has to perform there first.', 'phone', ['Designed for the phone first', 'Tap-friendly navigation', 'Tested on phones, tablets and desktops']],
    ['A channel you own', 'Unlike social feeds and listing apps, your website is entirely under your control.', 'key', ['Your own domain', 'Your content, your way', 'Enquiries that come straight to you']],
  ],
  // Home page, section 05: how AI assists the work
  ai: [
    ['Research and planning', 'AI helps us study your market and organise your content sooner, so more time goes into the decisions that matter.'],
    ['Design exploration', 'More directions can be explored early, before we commit to the one that fits your business.'],
    ['Development and testing', 'AI assists with code and checks, which shortens the build and catches issues earlier.'],
    ['Human review', 'Every page is designed, reviewed and approved by a person before it reaches you.'],
    ['Why it matters', 'Businesses that work with AI move faster. We bring that advantage to your website without giving up care or accountability.'],
  ],
  industries: [
    ['Restaurants & F&B', 'Cafés, restaurants, bakeries and food brands.'],
    ['Interior Design & Renovation', 'Designers, contractors and architecture studios.'],
    ['Professional Services', 'Consultancies, clinics and advisory firms.'],
    ['Retail & Lifestyle', 'Boutiques and lifestyle brands building a direct presence.'],
  ],
  whyChoose: [
    ['Clear scope. No surprises.', 'Pages, deliverables and revision stages are defined before work begins.'],
    ['Purposeful customer journeys', 'Information is organised around what visitors need and what they do next.'],
    ['Refined on every screen', 'Responsive design, tested across mobile and desktop.'],
    ['Rigorously tested', 'Forms, links, performance and launch details are verified before handover.'],
    ['Ownership stays with you', 'You hold the access, with clear guidance for long-term ownership of your website.'],
    ['Support beyond launch', 'A structured handover, with ongoing maintenance available by agreement.'],
  ],
  faqs: [faq.cost, faq.time, faq.mobile, faq.seo],
};

const about = {
  // What the service concentrates on (About page, "Focus" section)
  focus: [
    ['Quality', 'Considered design, a clean build and thorough testing on every page.'],
    ['Purpose', 'Every page is planned around what your visitors need and what they should do next.'],
    ['Performance', 'Fast-loading pages and solid search foundations, built in from the start.'],
    ['Clear scope', 'Pages, deliverables, revision stages and timeline are agreed before work begins.'],
    ['Aftercare', 'A structured handover, with a care plan available when you want ongoing support.'],
  ],
  mission: [
    'ORYQEN STUDIOS exists to turn ideas, information and services into clear digital experiences.',
    'A professional website should do more than look good. It should build confidence, communicate value and make the next step obvious for every visitor.',
  ],
  blocks: [
    ['Our approach to website design', 'We begin with your customers: what they need to know, what earns their trust and what prompts them to get in touch. Design and development follow from those answers.'],
    ['Our design philosophy', 'Less, but better. Generous whitespace, strong typography and restrained detail keep your content and your work at the centre.'],
    ['Commitment to usability and quality', 'Every website is tested across devices, built for speed and structured with accessible, semantic markup.'],
  ],
  values: [
    ['Clarity', 'Simple structure and plain language, so visitors find what they need.'],
    ['Craft', 'Careful attention to typography, spacing and detail.'],
    ['Honesty', 'Realistic advice and no exaggerated promises.'],
    ['Usability', 'Websites that work for every visitor, on every device.'],
    ['Longevity', 'Foundations that are easy to maintain and grow.'],
  ],
};

const pricing = {
  packages: [
    { name: 'Starter Website', for: 'Suitable for small businesses', items: ['Essential website pages', 'Responsive design', 'Contact form', 'Basic on-page SEO setup'] },
    { name: 'Business Website', for: 'Suitable for growing businesses', tag: 'Business package', items: ['Expanded website structure', 'Customised layouts', 'Portfolio or service pages', 'Enhanced on-page SEO setup'] },
    { name: 'Custom Website', for: 'For specialised requirements', items: ['Custom functionality', 'Advanced integrations', 'Tailored user experience', 'Individually scoped deliverables'] },
  ],
  compare: [
    ['Responsive, mobile-first design', 1, 1, 1],
    ['Contact / enquiry form', 1, 1, 1],
    ['On-page SEO setup', 1, 1, 1],
    ['Customised page layouts', 0, 1, 1],
    ['Portfolio or service pages', 0, 1, 1],
    ['Custom functionality', 0, 0, 1],
    ['Advanced integrations', 0, 0, 1],
  ],
  extras: ['Domain registration and renewal', 'Website hosting', 'Third-party software or plugin subscriptions', 'Professional photography or copywriting', 'Additional pages or features beyond the agreed scope'],
  maintenance: 'Optional maintenance covers content updates, technical checks and minor improvements after launch. Scope and pricing are agreed separately, according to your needs.',
  faqs: [faq.cost, faq.fixed, faq.payment, faq.extra],
};

const articles = [
  {
    slug: 'website-design-cost-singapore', cat: 'Website Design', date: '23 October 2026', iso: '2026-10-23',
    title: 'How Much Does Website Design Cost in Singapore?',
    excerpt: 'The factors that shape website design cost in Singapore, what is usually included, and the extra costs to plan for.',
    body: [
      ['h2', 'What drives the cost of a website'],
      ['p', 'Most of the price difference between quotations comes from a handful of factors:'],
      ['ul', ['Number of pages and amount of content', 'Custom design versus adapting an existing theme', 'Features such as booking, ordering, filtering or multilingual content', 'Third-party integrations (CRM, payment, reservation systems)', 'Who writes the copy and supplies photography', 'Level of SEO setup and performance work']],
      ['h2', 'What a professional quotation should include'],
      ['p', 'A clear quotation lists the pages, features, number of revision rounds, what happens at launch and whether any support is included afterwards. If an item is not listed, ask whether it is included.'],
      ['h2', 'Additional costs to plan for'],
      ['p', 'Beyond design and development, budget for:'],
      ['ul', ['Domain registration and renewal', 'Hosting', 'Paid plugins or software subscriptions', 'Photography and copywriting', 'Ongoing maintenance and updates']],
      ['h2', 'How to compare quotations'],
      ['p', 'Compare like for like: the same page count, features and content responsibilities. A lower price often reflects a smaller scope or a template approach — which may be fine, as long as you know what you are buying.'],
      ['p', 'Ask to see relevant examples, and confirm who owns the website and its content after launch.'],
    ],
    related: [['View our pricing and packages', '/pricing/'], ['Our website development process', '/our-process/']],
  },
  {
    slug: 'what-is-geo-ai-search', cat: 'Search Foundations', date: '23 October 2026', iso: '2026-10-23',
    title: 'What Is GEO and How Does Modern Search Affect Businesses?',
    excerpt: 'A plain-language explanation of Generative Engine Optimisation (GEO) and practical steps businesses can take as answer-led search grows.',
    body: [
      ['h2', 'What GEO means'],
      ['p', 'Answer-led search tools summarise information from across the web into a direct answer. GEO focuses on making your content a reliable, well-structured source for those summaries.'],
      ['h2', 'How GEO relates to SEO'],
      ['p', 'Traditional SEO helps pages rank in search results. GEO shares the same foundations — crawlable content, clear structure, accurate information — and adds emphasis on direct answers and consistent business identity.'],
      ['h2', 'Practical steps for businesses'],
      ['p', 'These steps help both human readers and search systems:'],
      ['ul', ['Answer common customer questions directly and concisely', 'Use descriptive headings that match how people ask questions', 'Describe your services, service area and industries precisely', 'Keep business details consistent across your website and listings', 'Show authorship and publication dates on articles', 'Avoid exaggerated or unverifiable claims']],
      ['h2', 'What GEO cannot promise'],
      ['p', 'No one controls how search tools select sources. GEO improves the clarity and usefulness of your content, but it cannot guarantee that your business will be mentioned in any search-generated answer.'],
    ],
    related: [['SEO & GEO questions answered', '/faq/'], ['SEO-friendly website design', '/website-design/']],
  },
  {
    "slug": "why-singapore-smes-need-a-professional-website",
    "cat": "Business Growth",
    "date": "29 November 2026",
    "iso": "2026-11-29",
    "title": "Why Singapore SMEs Need a Professional Website",
    "excerpt": "What a website does for a small business that a social profile or a listing cannot, and how to tell when yours is holding you back.",
    "body": [
      [
        "h2",
        "Customers look you up before they contact you"
      ],
      [
        "p",
        "Most people check a business online before they call, message or visit. They are looking for simple things: what you offer, where you are, what it costs and whether you seem reliable. If they cannot find those answers quickly, many move on to a business that makes it easier."
      ],
      [
        "p",
        "A website is the one place where you decide how those answers are presented. It works at any hour, and it gives the same clear account of your business to every visitor."
      ],
      [
        "h2",
        "What a website gives a small business"
      ],
      [
        "ul",
        [
          "Credibility: a business with its own website and domain reads as established.",
          "Clarity: your services, prices and process, explained in your own words.",
          "Visibility: pages that search engines can read and show to people looking for what you do.",
          "Enquiries: a form or a WhatsApp link that turns a visit into a conversation.",
          "Ownership: a channel that does not depend on another company’s platform or rules."
        ]
      ],
      [
        "h2",
        "Why a social profile is not enough"
      ],
      [
        "p",
        "Social media is useful for staying visible, but it is built for browsing. Posts are quickly buried, information is scattered across captions and highlights, and the platform decides who sees what. A customer who wants your opening hours or a list of services should not have to scroll for it."
      ],
      [
        "p",
        "A website does the opposite job. It holds the permanent information and makes it easy to find. The two work best together, with social posts leading people back to the website."
      ],
      [
        "h2",
        "Signs your current website is holding you back"
      ],
      [
        "ul",
        [
          "It is hard to read or use on a phone.",
          "Information is out of date, or you cannot update it yourself.",
          "Pages load slowly.",
          "Visitors rarely get in touch.",
          "It no longer looks like the business you run today."
        ]
      ],
      [
        "h2",
        "Where to start"
      ],
      [
        "p",
        "A first website does not need to be large. A single, well-planned page with a clear introduction, your services, proof of your work and a way to contact you is enough for many small businesses. It can grow into a fuller website as the business does."
      ]
    ],
    "related": [
      [
        "One-page websites",
        "/one-page-website/"
      ],
      [
        "Website design services",
        "/website-design/"
      ]
    ]
  },
  {
    "slug": "website-vs-social-media",
    "cat": "Digital Presence",
    "date": "29 November 2026",
    "iso": "2026-11-29",
    "title": "Website vs Social Media: What Should Businesses Prioritise?",
    "excerpt": "Both matter, but they do different jobs. A practical way to decide where your time and budget should go first.",
    "body": [
      [
        "h2",
        "They are not the same tool"
      ],
      [
        "p",
        "A website and a social media profile are often treated as alternatives. They are closer to a shop and a signboard. Social media gets attention and keeps you in front of people. A website holds the full picture and is where a decision is usually made."
      ],
      [
        "h2",
        "What social media does well"
      ],
      [
        "ul",
        [
          "Reaching new people through shares, tags and recommendations.",
          "Showing day-to-day activity, new work and personality.",
          "Quick conversations through comments and direct messages.",
          "Costing little to start."
        ]
      ],
      [
        "h2",
        "What a website does well"
      ],
      [
        "ul",
        [
          "Presenting complete, organised information in one place.",
          "Appearing in search results when people look for your service.",
          "Taking enquiries, bookings or orders in a consistent format.",
          "Staying under your control, whatever happens to a platform.",
          "Building trust with customers who want to check you are established."
        ]
      ],
      [
        "h2",
        "The risks of relying on one platform"
      ],
      [
        "p",
        "A social account sits on someone else’s property. Reach can fall when a platform changes how it shows posts, and an account can be restricted or lost. If that profile is your only presence, your customers have no other way to find you."
      ],
      [
        "h2",
        "A sensible order of priority"
      ],
      [
        "p",
        "For most businesses the practical answer is to build the website first, then use social media to send people to it. The website is the stable base: your services, prices, proof and contact details. Social media is the activity around it."
      ],
      [
        "ul",
        [
          "Start with a clear, simple website, even a single page.",
          "Choose one or two social platforms your customers actually use.",
          "Link every profile to the website, and the website to every profile.",
          "Post regularly, and point people to the website for details and enquiries."
        ]
      ],
      [
        "h2",
        "When social media can come first"
      ],
      [
        "p",
        "If you are testing an idea, selling to people you already know, or have no budget yet, a social profile is a reasonable place to begin. Once enquiries become regular, or you find yourself answering the same questions repeatedly, that is the moment a website starts paying for itself."
      ]
    ],
    "related": [
      [
        "Website design services",
        "/website-design/"
      ],
      [
        "Frequently asked questions",
        "/faq/"
      ]
    ]
  },
  {
    "slug": "restaurant-website-features",
    "cat": "Industry Insights",
    "date": "29 November 2026",
    "iso": "2026-11-29",
    "title": "Essential Features Every Restaurant Website Should Have",
    "excerpt": "Diners want a few answers quickly. The features that provide them, and the ones worth adding as you grow.",
    "body": [
      [
        "h2",
        "What diners look for"
      ],
      [
        "p",
        "Someone visiting a restaurant website usually wants one of four things: the menu, the location, the opening hours or a way to book. A good restaurant website puts all four within a tap or two, especially on a phone, where most of these searches happen."
      ],
      [
        "h2",
        "The essentials"
      ],
      [
        "ul",
        [
          "A readable menu: text on the page with prices, so it loads quickly and can be read on a phone. A PDF alone is hard to read on a small screen.",
          "Location and directions: the address, a map and the nearest MRT station or parking.",
          "Opening hours: current hours, including public holidays and last orders.",
          "A way to book: a reservation link or form, with a phone number as a fallback.",
          "Contact options: a phone number and a WhatsApp link that work with one tap.",
          "Photography: a small set of good photos of the food and the space."
        ]
      ],
      [
        "h2",
        "Worth adding"
      ],
      [
        "ul",
        [
          "Online ordering or pre-orders for takeaway, festive sets and bulk orders.",
          "Promotions and seasonal menus, with clear dates.",
          "Dietary information such as halal status, vegetarian options and allergens.",
          "Private dining and events, with an enquiry form.",
          "Links to your social profiles and review pages."
        ]
      ],
      [
        "h2",
        "Keep it current"
      ],
      [
        "p",
        "Out-of-date information costs customers. A menu with old prices or hours that changed months ago leads to wasted trips and poor reviews. Choose a setup that lets you change menu items, prices and hours yourself, without waiting for someone technical."
      ],
      [
        "h2",
        "Why not rely on delivery apps and listings"
      ],
      [
        "p",
        "Delivery apps and listing sites are useful for reach, but they show your restaurant beside your competitors, in their layout and on their terms. Your own website presents your brand, your full menu and your story the way you want, and sends bookings and orders directly to you."
      ],
      [
        "h2",
        "A simple checklist"
      ],
      [
        "ul",
        [
          "Can a visitor find the menu, hours and address within a few seconds?",
          "Does everything work properly on a phone?",
          "Can a table be booked without a phone call?",
          "Can you update the menu yourself?",
          "Is the information the same on your website, social profiles and map listing?"
        ]
      ]
    ],
    "related": [
      [
        "Pre-order and online ordering pages",
        "/online-ordering-page/"
      ],
      [
        "Booking pages",
        "/booking-page/"
      ]
    ]
  },
  {
    "slug": "what-is-seo",
    "cat": "Search Foundations",
    "date": "29 November 2026",
    "iso": "2026-11-29",
    "title": "What Is SEO and Why Does It Matter?",
    "excerpt": "A plain-language explanation of search engine optimisation, what a website needs to have in place, and what no one can promise.",
    "body": [
      [
        "h2",
        "What SEO means"
      ],
      [
        "p",
        "SEO stands for search engine optimisation. It is the work of making a website easy for search engines such as Google to read, understand and recommend, so that it appears when people search for what you offer."
      ],
      [
        "p",
        "It matters because search is where many customers begin. Someone typing a service and a location is already looking to buy. Appearing in those results puts you in front of people at the moment they are deciding."
      ],
      [
        "h2",
        "How search engines decide what to show"
      ],
      [
        "p",
        "Search engines read pages, work out what each one is about, and rank them by how well they answer a search. They consider the words on the page, how the website is built, how quickly it loads, whether it works on phones and whether other trusted websites refer to it."
      ],
      [
        "h2",
        "The three parts of SEO"
      ],
      [
        "ul",
        [
          "Technical: a website that loads quickly, works on phones and can be read by search engines.",
          "On-page: clear page titles, headings and descriptions, and content that answers real questions.",
          "Off-page: mentions and links from other reputable websites, and consistent business details across listings."
        ]
      ],
      [
        "h2",
        "What should be in place from day one"
      ],
      [
        "ul",
        [
          "A descriptive title and description for every page.",
          "Headings that say plainly what each section covers.",
          "Page addresses that are short and readable.",
          "A sitemap, so search engines can find every page.",
          "Structured data that tells search engines about your business.",
          "Fast loading and a layout that works on phones."
        ]
      ],
      [
        "h2",
        "What takes time"
      ],
      [
        "p",
        "Foundations can be built in from the start. Results cannot be rushed. Search engines take weeks or months to revisit a website and adjust where it appears, and position depends on how many other businesses are competing for the same searches."
      ],
      [
        "h2",
        "What no one can promise"
      ],
      [
        "p",
        "No studio or consultant controls a search engine. Be cautious of anyone who guarantees a first-page position. What can be done is to build a website that is clear, fast and useful, keep it current, and give search engines every reason to recommend it."
      ]
    ],
    "related": [
      [
        "What is GEO?",
        "/insights/what-is-geo-ai-search/"
      ],
      [
        "Website design services",
        "/website-design/"
      ]
    ]
  },
  {
    "slug": "how-long-to-build-a-business-website",
    "cat": "Website Design",
    "date": "29 November 2026",
    "iso": "2026-11-29",
    "title": "How Long Does It Take to Build a Business Website?",
    "excerpt": "What decides the timeline, where projects usually slow down, and how to keep yours moving.",
    "body": [
      [
        "h2",
        "It depends on scope"
      ],
      [
        "p",
        "A single-page website and an online shop with many products are very different amounts of work. The honest answer to how long a website takes is that it depends on what is being built, and on how quickly content and feedback arrive."
      ],
      [
        "h2",
        "What affects the timeline"
      ],
      [
        "ul",
        [
          "Number of pages: more pages means more design, writing and testing.",
          "Features: booking, ordering, payments and integrations each add time.",
          "Content: whether text and photos are ready, or still need to be produced.",
          "Feedback: how quickly each stage is reviewed and approved.",
          "Revisions: the number and size of changes requested.",
          "Third parties: domains, hosting, payment providers and booking systems that need setting up."
        ]
      ],
      [
        "h2",
        "The stages every project goes through"
      ],
      [
        "ul",
        [
          "Discover: understanding the business, its customers and the goals.",
          "Plan: agreeing pages, features, content and a schedule.",
          "Design: setting the visual direction and designing key pages.",
          "Develop: building the website and connecting what it needs.",
          "Test and refine: checking devices, forms, speed and details.",
          "Launch and handover: connecting the domain and going live."
        ]
      ],
      [
        "h2",
        "Where projects usually slow down"
      ],
      [
        "p",
        "Delays are rarely caused by the build itself. The most common causes are content that is not ready, feedback that arrives late or from several people separately, and requirements that change midway. Each one is avoidable with a little preparation."
      ],
      [
        "h2",
        "How to keep your project moving"
      ],
      [
        "ul",
        [
          "Gather your text, logo and photos before work begins.",
          "Choose one person to give consolidated feedback.",
          "Agree the pages and features at the start, and keep later ideas for a second phase.",
          "Reply to questions promptly, even if briefly.",
          "Arrange access to your domain early."
        ]
      ],
      [
        "h2",
        "Ask for a schedule"
      ],
      [
        "p",
        "A clear proposal sets out each stage with what you provide and what you receive. Ask for that schedule before work begins, so both sides know what is expected and when."
      ]
    ],
    "related": [
      [
        "Our website development process",
        "/our-process/"
      ],
      [
        "Pricing and packages",
        "/pricing/"
      ]
    ]
  },
];

const comingSoon = [];

const legal = {
  draftNote: 'Draft for review. This document has not yet been reviewed by a legal professional and is provided as a starting point only.',
  privacyEffective: '29 November 2026',
  // Each section: [heading, [blocks]]. A block is a paragraph (string) or a bulleted list (array of strings).
  privacy: [
    ['1. Who we are', ['ORYQEN STUDIOS is the website design and digital-experience division of Oryqen Labs, based in Singapore. This policy explains how we collect, use, disclose and protect personal data in line with Singapore’s Personal Data Protection Act 2012 (PDPA).']],
    ['2. Personal data we collect', [
      'When you send an enquiry through our contact form, we collect:',
      ['your name and company name', 'your email address and mobile number', 'your industry and the type of project', 'your project requirements', 'your estimated budget, preferred timeline, existing website and how you found us, if you choose to give them', 'whether you have asked to receive updates about Oryqen Labs’ AI tools'],
      'If you contact us by email or WhatsApp instead, we receive whatever you send us there, including your email address or phone number.',
      'We do not ask for, and ask you not to send, sensitive personal data such as identification numbers or financial account details.',
    ]],
    ['3. How we use your data', [
      'We use your personal data to:',
      ['respond to your enquiry', 'prepare a proposal or quotation', 'communicate with you about a current or potential project'],
      'Marketing. ORYQEN STUDIOS is a division of Oryqen Labs, which builds AI tools that help businesses reduce micromanagement in day-to-day task execution. If you tick the optional updates box on our enquiry form, we and Oryqen Labs may use your name, email address and mobile number to send you information about these tools by email or WhatsApp. We send these messages only to people who have ticked that box.',
      'You can opt out of marketing at any time, free of charge, by replying “STOP” to any message or by emailing oryqenstudios@gmail.com. Opting out does not affect our handling of your enquiry or project.',
      'We do not sell personal data.',
    ]],
    ['4. Consent', [
      'By ticking the consent box and submitting the enquiry form, you consent to us collecting and using your personal data to handle your enquiry. The updates box is separate and optional: we send marketing messages only if you tick it.',
      'You may withdraw either consent at any time by contacting us. If you withdraw consent to us handling your enquiry, we may be unable to continue with it.',
    ]],
    ['5. Who we share it with', [
      'We share personal data only with our parent organisation and with service providers that help us run this website and handle enquiries:',
      ['Oryqen Labs, our parent organisation, for the marketing purpose described in section 3, where you have asked to receive updates', 'FormSubmit, which delivers enquiry form submissions to our email inbox', 'Google, which provides our email (Gmail)', 'Vercel, which hosts this website', 'WhatsApp, if you choose to message us there or have asked to receive updates there'],
      'These providers may process data outside Singapore. Where they do, we rely on providers that maintain appropriate standards of protection.',
      'We may also disclose personal data where the law requires it.',
    ]],
    ['6. Cookies and analytics', [
      'This website does not use advertising or tracking cookies, and we do not currently run analytics. Your browser stores one small item for the length of your visit so the loading animation plays only once; it does not identify you. The website loads its typefaces from Google Fonts, so your browser connects to Google to fetch them.',
      'If we add analytics in future, we will update this section first.',
    ]],
    ['7. How long we keep it', ['We keep enquiry data only for as long as we need it. Enquiries that do not become projects are deleted within 12 months. Data relating to projects we take on is kept for as long as the project and our legal obligations require.']],
    ['8. How we protect it', ['We take reasonable steps to protect personal data against unauthorised access, use or disclosure, including limiting access to our email account and the accounts that run this website. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.']],
    ['9. Your rights', [
      'You may ask us to:',
      ['tell you what personal data we hold about you and how it has been used in the past year', 'correct personal data that is inaccurate or incomplete', 'stop using your personal data, by withdrawing consent'],
      'We will respond within a reasonable time, and within 30 days where the PDPA requires.',
    ]],
    ['10. Contact', ['For any request or question about your personal data, contact the Data Protection Officer, ORYQEN STUDIOS, at oryqenstudios@gmail.com.']],
    ['11. Changes to this policy', ['We may update this policy from time to time. The latest version will always be on this page, with its effective date.']],
  ],
  termsEffective: '29 November 2026',
  // Same shape as the privacy policy. "[Privacy Policy]" becomes a link to that page.
  terms: [
    ['1. About these terms', ['This website is operated by ORYQEN STUDIOS, the website design and digital-experience division of Oryqen Labs, based in Singapore. By using this website you agree to these terms. If you do not agree, please do not use the website.']],
    ['2. Using this website', [
      'You may browse this website and contact us through it for lawful purposes. You agree not to:',
      ['interfere with the website’s operation or security', 'attempt to gain unauthorised access to it or to the systems behind it', 'copy or extract its content by automated means without our permission', 'submit false information or enquiries on behalf of someone else without their authority'],
    ]],
    ['3. Information on this website', ['The content is provided for general information about our services. We aim to keep it accurate and current, but we make no warranty that it is complete, up to date or suited to any particular purpose. Service descriptions, packages and timelines shown here are indicative and are not an offer.']],
    ['4. Enquiries and quotations', ['Sending an enquiry does not create a contract or oblige either of us to proceed. Any quotation we provide is based on the requirements you give us and is valid for the period stated in it.']],
    ['5. Project engagements', [
      'Website projects are governed by a separate written proposal or agreement, which sets out the scope, deliverables, fees, revision stages, timeline and ownership.',
      'Payment is in two parts: a 50% deposit begins the project, and the remaining 50% is due before launch.',
    ]],
    ['6. Portfolio and concept projects', ['Projects labelled as concepts are created to demonstrate our approach. They are not work for actual clients, and any brands, products, prices, reviews or contact details shown in them are fictional or illustrative. No client, sales or performance results are claimed for them.']],
    ['7. Intellectual property', ['Unless stated otherwise, the design, text, graphics and code of this website belong to ORYQEN STUDIOS and may not be reproduced without our written permission. Ownership of work we produce for a client is set out in that client’s agreement.']],
    ['8. Third-party websites and services', ['This website links to other websites, including live project demonstrations, and uses third-party services to host it and to deliver enquiries. We are not responsible for the content or practices of websites we do not operate.']],
    ['9. Privacy', ['Our [Privacy Policy] explains how we handle personal data and forms part of these terms.']],
    ['10. Limitation of liability', ['This website is provided “as is”. To the extent permitted by law, ORYQEN STUDIOS is not liable for any loss or damage arising from the use of, or inability to use, this website or its content. Nothing in these terms excludes liability that cannot be excluded under Singapore law.']],
    ['11. Changes to these terms', ['We may update these terms from time to time. The latest version will always be on this page, with its effective date. Continued use of the website means you accept the updated terms.']],
    ['12. Governing law', ['These terms are governed by the laws of Singapore.']],
    ['13. Contact', ['Questions about these terms can be sent to oryqenstudios@gmail.com.']],
  ],
};

const contactForm = {
  industries: ['F&B / Restaurant', 'Interior Design / Renovation', 'Professional Services', 'Retail / Lifestyle', 'Other'],
  types: ['Website design', 'One-page website', 'Pre-order or online ordering page', 'Booking page', 'Online shop', 'Website redesign', 'Website care plan', 'Not sure yet'],
  budgets: ['Prefer not to say', 'Under S$3,000', 'S$3,000 – S$6,000', 'S$6,000 – S$12,000', 'Above S$12,000'],
  timelines: ['Flexible', 'Within 1 month', '1–3 months', '3+ months'],
};

module.exports = { offerings, site, processSteps, faq, faqGroups, services, projects, filters, home, about, pricing, articles, comingSoon, legal, contactForm };
