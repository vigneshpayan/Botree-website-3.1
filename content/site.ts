/**
 * Homepage copy and data.
 *
 * Sources
 *  - "v1": taken verbatim from the Version 1 site (botree-website-21.vercel.app),
 *    whose copy is itself taken from botree.ai. Still needs owner sign-off before launch.
 *  - "illustrative": sample content, always labelled on the page.
 *  - "pending": drafted for this concept, to be approved.
 * See CONTENT_REVIEW.md.
 */

export type Status = "pending" | "illustrative" | "placeholder" | "approved";

export const nav = {
  groups: [
    { label: "Explore Products", items: [
      { label: "Botree Prism", href: "#prism" },
      { label: "Prism modules", href: "#platform" },
      { label: "AI in action", href: "#ai" },
    ] },
    { label: "Company", items: [
      { label: "Customers", href: "#customers" },
      { label: "Enterprise", href: "#enterprise" },
      { label: "Contact", href: "#footer" },
    ] },
    { label: "Resources", items: [
      { label: "How Prism works", href: "#how-prism-works" },
      { label: "The RTM journey", href: "#journey" },
      { label: "The market problem", href: "#problem" },
    ] },
  ],
  cta: "Book a demo",
};

export const logo = (n: number) => `/logos/logo-${String(n).padStart(2, "0")}.png`;

/** Customer logos from V1 (file number → name). */
export const customers: { n: number; name: string }[] = [
  { n: 1, name: "Amul" }, { n: 6, name: "Dabur" }, { n: 23, name: "Nestlé" }, { n: 17, name: "Marico" },
  { n: 30, name: "Nivea" }, { n: 11, name: "Parle" }, { n: 7, name: "Dr. Reddy's" }, { n: 50, name: "Royal Canin" },
  { n: 45, name: "Kellogg's" }, { n: 8, name: "Jyothy Labs" }, { n: 55, name: "Henkel" }, { n: 38, name: "Abbott" },
  { n: 14, name: "Wipro" }, { n: 64, name: "Havells" }, { n: 60, name: "Haleon" }, { n: 49, name: "Mars Snacking" },
  { n: 53, name: "Perfetti Van Melle" }, { n: 18, name: "Lupin" }, { n: 59, name: "Cipla Health" }, { n: 40, name: "MTR" },
  { n: 37, name: "Unicharm" }, { n: 65, name: "Maruti Suzuki" }, { n: 61, name: "V-Guard" }, { n: 26, name: "Paper Boat" },
];

export const hero = {
  headline: ["The Route-to-Market Backbone", "for the AI Era."],
  body: "Reach every outlet through distributors, sales teams, vans and retailers. Turn every order into the next right decision.",
  primary: "Book a demo",
};

export const statement = {
  lead: "One platform behind $36B of GMV, 100K+ distributors and 5M+ outlets.",
  rest: "From the first order to the next right decision, Botree runs the route to market for the brands behind India's busiest shelves.",
};

export const metrics = [
  { value: "$36B", label: "GMV" },
  { value: "18M+", label: "Orders processed" },
  { value: "100K+", label: "Distributors" },
  { value: "50K+", label: "Sales users" },
  { value: "5M+", label: "Retail outlets" },
  { value: "11", label: "Countries" },
  { value: "90%", label: "Customer retention" },
];

export type StakeholderId = "distributor" | "salesperson" | "retailer";

export const problem = {
  headline: "Three people decide your growth every day.",
  body: "See what changes for each of them with Botree.",
  stakeholders: [
    {
      id: "distributor" as StakeholderId, label: "The distributor", decides: "Decides how much to carry", title: "Orders for real demand.",
      today: ["Holds back while claims are pending", "Fast lines sell out midweek", "Orders on instinct"],
      withBotree: ["Claims settle on time", "Restocks before the shelf runs out", "Orders from real secondary sales"],
      stats: [{ v: "85%", l: "Faster order-to-billing" }, { v: "100%", l: "Visibility into secondary sales" }],
      runsOn: ["Botree DMS", "Botree FlexiDMS"], source: "v1",
    },
    {
      id: "salesperson" as StakeholderId, label: "The salesperson", decides: "Decides where your growth goes", title: "Sells where the growth is.",
      today: ["Visits the outlets he knows", "Same beat for months", "Same pitch, schemes unused"],
      withBotree: ["Visits the outlets ready to grow", "A beat that moves with the market", "The right order and scheme per outlet"],
      stats: [{ v: "20%", l: "Increase in sales per outlet" }, { v: "40%", l: "Reduction in stockouts" }],
      runsOn: ["Botree SFA", "Van Sales", "Spoors by Botree"], source: "v1",
    },
    {
      id: "retailer" as StakeholderId, label: "The retailer", decides: "Decides who earns the shelf", title: "Stocks more of your brand.",
      today: ["Never sees the live scheme", "Runs out and stocks a rival", "Reorders from memory"],
      withBotree: ["Sees schemes as he orders", "Nudged before stock runs out", "Discovers what sells in stores like his"],
      stats: [{ v: "40%", l: "More orders placed after hours" }],
      runsOn: ["Botree RetailOne"], source: "v1",
    },
  ],
};

export const ai = {
  headline: "From market data to intelligent action.",
  sub: "Most AI starts with a model. Ours starts with your market.",
  body: "A recommendation is only useful if it rests on real context and ends in an outcome you can measure.",
  ladder: [
    { n: "01", q: "What happened", t: "Visibility", b: "Every distributor, salesperson and outlet in one view. Where most RTM systems stop." },
    { n: "02", q: "What will happen", t: "Predictive", b: "Which line runs out next week. Which outlet is slipping. Which scheme will pay back." },
    { n: "03", q: "What to do", t: "Prescriptive", b: "The outlet to visit first, the order to suggest, the target each rep should carry." },
    { n: "04", q: "Gets it done", t: "Agentic", b: "Prepares the order, nudges the rep, reshapes the beat. Within rules you set, with people in control." },
  ],
  flow: {
    context: { k: "01 · Context", t: "What Botree already runs", items: ["Distributor billing", "Stock", "Claims", "Field visit", "Order", "Retailer reorder", "Scheme"] },
    intelligence: { k: "02 · Intelligence", t: "Botree Prism", items: ["Predicts what will happen", "Prescribes what to do", "Acts on it, within rules you set"] },
    outcome: { k: "03 · Outcome", t: "What your board tracks", items: ["More sell-out per outlet", "Fewer stock-outs", "Faster claims and billing", "Schemes that pay back"] },
  },
};

export const prism = {
  headline: "What if you could ask your entire market a question?",
  body: "Agents are easy to claim. Context is not. Prism learns from the transactions Botree already runs, not from a data lake assembled after the fact.",
  primary: "Explore Botree Prism",
  secondary: "Book a personalised demo",
  questions: [
    {
      q: "Why are secondary sales down in Madurai?",
      summary: "Three distributors are under 3 days of stock on fast lines, and 142 outlets on Beat 9 were not visited in two weeks. Reorders and a revised beat are ready for review.",
      evidence: ["3 distributors under 3 days of stock on fast lines", "142 outlets on Beat 9 not visited in two weeks"],
      actions: ["Review the prepared reorders", "Approve the revised Beat 9 route"],
      impact: "Fast lines restocked and lapsed outlets back on the beat",
    },
    {
      q: "Which outlets should Beat 4 visit tomorrow?",
      summary: "Prioritise 18 outlets: 11 are due for reorder, 4 show declining lines per call and 3 are new outlets with no second order yet.",
      evidence: ["11 outlets past their usual reorder interval", "4 outlets with falling lines per call over 3 visits", "3 new outlets awaiting a repeat order"],
      actions: ["Push the optimised route to the rep's app", "Pre-load a suggested order per outlet"],
      impact: "More productive calls in the same working day",
    },
    {
      q: "Is the festive scheme paying back?",
      summary: "The scheme is lifting volume in urban outlets but under-performing in rural general trade, where uptake is low.",
      evidence: ["Uptake concentrated in urban outlets", "Rural outlets show low claim rate and flat volume"],
      actions: ["Shift remaining budget to high-response clusters", "Simplify the slab for rural outlets"],
      impact: "Better return on the remaining trade spend",
    },
  ],
  kpis: [
    { label: "Secondary sales", value: "₹4.2 Cr", delta: "-6.1%" },
    { label: "Productive calls", value: "68%", delta: "-3.4%" },
    { label: "Fill rate", value: "91%", delta: "+1.2%" },
  ],
};

export type StopArt = "distributor" | "salesperson" | "retailer" | "hq";
export type Stop = { time: string; who: string; art: StopArt; prod: string; h: string; p: string; wrong: string; prism: string; stats: { v: string; l: string }[] };

// DRAFT COPY: merged from the earlier 8-stop day. Confirm with the client before launch.
export const journey = {
  tag: "Prism in action",
  headline: "Follow one carton from your factory to the shelf,",
  headlineTone: "and back again.",
  body: "One illustrative day, four stops. At each one: who decides, what usually goes wrong, and where Prism steps in.",
  stops: [
    {
      time: "8:30 am", who: "The distributor", art: "distributor", prod: "Botree DMS",
      h: "The distributor decides how much of your brand to carry.",
      p: "Cartons leave your depot. The distributor places the order, bills retailers and files claims for the schemes he ran.",
      wrong: "He orders on instinct and last month's numbers, holds back while claims are pending, and keys bills in by hand.",
      prism: "Auto Replenishment suggests the next order before fast lines run out, and Fraudulent distributor analysis flags claims that don't match real sales.",
      stats: [{ v: "32%", l: "improvement in fill rates" }, { v: "85%", l: "faster order-to-billing" }],
    },
    {
      time: "1:30 pm", who: "The salesperson", art: "salesperson", prod: "Botree SFA",
      h: "The salesperson decides where your growth goes.",
      p: "The rep works the beat, takes orders and checks the shelf against the plan.",
      wrong: "The same route every week. Slipping outlets get missed, and range gaps surface only at month end.",
      prism: "Route Optimization reshapes the beat, Product Recommender suggests the order, and AI Nudges flag range gaps in the store.",
      stats: [{ v: "12%", l: "increase in product assortment" }],
    },
    {
      time: "6:00 pm", who: "The retailer", art: "retailer", prod: "Botree Retailer App",
      h: "The retailer decides who earns the shelf.",
      p: "The retailer chooses what to stock, and tops up after closing for tomorrow.",
      wrong: "He orders what the rep remembers to mention, rarely hears about schemes, and waits for the next visit to reorder.",
      prism: "AI Ordering prepares the order from buying patterns and live schemes, at any time of day.",
      stats: [{ v: "One tap", l: "to confirm a suggested order" }],
    },
    {
      time: "11:00 pm", who: "Back to HQ", art: "hq", prod: "Botree Prism",
      h: "Every sale comes back as tomorrow's plan.",
      p: "Orders, visits and sales flow back to HQ overnight.",
      wrong: "Secondary sales arrive weeks late in spreadsheets, so decisions run on old numbers.",
      prism: "Outlet Pulse and the Channel Performance Dashboard show what to fix, and Target Disaggregation sets tomorrow's targets.",
      stats: [{ v: "100%", l: "visibility into secondary sales" }],
    },
  ] as Stop[],
};

export type ModuleKind = "AI/ML" | "Agentic";
export type PrismModule = { for: string; kind: ModuleKind; name: string; body: string; outcome: string; stat?: string };

export const modules = {
  tag: "Botree Prism modules",
  headline: "Prism modules, organised around the job to be done.",
  body: "Every module ends in an outcome, not a report.",
  jobs: [
    {
      id: "sell", label: "Sell more per outlet",
      items: [
        { for: "For the salesperson", kind: "AI/ML", name: "AI Product Recommender", body: "The right products and quantities for each outlet, with a suggested order ready on screen.", stat: "12%", outcome: "increase in product assortment" },
        { for: "For rep and retailer", kind: "Agentic", name: "AI Ordering", body: "Orders prepared from buying patterns, stock and live schemes, ready to confirm in one tap.", outcome: "Faster order capture, with fewer lines missed" },
        { for: "For the distributor", kind: "Agentic", name: "Auto Replenishment", body: "Restock suggested from real secondary sales before fast lines run out.", outcome: "Fast lines back on the shelf before anyone notices a gap" },
        { for: "For every role", kind: "Agentic", name: "AI Nudges", body: "Timely prompts on schemes, range gaps and low stock, inside the app each person already uses.", outcome: "Schemes used, range gaps closed, stock-outs avoided" },
      ] as PrismModule[],
    },
    {
      id: "cover", label: "Cover the right outlets",
      items: [
        { for: "For the salesperson", kind: "Agentic", name: "AI Route Optimization", body: "Beats that adapt as the market moves, so every route earns its time.", stat: "30%", outcome: "growth in sales productivity" },
        { for: "For sales leadership", kind: "Agentic", name: "Outlet Pulse", body: "Growth pockets and at-risk outlets surfaced early, while there is still time to act.", stat: "22%", outcome: "decrease in outlet de-growth" },
        { for: "For sales leadership", kind: "AI/ML", name: "Target Disaggregation", body: "Business targets translated into outlet-level execution for every rep.", stat: "80%", outcome: "of target-setting work automated" },
      ] as PrismModule[],
    },
    {
      id: "spend", label: "Spend trade money wisely",
      items: [
        { for: "For trade marketing", kind: "AI/ML", name: "Scheme Simulation", body: "Likely returns evaluated before trade spend is committed.", stat: "14%", outcome: "better trade spend effectiveness" },
        { for: "For finance and audit", kind: "AI/ML", name: "Fraud Sales Alert", body: "Unusual sales and claim patterns flagged early to protect revenue.", stat: "30%", outcome: "higher fraud detection efficiency" },
      ] as PrismModule[],
    },
    {
      id: "see", label: "See and act faster",
      items: [
        { for: "For sales leadership", kind: "Agentic", name: "AI Conversational Reporting", body: "Ask in plain English about any distributor, beat or brand, and get the why with the next action.", outcome: "Answers in minutes, not the next reporting cycle" },
        { for: "For the salesperson", kind: "AI/ML", name: "AI Scanalytics", body: "Image recognition that checks shelf and store execution from a photo.", outcome: "Shelf execution verified without manual audits" },
      ] as PrismModule[],
    },
  ],
};

export const stories: { title: string; customer: string; logo: number | null; quote: string; photo: string; photoIsLogo?: boolean; person: string; role: string }[] = [
  { title: "100% DMS coverage", customer: "Jyothy Labs", logo: 8, quote: "With 2000+ distributors now on board, our DMS has 100% coverage, providing us with invaluable data insights and visibility to boost nationwide sales. The team and product's ability to handle mass rollouts without any major challenges was appreciable.", photo: "/people/ravi-razdan.webp", person: "Ravi Razdan", role: "Director IT & HR, Jyothy Labs Ltd." },
  { title: "Trusted tech partnership", customer: "Amul (GCMMF)", logo: 1, quote: "We wanted to provide one of the best applications to our distributors and salesmen, so we partnered with Botree for end-to-end services, which include DMS, Mobile DMS, SFA, Retailer app, and even our server management. … We believe that we've selected the right partner.", photo: "/people/ajay-seth.webp", person: "Ajay Seth", role: "Head – IT, Amul (GCMMF)" },
  { title: "Delivering sales excellence", customer: "Royal Canin", logo: 50, quote: "With seamless stock reporting, data-driven analytics and comprehensive visibility of our sales distribution across multiple channels, Botree DMS & SFA streamlined our operations, boosting order fulfillment and retailer satisfaction, thus driving strategic business growth.", photo: "/people/aritra-chakraborty.webp", person: "Aritra Chakraborty", role: "Digital Technologies Lead, Royal Canin India" },
  { title: "Smooth rollout experience", customer: "Dabur", logo: 6, quote: "Botree SFA provides granular-level data visibility to our sales team. … The Botree team was very responsive throughout the deployment process, which facilitated a rapid roll-out.", photo: "/people/kaustubh-dabral.webp", person: "Kaustubh Dabral", role: "Global Chief Information Officer, Dabur India Limited" },
  { title: "Smart data excellence", customer: "Nivea", logo: 30, quote: "The Botree Suite has greatly enhanced our operational efficiency, providing data-driven insights that have empowered us to make informed decisions and improve financial management.", photo: "/people/rohit-sahni.webp", photoIsLogo: true, person: "Rohit Sahni", role: "Associate Director S&CM, Nivea" },
  { title: "35,000+ outlets added", customer: "MK Agrotech", logo: null, quote: "Botree Software has helped us streamline operations, enabling end-to-end visibility of our sales operations and market coverage. This visibility helped us identify billed and unbilled outlets, thus expanding our market presence, adding over 35,000+ new outlets within just a few months.", photo: "/people/sridhar-vaidhyanathan.webp", person: "Sridhar Vaidhyanathan", role: "COO, MK Agrotech" },
];

export const enterprise = {
  headline: "Enterprise-ready. Built for your business reality.",
  body: "Two-way integration with your ERP, compliance built into billing, and enterprise-grade security your IT team can sign off on.",
  integrations: ["SAP", "Tally", "Client ERPs", "E-invoice", "E-way bill", "Cloud-native"],
  certs: [
    { img: "ecovadis", t: "EcoVadis", s: "Sustainability rating" },
    { img: "iso27001", t: "ISO 27001", s: "Information security" },
    { img: "soc1", t: "SOC 1 Type II", s: "AICPA attestation" },
    { img: "soc2", t: "SOC 2 Type II", s: "AICPA attestation" },
    { img: "dpdpa", t: "DPDPA", s: "Data protection" },
    { img: "vapt", t: "VAPT", s: "Penetration tested" },
  ],
};

export const finalCta = {
  headline: ["Your next stage of growth", "starts with one conversation."],
  body: "Discover how Botree can help your business connect distribution, unlock AI-powered intelligence and achieve measurable growth.",
  primary: "Book a personalised demo",
  secondary: "Talk to our team",
  industries: ["FMCG", "Consumer durables", "Pharmaceuticals", "Building materials", "Other"],
};

export const footer = {
  about: "Botree has been empowering businesses across all industries with robust Distribution Management and Sales Force Automation software for over 25+ years.",
  // Cropped from the live site's footer; replace with original artwork when available.
  badges: [
    { src: "/certs/badges/aicpa.png", alt: "Certified by AICPA (SOC for Service Organizations)" },
    { src: "/certs/badges/iso.png", alt: "ISO/IEC 27001 certified, TÜV SÜD" },
    { src: "/certs/badges/ecovadis.png", alt: "EcoVadis" },
    { src: "/certs/badges/gptw.png", alt: "Great Place To Work Certified, India", square: true },
  ] as { src: string; alt: string; square?: boolean }[],
  groups: [
    { title: "Products", links: ["Botree DMS", "Botree SFA", "Botree FlexiDMS", "Botree Prism", "Botree Retailer App"] },
    { title: "Botree Prism", links: ["Product Recommender", "Outlet Pulse", "Target Disaggregation", "Route Optimization", "Fraudulent Sales Alert", "Channel Performance Dashboard"] },
    { title: "Resources", links: ["Blog", "Case Studies", "E-book", "Webinar", "Podcast", "Customer Reviews", "Newsroom"] },
    { title: "Company", links: ["About Us", "Contact Us", "Careers", "Report a Grievance"] },
  ],
  address: ["Botree Software", "WSS Towers, 107 & 108, Harris Road,", "Chennai – 600002"],
  phone: "+91 9840261185",
  email: "contactus@botree.co.in",
  legal: ["CSR Policy", "Privacy policy"],
  tagline: "Empowering businesses across industries with distribution management and sales force automation for over 25 years.",
};
