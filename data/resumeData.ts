export type CaseStudyCategory = "all" | "technical" | "programmatic" | "automation";

export interface CaseStudy {
  id: number;
  category: Exclude<CaseStudyCategory, "all">;
  badge: string;
  company: string;
  title: string;
  metric: string;
  description: string;
  tags: string[];
}

export type ChartMetricKey = "traffic" | "cwv" | "crawl";

export interface ChartBar {
  label: string;
  value: string;
  height: string;
  color: string;
}

export interface ChartMetricSet {
  title: string;
  subtitle: string;
  bars: ChartBar[];
}

export type SkillCategoryKey = "technical" | "content" | "authority" | "analytics";

export interface SkillCategory {
  title: string;
  summary: string;
  items: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    category: "programmatic",
    badge: "Programmatic SEO",
    company: "Veridian Cloud Technologies",
    title: "650+ Software Integration Landing Page Hub",
    metric: "₹11.5 Cr ($1.4M) Pipeline",
    description:
      "Architected a scalable programmatic SEO hub targeting high-intent SaaS integration queries using structured templates, dynamic internal linking, and custom schema.",
    tags: ["Programmatic SEO", "B2B SaaS", "Internal Linking"],
  },
  {
    id: 2,
    category: "technical",
    badge: "Site Migration",
    company: "Veridian Cloud Technologies",
    title: "Zero-Loss Domain & Next.js CMS Migration",
    metric: "99% Ranking Retention",
    description:
      "Directed technical migration across legacy URL structures to Next.js, auditing SSR/ISR rendering parity and eliminating 14,000+ historical redirect chains.",
    tags: ["Next.js", "SSR Rendering", "Redirect Mapping"],
  },
  {
    id: 3,
    category: "technical",
    badge: "E-Commerce Scale",
    company: "Northstar Commerce Group",
    title: "85,000+ SKU Crawl Budget & Content Overhaul",
    metric: "-60% Wasted Crawl Volume",
    description:
      "Resolved faceted navigation crawl traps via robots.txt & canonical rules while refreshing 400+ articles to lift average rankings from position 14.2 to 6.8.",
    tags: ["Log File Analysis", "JSON-LD Schema", "Content Pruning"],
  },
  {
    id: 4,
    category: "automation",
    badge: "Python Automation",
    company: "Open-Source / Internal Tooling",
    title: "Automated GSC Anomaly Detector",
    metric: "Real-Time Slack Alerts",
    description:
      "Built a lightweight Python script querying the Google Search Console API to flag sudden drops in clicks, impressions, or indexing status before traffic losses compounded.",
    tags: ["Python", "GSC API", "Slack Webhooks"],
  },
  {
    id: 5,
    category: "automation",
    badge: "International SEO",
    company: "Global Multi-Region Rollout",
    title: "Multi-Regional Hreflang Architecture (EN-IN / US / GB)",
    metric: "+52% International Sessions",
    description:
      "Architected and validated multi-regional hreflang XML sitemaps across 4,500 localized pages, resolving cross-country canonicalization conflicts.",
    tags: ["Hreflang", "XML Sitemaps", "Global SEO"],
  },
];

export const CHART_DATA: Record<ChartMetricKey, ChartMetricSet> = {
  traffic: {
    title: "Non-Branded Organic Sessions Trajectory (Veridian Cloud)",
    subtitle: "Quarterly scaling from 110,000 to 270,000 monthly organic visits (+145% YoY)",
    bars: [
      { label: "Q1 Baseline", value: "110K", height: "38%", color: "bg-slate-400" },
      { label: "Q2 Tech Fixes", value: "148K", height: "52%", color: "bg-navy-800" },
      { label: "Q3 pSEO Launch", value: "195K", height: "68%", color: "bg-navy-900" },
      { label: "Q4 Scale", value: "238K", height: "84%", color: "bg-emerald-600" },
      { label: "Current Run-Rate", value: "270K", height: "98%", color: "bg-emerald-500" },
    ],
  },
  cwv: {
    title: "Mobile Core Web Vitals Pass Rate (INP & LCP)",
    subtitle: "Engineering collaboration raising commercial template pass rates from 38% to 94%",
    bars: [
      { label: "Pre-Audit", value: "38%", height: "38%", color: "bg-amber-500" },
      { label: "JS Bundle Trim", value: "54%", height: "54%", color: "bg-navy-800" },
      { label: "Next.js SSR", value: "71%", height: "71%", color: "bg-navy-900" },
      { label: "Font & Image Opt", value: "86%", height: "86%", color: "bg-emerald-600" },
      { label: "Post-Rollout", value: "94%", height: "94%", color: "bg-emerald-500" },
    ],
  },
  crawl: {
    title: "E-Commerce Crawl Efficiency & Avg Keyword Position",
    subtitle: "Eliminating 60% wasted Googlebot hits across 85K SKUs & lifting 400+ articles",
    bars: [
      { label: "Wasted Crawl Cut", value: "-60%", height: "60%", color: "bg-emerald-600" },
      { label: "Redirect Chains Cut", value: "14K+", height: "75%", color: "bg-navy-900" },
      { label: "CTR Lift (Schema)", value: "+19%", height: "45%", color: "bg-amber-500" },
      { label: "Demo Requests", value: "+82%", height: "82%", color: "bg-emerald-500" },
      { label: "Intl Sessions", value: "+52%", height: "58%", color: "bg-navy-800" },
    ],
  },
};

export const SKILLS_DATA: Record<SkillCategoryKey, SkillCategory> = {
  technical: {
    title: "Technical SEO & Site Architecture",
    summary:
      "Deep-dive crawl diagnostics, JavaScript rendering parity, and zero-loss platform migrations for complex web applications.",
    items: [
      "Crawl Budget Optimization",
      "Log File Analysis",
      "JavaScript Rendering (Next.js / React)",
      "XML Sitemaps",
      "Robots.txt Architecture",
      "Canonicalization",
      "Multi-Regional Hreflang",
      "Schema Markup (JSON-LD)",
      "Domain & CMS Site Migrations",
      "Core Web Vitals (INP, LCP, CLS)",
    ],
  },
  content: {
    title: "Content Strategy & Programmatic SEO",
    summary:
      "Turning high-intent commercial search demand into scalable landing page hubs and authoritative topic clusters.",
    items: [
      "Programmatic SEO (pSEO)",
      "Topic Clustering",
      "Search Intent Mapping",
      "E-E-A-T Strategy",
      "Internal Linking Architecture",
      "Content Pruning & Refreshing",
      "Keyword Cannibalization Audits",
      "LLM & AI Search Visibility",
    ],
  },
  authority: {
    title: "Off-Page & Digital PR Authority",
    summary:
      "Data-backed digital PR campaigns and competitive link acquisition to strengthen domain trust in competitive verticals.",
    items: [
      "Digital PR Campaigns",
      "Unlinked Brand Mentions",
      "Competitor Backlink Gap Analysis",
      "Linkable Asset Ideation",
      "Editorial Outreach (DR 60+)",
      "Brand Entity Building",
    ],
  },
  analytics: {
    title: "Analytics, Data Engineering & SEO Software",
    summary:
      "Automating reporting and anomaly detection with SQL, Python, and enterprise crawling suites.",
    items: [
      "Google Search Console (GSC)",
      "Google Analytics 4 (GA4)",
      "Looker Studio",
      "Google BigQuery",
      "SQL",
      "Python (Pandas / BeautifulSoup)",
      "Screaming Frog",
      "Ahrefs",
      "Semrush",
      "Sitebulb",
      "Botify",
      "SurferSEO",
      "Clearscope",
    ],
  },
};

export const PLAIN_TEXT_RESUME = `JIMMY COPPER
Senior Technical & Growth SEO Specialist
Mangaluru, Karnataka, India | +91 98450 71294 | jimmy.copper@email.com | linkedin.com/in/jimmycopper | jimmycopperseo.in

PROFESSIONAL SUMMARY
Data-driven SEO Specialist with 6+ years of experience scaling organic search traffic, qualified leads, and domain authority for B2B SaaS and high-volume e-commerce brands across Indian and global markets.

EXPERIENCE
Senior SEO Specialist | Veridian Cloud Technologies (March 2023 - Present)
- Grew non-branded organic traffic by 145% (110K to 270K monthly sessions) and demo requests by 82% YoY.
- Led Next.js domain & CMS migration with 99% ranking retention and 14,000+ redirect chains eliminated.
- Built 650+ programmatic SEO integration pages generating Rs 11.5 Cr ($1.4M) in pipeline in 9 months.
- Raised mobile Core Web Vitals pass rates from 38% to 94%.

SEO Strategist | Northstar Commerce Group (June 2020 - February 2023)
- Managed 85,000+ SKU D2C catalog, cutting wasted Googlebot crawl volume by 60%.
- Refreshed 400+ articles, lifting average keyword positions from 14.2 to 6.8.
- Deployed JSON-LD schema at scale (+19% organic CTR).

Digital Marketing & SEO Executive | Coastal Web & Media Solutions (July 2018 - May 2020)
- Technical crawls for 15+ clients; secured 95+ DR 60+ editorial backlinks.

EDUCATION
B.Com in E-Commerce & Digital Marketing - St Aloysius College (Autonomous), Mangaluru (2015 - 2018)`;

