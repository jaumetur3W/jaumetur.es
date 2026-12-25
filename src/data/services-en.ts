import type { ServicePackage } from "./services";

type ServiceCopy = Pick<
  ServicePackage,
  | "name"
  | "badge"
  | "tagline"
  | "description"
  | "targetAudience"
  | "timeline"
  | "creationPrice"
  | "annualTotal"
  | "dailyCostEquivalent"
  | "amortizationSummary"
  | "ctaText"
  | "features"
  | "amortizationPoints"
  | "marketComparison"
  | "whyThisPrice"
>;

const creationBreakdown = [
  "Comprehensive requirements analysis and technical scope definition.",
  "Architecture, UI design, and implementation using specified modern technologies.",
  "Rigorous quality review: 100/100 Lighthouse performance and WCAG AA accessibility.",
  "Full source code ownership, deployment setup, and technical documentation.",
];

const monthlyBreakdown = [
  "Continuous proactive technical maintenance throughout the contract term.",
  "Prompt incident resolution, dependency security audits, and framework updates.",
  "Ongoing technical consulting to grow and evolve the digital platform.",
];

const commitmentExplanation =
  "Monthly maintenance requires a minimum one-year commitment, ensuring continuous technical support, peak speed, and long-term security.";

const marketComparisonDigital = [
  {
    name: "Local Digitization Package (Web + Social)",
    priceRange: "€290 upfront + €49/month",
    speedLighthouse: "Optimized for maximum Lighthouse score (95-100)",
    maintenanceCost: "€49/month (web menu, content updates, and social channels included)",
    hiddenCosts: "€0 order commissions",
    codeOwnership: "Everything is yours: website, digital menu, and social profiles",
    summary: "My flagship proposal: curated Google Maps presence, active social channels, and an instant mobile menu with zero middleman fees.",
  },
  {
    name: "Third-party Delivery Platforms (Glovo, Uber Eats, JustEat)",
    priceRange: "25% to 35% commission on every order",
    speedLighthouse: "Dependent on third-party mobile apps",
    maintenanceCost: "Hundreds or thousands of euros per month in commissions",
    hiddenCosts: "Customers belong to the platform; you lose direct customer relationships",
    codeOwnership: "None: total vendor lock-in",
    summary: "Extremely costly over time; drastically reduces operating margins on every dish.",
  },
  {
    name: "PDF Menu linked via a free QR code",
    priceRange: "€0 superficially",
    speedLighthouse: "Terrible user experience (slow 5-15 MB PDF downloads)",
    maintenanceCost: "€0 initially; high lost-revenue cost from frustrated diners",
    hiddenCosts: "Unreadable on mobile without zooming, zero SEO indexing, no Google Maps integration",
    codeOwnership: "None",
    summary: "Fails to convert customers, hurts brand image, and leads to walkaways during peak dining hours.",
  },
  {
    name: "Traditional Digital Agency",
    priceRange: "€1,200 to €3,500 initial setup",
    speedLighthouse: "Often slow due to generic WordPress or template themes",
    maintenanceCost: "€100 to €300/month for minimal support",
    hiddenCosts: "Extra fees for every minor menu price change or photo edit",
    codeOwnership: "Often shared or restricted by agency agreements",
    summary: "Unnecessarily expensive for local hospitality and neighborhood businesses.",
  },
];

export const servicesCopyEn: Record<string, ServiceCopy> = {
  "digitalitzacio-local": {
    name: "Local Digitization & Web Menu (Bars & Retail)",
    badge: "Key Proposal · Most Recommended",
    tagline:
      "The definitive solution for local bars, pizzerias, cafes, and neighborhood shops looking to attract customers from Google Maps and social media without middleman commissions.",
    description:
      "Based on the pizzeria demo you can see under Projects: eliminating heavy 15 MB PDFs that diners cannot open on their phones. I build your ultra-fast HTML digital menu, set up a verified Google Maps profile, and handle or optimize your social channels (Instagram/Facebook) to fill your tables without paying commissions to delivery apps.",
    targetAudience:
      "Small bars, pizzerias, family restaurants, cafes, bakeries, neighborhood stores, and local professionals without a website or with an outdated online presence.",
    timeline: "3 to 5 business days",
    creationPrice: "From €290",
    annualTotal: "€878 1st year (web menu creation + social channels + 12 months maintenance)",
    dailyCostEquivalent: "~€2.40/day during the first year (less than a coffee and pastry)",
    amortizationSummary: "Fully pays for itself with just 3 to 4 takeaway orders or dinners per month.",
    ctaText: "Start Local Digitization",
    features: [
      "Lightweight, instant-loading HTML web menu (built to load fast) optimized for smartphones",
      "Full setup, optimization, and verification of Google Maps & Google Business profile",
      "Direct WhatsApp and phone call ordering buttons with zero intermediary fees",
      "Setup and visual design for Instagram and Facebook business profiles",
      "Digital QR code designed for print (ready for tables, window decals, and flyers)",
      "Technical maintenance, hosting, menu price updates, and support included",
    ],
    amortizationPoints: [
      { title: "Recovering the cost with extra orders", metric: "3 to 4 orders a month", description: "The margin from a few extra orders or bookings can help cover the monthly fee; the result depends on each business." },
      { title: "Presence in local searches", metric: "Google Maps and nearby searches", description: "An up-to-date listing with opening hours and contact details makes it easier to find the business from a phone." },
      { title: "A web menu that works on mobile", metric: "No heavy PDF to download", description: "An HTML menu opens in the browser and can show product and allergen information." },
      { title: "Managing the online presence", metric: "Website and social profiles", description: "Updating profiles and posts helps keep the business information current." },
    ],
    marketComparison: marketComparisonDigital,
    whyThisPrice: {
      creationBreakdown,
      monthlyBreakdown,
      whyCommitmentOneYear: commitmentExplanation,
    },
  },

  "landing-page": {
    name: "High-Performance Landing Page & Conversion",
    badge: "Fast Turnaround · Maximum Conversion",
    tagline:
      "High-speed landing pages engineered for product launches, ad campaigns, and professional services with 100/100 Lighthouse performance.",
    description:
      "A fast, responsive, and persuasive landing page designed to turn ad clicks and visitors into qualified leads and sales. Built with semantic HTML, zero bloat, instant loading, and accessible UX.",
    targetAudience:
      "Startups, professionals, consultants, SaaS creators, and companies running paid ads or launching new products.",
    timeline: "5 to 7 business days",
    creationPrice: "From €390",
    annualTotal: "€750 1st year (creation + 12 months proactive maintenance)",
    dailyCostEquivalent: "~€2.05/day during the first year",
    amortizationSummary: "Recovers investment with 1 or 2 new client acquisitions.",
    ctaText: "Launch My Landing Page",
    features: [
      "Ultra-fast static HTML architecture powered by Astro and modern CSS",
      "Target of 100/100 in Lighthouse (performance, SEO and best practices)",
      "Clear call-to-action sections with accessible contact and lead capture forms",
      "Open Graph cards and social media preview assets for Twitter, LinkedIn, and WhatsApp",
      "Accessible contact form with anti-spam protection and no CAPTCHA",
      "Active technical maintenance included (required, one-year minimum term)",
    ],
    amortizationPoints: [
      { title: "Winning new clients", metric: "Depends on each business", description: "Enquiries arriving through the website can help recover the investment, depending on the value and conversion of each one." },
      { title: "Performance and ease of use", metric: "Targets agreed for the project", description: "A fast page can make browsing easier; results depend on the content, the device and the connection." },
      { title: "Licence and hosting costs", metric: "Check the total yearly cost", description: "A static architecture can reduce reliance on plugins, depending on the needs and the external services chosen." },
      { title: "Technical continuity", metric: "Maintenance included in the fee", description: "Technical follow-up covers updates and incidents as set out in the agreed plan." },
    ],
    marketComparison: [
      {
        name: "Custom High-Performance Landing Page",
        priceRange: "€390 upfront + €30/month",
        speedLighthouse: "Target: 95-100",
        maintenanceCost: "€30/month included",
        hiddenCosts: "€0",
        codeOwnership: "100% yours",
        summary: "Lightweight, ultra-fast, and focused on conversions.",
      },
      {
        name: "Generic WordPress / Elementor Landing",
        priceRange: "€600 - €1,500",
        speedLighthouse: "30 - 60 (heavy plugins and slow database queries)",
        maintenanceCost: "€80 - €150/month for plugin security patches",
        hiddenCosts: "Hosting, premium theme licenses, security add-ons",
        codeOwnership: "Tied to proprietary plugins",
        summary: "Slow, vulnerable to attacks, and frequently breaks after updates.",
      },
    ],
    whyThisPrice: {
      creationBreakdown,
      monthlyBreakdown,
      whyCommitmentOneYear: commitmentExplanation,
    },
  },

  "angular-webapp": {
    name: "Custom Web Application & Interactive Dashboard",
    badge: "Scalable Architecture · Enterprise Quality",
    tagline:
      "Modular single-page applications and internal management tools with robust state management, REST APIs, and strict TypeScript.",
    description:
      "Engineered for businesses that need more than a content website: internal operations dashboards, inventory systems, client portals, and real-time operational tools built with clean architecture and type safety.",
    targetAudience:
      "Mid-sized businesses, engineering teams, logistics operations, and startups that require reliable custom software.",
    timeline: "3 to 6 weeks",
    creationPrice: "From €1,950",
    annualTotal: "€3,090 1st year (architecture, development + 12 months maintenance)",
    dailyCostEquivalent: "~€8.47/day during the first year",
    amortizationSummary: "Eliminates hundreds of manual operational hours each month.",
    ctaText: "Discuss Web Application",
    features: [
      "Modular frontend architecture built with Angular (Standalone Components & Signals)",
      "Strict TypeScript end to end, without any",
      "Scalable REST API integration with robust authentication and state management",
      "Reactive state management with RxJS and Signals",
      "Full WCAG 2.2 AA accessibility and cross-device responsive ergonomics",
      "Proactive code maintenance, dependency updates, and feature iteration support",
    ],
    amortizationPoints: [
      { title: "Task automation", metric: "Savings depend on use", description: "An interface built around the team's processes can reduce manual tasks and switching between tools." },
      { title: "Modular architecture", metric: "Ready to evolve", description: "TypeScript and standalone components help keep the code organised as the application grows." },
      { title: "Smooth interaction", metric: "Performance checked within scope", description: "Reactive state management allows interfaces that respond to what the user does." },
      { title: "An alternative to hiring in-house", metric: "Quoted per project", description: "Custom development has an agreed scope and cost; it does not automatically replace an in-house team." },
    ],
    marketComparison: [
      {
        name: "Custom Angular / TypeScript Web App",
        priceRange: "€1,950 upfront + €95/month",
        speedLighthouse: "95+ on web metrics, 60 FPS smooth interactions",
        maintenanceCost: "€95/month (ongoing updates, bug fixes, performance monitoring)",
        hiddenCosts: "€0",
        codeOwnership: "Full repository ownership and intellectual property",
        summary: "Clean, robust, and scalable software built specifically for your exact workflow.",
      },
      {
        name: "Off-the-shelf SaaS Subscription",
        priceRange: "€50 - €150 / user / month",
        speedLighthouse: "Varies; non-customizable",
        maintenanceCost: "Costs compound rapidly as your team grows",
        hiddenCosts: "Tier upgrades, export fees, per-seat licensing",
        codeOwnership: "Zero data or software ownership",
        summary: "Forces your business into rigid generic workflows and recurring per-seat costs.",
      },
    ],
    whyThisPrice: {
      creationBreakdown,
      monthlyBreakdown,
      whyCommitmentOneYear: commitmentExplanation,
    },
  },

  "performance-audit": {
    name: "Performance Audit & Core Web Vitals Optimization",
    badge: "Diagnostic & Remediation",
    tagline:
      "In-depth diagnostic and hands-on optimization to boost Core Web Vitals, eliminate render-blocking resources, and achieve sub-second load times.",
    description:
      "Designed for businesses whose existing websites suffer from slow load times, high bounce rates, or poor Google rankings due to failed Core Web Vitals (LCP, CLS, INP). We pinpoint performance bottlenecks and rewrite critical assets for maximum speed.",
    targetAudience:
      "E-commerce stores, high-traffic portals, marketing agencies, and corporate websites needing speed optimization.",
    timeline: "3 to 5 business days",
    creationPrice: "From €450",
    annualTotal: "€918 1st year (audit, remediation + 12 months monitoring)",
    dailyCostEquivalent: "~€2.52/day during the first year",
    amortizationSummary: "Recovers cost immediately via improved organic search rankings and lower bounce rates.",
    ctaText: "Request Performance Audit",
    features: [
      "Deep analysis using Chrome DevTools, WebPageTest, and Google Lighthouse v13",
      "Hands-on optimization of critical render path, removing render-blocking CSS and JS",
      "Image optimization pipeline: modern WebP/AVIF compression, responsive sizing, and preload tags",
      "Core Web Vitals remediation targeting green thresholds for LCP (<2.5s), CLS (<0.1), and INP (<200ms)",
      "Comprehensive before-and-after audit report with actionable metrics and guidelines",
      "Continuous monthly performance monitoring to prevent regression after updates",
    ],
    amortizationPoints: [
      { title: "Search visibility", metric: "Depends on the site and its competitors", description: "Improving Core Web Vitals can help the user experience, but does not guarantee changes in ranking." },
      { title: "Accessibility", metric: "WCAG review within scope", description: "The audit identifies barriers and lets you prioritise fixes; compliance depends on the implementation and the final content." },
      { title: "Campaign efficiency", metric: "Measured against your goals", description: "Page speed is one of several factors that affect how campaigns perform." },
      { title: "Mobile experience", metric: "Less friction", description: "Cutting load times and fixing interaction problems can improve the experience, without guaranteeing a particular conversion rate." },
    ],
    marketComparison: [
      {
        name: "Hands-on Technical Performance Remediation",
        priceRange: "€450 upfront + €39/month",
        speedLighthouse: "Target: Green Core Web Vitals",
        maintenanceCost: "€39/month for continuous monitoring",
        hiddenCosts: "€0",
        codeOwnership: "Code changes implemented directly in your repository",
        summary: "Tangible, verifiable speed gains applied by an experienced web engineer.",
      },
      {
        name: "Automated 'Optimization' Plugins",
        priceRange: "€100 - €300 / year",
        speedLighthouse: "Often causes visual layout bugs and false metrics",
        maintenanceCost: "Frequent breaks when updates collide",
        hiddenCosts: "Complex cache clearing issues and layout shifts",
        codeOwnership: "Proprietary plugin dependency",
        summary: "Superficial patch that often worsens JavaScript blocking and cumulative layout shift.",
      },
    ],
    whyThisPrice: {
      creationBreakdown,
      monthlyBreakdown,
      whyCommitmentOneYear: commitmentExplanation,
    },
  },

  "cicd-devops": {
    name: "CI/CD Pipeline Automation & DevOps Workflow",
    badge: "Zero Downtime · Total Automation",
    tagline:
      "Automated testing, linting, continuous integration, and atomic zero-downtime deployment workflows using GitHub Actions.",
    description:
      "Stop manual FTP uploads and stressful releases. I set up an automated DevOps pipeline that runs tests, compiles assets, and deploys your application safely every time you push code to GitHub.",
    targetAudience:
      "Development agencies, software teams, and growing projects seeking reliable, hands-off release processes.",
    timeline: "2 to 4 business days",
    creationPrice: "From €350",
    annualTotal: "€770 1st year (setup + 12 months pipeline maintenance)",
    dailyCostEquivalent: "~€2.11/day during the first year",
    amortizationSummary: "Eliminates deployment errors and saves dozens of developer hours every month.",
    ctaText: "Automate My Deployments",
    features: [
      "Custom GitHub Actions YAML workflows tailored to your frontend/backend stack",
      "Automated unit testing, linting (ESLint), and strict TypeScript build validation",
      "Continuous deployment with preview builds on each pull request",
      "Lighthouse CI audit that stops the build if metrics get worse",
      "Automated dependency management with Dependabot",
      "Monthly pipeline maintenance, runner dependency upgrades, and security advisory alerts",
    ],
    amortizationPoints: [
      { title: "Less manual publishing work", metric: "Savings depend on release frequency", description: "Automation removes manual steps; the time saved depends on the process and how often you publish." },
      { title: "Service continuity", metric: "Deploys gated by checks", description: "A pipeline can keep the live version in place if a check fails, depending on the provider and configuration." },
      { title: "Early error detection", metric: "Automated checks", description: "Tests and checks run before publishing to catch certain problems in advance." },
      { title: "Previewing changes", metric: "Review before publishing", description: "Preview builds let you review changes before merging them, where the platform offers it." },
    ],
    marketComparison: [
      {
        name: "Tailored GitHub Actions CI/CD Pipeline",
        priceRange: "€350 upfront + €35/month",
        speedLighthouse: "Automated audit built into the pipeline",
        maintenanceCost: "€35/month (runner health, dependency updates, workflow fixes)",
        hiddenCosts: "€0",
        codeOwnership: "Workflows live directly in your .github/workflows directory",
        summary: "Professional DevOps automation built on industry best practices.",
      },
      {
        name: "Manual File Uploads via FTP / SSH",
        priceRange: "€0 upfront",
        speedLighthouse: "Manual, slow, and error-prone",
        maintenanceCost: "Hours of expensive developer time wasted on every release",
        hiddenCosts: "High risk of overwriting production files or deploying broken code",
        codeOwnership: "None",
        summary: "Fragile and dangerous practice that leads to service outages and lost revenue.",
      },
    ],
    whyThisPrice: {
      creationBreakdown,
      monthlyBreakdown,
      whyCommitmentOneYear: commitmentExplanation,
    },
  },
};

