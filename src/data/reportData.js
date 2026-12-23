export const JUMP_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "forecast", label: "Market Forecast" },
  { id: "state-demand", label: "US State Demand" },
  { id: "segments", label: "Service Segments" },
  { id: "habits", label: "Consumer Habits" },
  { id: "proprietary", label: "Panda Hub Index" },
  { id: "methodology", label: "Methodology" },
  { id: "faqs", label: "FAQs" },
];

export const NAV_LINKS = [
  { label: "Services", href: "https://www.pandahub.com/services", hasChevron: true },
  { label: "Locations", href: "https://www.pandahub.com/locations", hasChevron: false },
  { label: "Pricing", href: "https://www.pandahub.com/pricing", hasChevron: true },
  { label: "Gifts", href: "https://www.pandahub.com/gift-cards", hasChevron: false },
  { label: "About", href: "https://www.pandahub.com/about", hasChevron: true },
];

export const FOOTER_COLUMNS = [
  {
    title: "Panda Hub",
    links: [
      { label: "About", href: "https://www.pandahub.com/about" },
      { label: "Press", href: "https://www.pandahub.com/press" },
      { label: "Promos", href: "https://www.pandahub.com/promos" },
      { label: "Reviews", href: "https://www.pandahub.com/reviews" },
      { label: "Referral Program", href: "https://www.pandahub.com/referral" },
      { label: "Careers", href: "https://www.pandahub.com/careers" },
      { label: "Studies", href: "https://www.pandahub.com/studies" },
      { label: "Locations", href: "https://www.pandahub.com/locations" },
      { label: "Car Talk Blog", href: "https://cartalk.pandahub.com/" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Mobile Car Detailing", href: "https://www.pandahub.com/services/mobile-car-detailing" },
      { label: "Interior Car Detailing", href: "https://www.pandahub.com/services/interior-car-detailing" },
      { label: "Exterior Car Detailing", href: "https://www.pandahub.com/services/exterior-car-detailing" },
      { label: "Fleet & Dealerships", href: "https://www.pandahub.com/fleet" },
    ],
  },
  {
    title: "Partner",
    links: [
      { label: "Become a Detailer", href: "https://www.pandahub.com/become-a-detailer" },
      { label: "Pro App Portal", href: "https://www.pandahub.com/pro" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "Help Center", href: "https://www.pandahub.com/help" },
      { label: "Contact Us", href: "https://www.pandahub.com/contact" },
      { label: "Gift Cards", href: "https://www.pandahub.com/gift-cards" },
      { label: "FAQs", href: "https://www.pandahub.com/faq" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Pricing Guide", href: "https://www.pandahub.com/pricing" },
      { label: "Detailing Checklist", href: "https://www.pandahub.com/studies" },
      { label: "Industry Report (2026)", href: "#overview" },
      { label: "Car Maintenance Guides", href: "https://cartalk.pandahub.com/" },
      { label: "Detailing Glossary", href: "https://www.pandahub.com/studies" },
      { label: "Service Coverage Map", href: "https://www.pandahub.com/locations" },
    ],
  },
];

export const SOCIAL_LINKS = [
  { name: "TikTok", icon: "/assets/social-tiktok.svg", href: "https://www.tiktok.com/@pandahubinc?lang=en" },
  { name: "Facebook", icon: "/assets/social-facebook.svg", href: "https://www.facebook.com/Pandahubinc/" },
  { name: "X", icon: "/assets/social-x.svg", href: "https://x.com/pandahubinc" },
  { name: "Instagram", icon: "/assets/social-instagram.svg", href: "https://www.instagram.com/pandahubinc/" },
  { name: "LinkedIn", icon: "/assets/social-linkedin.svg", href: "https://www.linkedin.com/company/pandahub/" },
  { name: "YouTube", icon: "/assets/social-youtube.svg", href: "https://www.youtube.com/@pandahubinc" },
];

export const FORECAST_MODELS = {
  grandView: {
    id: "grandView",
    label: "Grand View (2026-2033)",
    title: "Global Car Detailing Services Market (2025-2033)",
    growthBadge: "+62.8% GROWTH (2025-2033)",
    kpis: [
      {
        tag: "2025 BASELINE",
        value: "$43.5B",
        sub: "Mordor Intel baseline: $42.75B",
        progressLabel: "61% OF 2033 TARGET",
        progressPct: 61,
        type: "slider",
        tooltipTitle: "2025 Global Market Baseline",
        tooltipBody: "Grand View Research places the 2025 global car detailing services market at $43.5B, closely aligned with Mordor Intelligence's $42.75B estimate.",
      },
      {
        tag: "2026 ESTIMATE",
        value: "$45.9B",
        pill: "+5.5% YOY",
        pillColor: "blue",
        sub: "Mordor Intel 2026: $45.21B",
        type: "arrow-blue",
        tooltipTitle: "2026 Projected Market Revenue",
        tooltipBody: "Represents active annual global spending across exterior, interior, mobile driveway detailing, paint correction, and ceramic coatings.",
      },
      {
        tag: "2033 FORECAST",
        value: "$70.8B",
        pill: "+$24.9B",
        pillColor: "green",
        sub: "Mordor Intel 2031: $59.63B",
        type: "arrow-green",
        tooltipTitle: "2033 Long-Term Forecast",
        tooltipBody: "Driven by rising average vehicle age (12.6 years in the US), recurring wash memberships, and 12.39% CAGR ceramic protection adoption.",
      },
      {
        tag: "ANNUAL GROWTH",
        value: "6.4% CAGR",
        sub: "2026-2033 (Mordor: 5.69% CAGR)",
        velocityLabel: "HIGH SUSTAINED VELOCITY",
        filledSegments: 5,
        type: "velocity",
        tooltipTitle: "Compound Annual Growth Rate",
        tooltipBody: "Grand View projects 6.4% CAGR through 2033 while Mordor Intelligence models a conservative 5.69% CAGR through 2031.",
      },
    ],
    bars: [
      { year: "2025", role: "Baseline", value: "$43.5B", heightPct: 58, tone: "slate" },
      { year: "2026", role: "Current", value: "$45.9B", heightPct: 65, tone: "sky" },
      { year: "2028", role: "Mid-term", value: "$52.0B", heightPct: 75, tone: "blue" },
      { year: "2030", role: "Forecast", value: "$59.6B", heightPct: 86, tone: "deepBlue" },
      { year: "2033", role: "Target", value: "$70.8B", heightPct: 100, tone: "ink" },
    ],
  },
  mordor: {
    id: "mordor",
    label: "Mordor Intel (2026-2031)",
    title: "Global Car Detailing Services Market (2025-2031)",
    growthBadge: "+39.5% GROWTH (2025-2031)",
    kpis: [
      {
        tag: "2025 BASELINE",
        value: "$42.75B",
        sub: "Grand View baseline: $43.5B",
        progressLabel: "72% OF 2031 TARGET",
        progressPct: 72,
        type: "slider",
        tooltipTitle: "2025 Mordor Baseline",
        tooltipBody: "Mordor Intelligence sizes the 2025 global detailing and car care services market at $42.75B with medium industry concentration.",
      },
      {
        tag: "2026 ESTIMATE",
        value: "$45.21B",
        pill: "+5.8% YOY",
        pillColor: "blue",
        sub: "Grand View 2026: $45.9B",
        type: "arrow-blue",
        tooltipTitle: "2026 Mordor Estimate",
        tooltipBody: "Tracks commercial and consumer spending across North America, Europe, Asia Pacific, Latin America, and MEA.",
      },
      {
        tag: "2031 FORECAST",
        value: "$59.63B",
        pill: "+$14.4B",
        pillColor: "green",
        sub: "Grand View 2033 target: $70.8B",
        type: "arrow-green",
        tooltipTitle: "2031 Mordor Horizon",
        tooltipBody: "Models +$14.42B in incremental 5-year revenue led by subscription wash clubs and mobile detailing expansion.",
      },
      {
        tag: "ANNUAL GROWTH",
        value: "5.69% CAGR",
        sub: "2026-2031 (Grand View: 6.4% CAGR)",
        velocityLabel: "HIGH SUSTAINED VELOCITY",
        filledSegments: 4,
        type: "velocity",
        tooltipTitle: "5-Year Compound Annual Growth",
        tooltipBody: "Mordor Intelligence projects 5.69% annualized growth globally through 2031, with Ceramic Coatings outpacing at 12.39% CAGR.",
      },
    ],
    bars: [
      { year: "2025", role: "Baseline", value: "$42.75B", heightPct: 62, tone: "slate" },
      { year: "2026", role: "Current", value: "$45.21B", heightPct: 69, tone: "sky" },
      { year: "2027", role: "Near-term", value: "$47.78B", heightPct: 76, tone: "blue" },
      { year: "2029", role: "Mid-term", value: "$53.37B", heightPct: 88, tone: "deepBlue" },
      { year: "2031", role: "Target", value: "$59.63B", heightPct: 100, tone: "ink" },
    ],
  },
};

export const REGIONAL_MOMENTUM = [
  { region: "North America", badge: "HIGH", sub: "34.4% share · Largest market", filled: 7, color: "bg-panda-blueInk" },
  { region: "Asia Pacific", badge: "HIGH", sub: "Fastest growing CAGR", filled: 8, color: "bg-panda-green" },
  { region: "Europe", badge: "MED", sub: "74% pro car-wash preference", filled: 5, color: "bg-panda-blue" },
  { region: "Latin America", badge: "MED", sub: "Rising urban fleet care", filled: 5, color: "bg-panda-blue" },
  { region: "Middle East & Africa", badge: "MED", sub: "Waterless adoption wave", filled: 4, color: "bg-panda-amber" },
];

export const INDUSTRY_TRENDS = [
  {
    eyebrow: "REVENUE SHIFT",
    title: "Subscription Memberships Lead",
    body: "Recurring wash and maintenance plans insulate detailing operators from seasonal weather dips and drive predictable cash flow across urban commuter markets.",
  },
  {
    eyebrow: "HIGHEST CAGR",
    title: "Ceramic Coating +12.39% CAGR",
    body: "Paint correction and ceramic protection represent the fastest-expanding revenue tier through 2031 as average vehicle lifespans stretch beyond 12.6 years.",
  },
  {
    eyebrow: "AUTOMATION & ECO",
    title: "AI Inspection, Robotics & Waterless",
    body: "Labor shortages and strict California water and PFAS rules are driving AI inspection cameras, robotic applicators, and waterless mobile detailing across 16,166 US sites.",
  },
];

export const CPC_PRICING_INDEX = [
  { query: "car detailing near me", volume: "450K / mo", cpc: "$4.85", ticket: "$185 Avg", intent: "Peak" },
  { query: "mobile car detailing", volume: "165K / mo", cpc: "$5.40", ticket: "$210 Avg", intent: "Peak" },
  { query: "ceramic coating cost", volume: "90.5K / mo", cpc: "$6.90", ticket: "$950 Avg", intent: "High" },
  { query: "interior car detailing", volume: "135K / mo", cpc: "$4.20", ticket: "$165 Avg", intent: "High" },
  { query: "paint correction near me", volume: "49.5K / mo", cpc: "$5.85", ticket: "$640 Avg", intent: "High" },
];

export const US_STATES_DATA = [
  { rank: 1, code: "TX", state: "Texas", listings: 5635, share: 7.7, demand: "Peak", status: "Active", region: "South" },
  { rank: 2, code: "CA", state: "California", listings: 3556, share: 4.9, demand: "Peak", status: "Active", region: "West" },
  { rank: 3, code: "FL", state: "Florida", listings: 2733, share: 3.7, demand: "Peak", status: "Active", region: "South" },
  { rank: 4, code: "PA", state: "Pennsylvania", listings: 2600, share: 3.6, demand: "High", status: "Active", region: "Northeast" },
  { rank: 5, code: "WA", state: "Washington", listings: 2179, share: 3.0, demand: "High", status: "Active", region: "West" },
  { rank: 6, code: "NJ", state: "New Jersey", listings: 2086, share: 2.9, demand: "High", status: "Active", region: "Northeast" },
  { rank: 7, code: "VA", state: "Virginia", listings: 2068, share: 2.8, demand: "High", status: "Active", region: "South" },
  { rank: 8, code: "TN", state: "Tennessee", listings: 1750, share: 2.4, demand: "High", status: "Active", region: "South" },
  { rank: 9, code: "WI", state: "Wisconsin", listings: 1653, share: 2.3, demand: "High", status: "Active", region: "Midwest" },
  { rank: 10, code: "GA", state: "Georgia", listings: 1559, share: 2.1, demand: "High", status: "Active", region: "South" },
  { rank: 11, code: "OH", state: "Ohio", listings: 1512, share: 2.1, demand: "High", status: "Active", region: "Midwest" },
  { rank: 12, code: "NC", state: "North Carolina", listings: 1498, share: 2.0, demand: "High", status: "Active", region: "South" },
  { rank: 13, code: "IL", state: "Illinois", listings: 1465, share: 2.0, demand: "High", status: "Active", region: "Midwest" },
  { rank: 14, code: "MI", state: "Michigan", listings: 1410, share: 1.9, demand: "High", status: "Active", region: "Midwest" },
  { rank: 15, code: "NY", state: "New York", listings: 1384, share: 1.9, demand: "Peak", status: "Expansion", region: "Northeast" },
  { rank: 16, code: "AZ", state: "Arizona", listings: 1342, share: 1.8, demand: "High", status: "Active", region: "West" },
  { rank: 17, code: "CO", state: "Colorado", listings: 1288, share: 1.8, demand: "Medium", status: "Active", region: "West" },
  { rank: 18, code: "MD", state: "Maryland", listings: 1195, share: 1.6, demand: "Medium", status: "Active", region: "South" },
  { rank: 19, code: "IN", state: "Indiana", listings: 1148, share: 1.6, demand: "Medium", status: "Active", region: "Midwest" },
  { rank: 20, code: "MO", state: "Missouri", listings: 1092, share: 1.5, demand: "Medium", status: "Active", region: "Midwest" },
  { rank: 21, code: "MA", state: "Massachusetts", listings: 1064, share: 1.5, demand: "High", status: "Active", region: "Northeast" },
  { rank: 22, code: "MN", state: "Minnesota", listings: 1038, share: 1.4, demand: "Medium", status: "Active", region: "Midwest" },
  { rank: 23, code: "SC", state: "South Carolina", listings: 1012, share: 1.4, demand: "Medium", status: "Active", region: "South" },
  { rank: 24, code: "AL", state: "Alabama", listings: 988, share: 1.4, demand: "Medium", status: "Active", region: "South" },
  { rank: 25, code: "LA", state: "Louisiana", listings: 954, share: 1.3, demand: "Medium", status: "Active", region: "South" },
  { rank: 26, code: "OR", state: "Oregon", listings: 926, share: 1.3, demand: "Medium", status: "Active", region: "West" },
  { rank: 27, code: "KY", state: "Kentucky", listings: 894, share: 1.2, demand: "Medium", status: "Active", region: "South" },
  { rank: 28, code: "OK", state: "Oklahoma", listings: 872, share: 1.2, demand: "Medium", status: "Active", region: "South" },
  { rank: 29, code: "CT", state: "Connecticut", listings: 846, share: 1.2, demand: "Medium", status: "Active", region: "Northeast" },
  { rank: 30, code: "UT", state: "Utah", listings: 818, share: 1.1, demand: "High", status: "Expansion", region: "West" },
  { rank: 31, code: "NV", state: "Nevada", listings: 794, share: 1.1, demand: "Medium", status: "Active", region: "West" },
  { rank: 32, code: "IA", state: "Iowa", listings: 762, share: 1.0, demand: "Medium", status: "Active", region: "Midwest" },
  { rank: 33, code: "AR", state: "Arkansas", listings: 738, share: 1.0, demand: "Medium", status: "Active", region: "South" },
  { rank: 34, code: "KS", state: "Kansas", listings: 710, share: 1.0, demand: "Medium", status: "Active", region: "Midwest" },
  { rank: 35, code: "MS", state: "Mississippi", listings: 686, share: 0.9, demand: "Medium", status: "Active", region: "South" },
  { rank: 36, code: "NM", state: "New Mexico", listings: 642, share: 0.9, demand: "Medium", status: "Active", region: "West" },
  { rank: 37, code: "NE", state: "Nebraska", listings: 618, share: 0.8, demand: "Medium", status: "Active", region: "Midwest" },
  { rank: 38, code: "ID", state: "Idaho", listings: 594, share: 0.8, demand: "Medium", status: "Active", region: "West" },
  { rank: 39, code: "WV", state: "West Virginia", listings: 548, share: 0.7, demand: "Emerging", status: "Active", region: "South" },
  { rank: 40, code: "NH", state: "New Hampshire", listings: 522, share: 0.7, demand: "Emerging", status: "Active", region: "Northeast" },
  { rank: 41, code: "ME", state: "Maine", listings: 496, share: 0.7, demand: "Emerging", status: "Active", region: "Northeast" },
  { rank: 42, code: "HI", state: "Hawaii", listings: 468, share: 0.6, demand: "Medium", status: "Active", region: "West" },
  { rank: 43, code: "RI", state: "Rhode Island", listings: 442, share: 0.6, demand: "Emerging", status: "Active", region: "Northeast" },
  { rank: 44, code: "MT", state: "Montana", listings: 418, share: 0.6, demand: "Emerging", status: "Active", region: "West" },
  { rank: 45, code: "DE", state: "Delaware", listings: 392, share: 0.5, demand: "Emerging", status: "Active", region: "South" },
  { rank: 46, code: "SD", state: "South Dakota", listings: 354, share: 0.5, demand: "Emerging", status: "Active", region: "Midwest" },
  { rank: 47, code: "ND", state: "North Dakota", listings: 326, share: 0.4, demand: "Emerging", status: "Active", region: "Midwest" },
  { rank: 48, code: "AK", state: "Alaska", listings: 298, share: 0.4, demand: "Emerging", status: "Active", region: "West" },
  { rank: 49, code: "VT", state: "Vermont", listings: 274, share: 0.4, demand: "Emerging", status: "Active", region: "Northeast" },
  { rank: 50, code: "DC", state: "District of Columbia", listings: 248, share: 0.3, demand: "High", status: "Active", region: "South" },
  { rank: 51, code: "WY", state: "Wyoming", listings: 214, share: 0.3, demand: "Emerging", status: "Active", region: "West" },
];

export const SERVICE_SEGMENTS_TABS = {
  service: {
    id: "service",
    label: "By Service Type",
    title: "Revenue Share & Growth Velocity by Detailing Service",
    rows: [
      { name: "Exterior Wash & Detailing", share: "36.15% share", pct: 86, desc: "Largest baseline volume · Driven by automated & mobile wash subscriptions", bar: "bg-panda-blue" },
      { name: "Interior Deep Cleaning", share: "28.4% share", pct: 68, desc: "High repeat demand · Pet hair, stain extraction & odor neutralization", bar: "bg-panda-blueInk" },
      { name: "Ceramic Coating & PPF", share: "19.2% share", pct: 50, desc: "Fastest-growing tier at +12.39% CAGR through 2031", bar: "bg-panda-green" },
      { name: "Paint Correction & Polish", share: "16.25% share", pct: 42, desc: "High-ticket luxury & pre-sale reconditioning packages", bar: "bg-panda-ink" },
    ],
  },
  provider: {
    id: "provider",
    label: "By Provider Model",
    title: "Market Distribution by Detailing Business Model",
    rows: [
      { name: "Independent Local Shops", share: "52.0% share", pct: 90, desc: "Fragmented single-location operators across 73,083 US GBP profiles", bar: "bg-panda-ink" },
      { name: "Mobile Driveway Detailers", share: "26.4% share", pct: 62, desc: "Fastest-growing delivery model · Panda Hub 100+ city footprint", bar: "bg-panda-blue" },
      { name: "Express Tunnel Chains", share: "13.8% share", pct: 40, desc: "Mister Car Wash, Splash, Autobell subscription wash chains", bar: "bg-panda-blueInk" },
      { name: "Dealership Recon Bays", share: "7.8% share", pct: 25, desc: "OEM and pre-owned dealership internal detailing bays", bar: "bg-panda-green" },
    ],
  },
  channel: {
    id: "channel",
    label: "By Booking Channel",
    title: "How North American Drivers Book Car Detailing",
    rows: [
      { name: "Online & Mobile App", share: "58.2% share", pct: 92, desc: "Instant transparent pricing (Panda X, Revive & Black packages)", bar: "bg-panda-blue" },
      { name: "Direct Phone Inquiry", share: "24.1% share", pct: 52, desc: "Legacy local shops without online scheduling widgets", bar: "bg-panda-ink" },
      { name: "Walk-In / Drive-Up", share: "12.4% share", pct: 34, desc: "Express tunnels & retail hand-wash lots", bar: "bg-panda-blueInk" },
      { name: "Fleet / Corporate Portal", share: "5.3% share", pct: 18, desc: "B2B commercial vehicle & dealership recurring contracts", bar: "bg-panda-green" },
    ],
  },
};

export const CONSUMER_HABITS = [
  {
    tag: "WASH FREQUENCY",
    value: "13.6x / yr",
    title: "Annual US Car Washes",
    sub: "vs 10.5x Europe; 44% US pro wash share",
    tooltipTitle: "Annual Wash Frequency",
    tooltipBody: "US drivers wash or detail their vehicles an average of 13.6 times per year compared to 10.5 times across major European markets.",
  },
  {
    tag: "DIY TIME COST",
    value: "4.3 hrs",
    title: "Avg. DIY Full Detail Time",
    sub: "Primary driver shifting consumers to mobile",
    tooltipTitle: "Time Saved via Mobile Detailing",
    tooltipBody: "A thorough DIY interior and exterior detail averages 4.3 hours of weekend labor plus supplies, accelerating on-demand driveway bookings.",
  },
  {
    tag: "ECO WATER GAP",
    value: "207 L",
    title: "Driveway Hose Water Use",
    sub: "vs <15 L using mobile steam & rinseless",
    tooltipTitle: "Water Conservation Impact",
    tooltipBody: "Home driveway washes average 207 liters (55 gallons) of runoff per wash, whereas pro mobile rinseless and steam kits use under 15 liters.",
  },
  {
    tag: "PRO PREFERENCE",
    value: "74%",
    title: "Prefer Pro Over DIY",
    sub: "Up from 48% in 1996 (ICA benchmark)",
    tooltipTitle: "Long-Term Shift to Professional Care",
    tooltipBody: "Nearly three in four vehicle owners now rely on professional car washes or mobile detailers rather than washing exclusively at home.",
  },
];

export const PROPRIETARY_METRICS = [
  {
    tag: "ACTIVE NETWORK",
    value: "100+ Cities",
    title: "Vetted Detailers & Badge Tiers",
    body: "Active detailers across 100+ North American cities segmented by Gold, Silver, and Pro verified quality tiers and live customer rating scores.",
  },
  {
    tag: "BOOKING TELEMETRY",
    value: "120K+ Jobs",
    title: "Completed Driveway Bookings",
    body: "Aggregated mobile interior, exterior, and ceramic protection jobs completed on-demand across urban residential driveways and office lots.",
  },
  {
    tag: "PRICING BENCHMARK",
    value: "$195 Avg",
    title: "Regional Pricing & CPC Index",
    body: "Panda X, Revive & Black centralized package benchmarks paired with regional Google Ads CPC values and seasonal metro demand velocity.",
  },
];

export const METHODOLOGY_CARDS = [
  {
    tag: "GBP DIRECTORY AUDIT",
    title: "51-Jurisdiction Crawl",
    body: "73,083 active US auto detailing and car wash Google Business Profiles audited across all 50 states plus DC via Detailer Marketing HQ and Apify.",
  },
  {
    tag: "FORECAST MODEL",
    title: "Forecast Triangulation",
    body: "Cross-referenced Grand View Research (2026-2033) and Mordor Intelligence (2026-2031) market models alongside Consensus.app peer-reviewed industry studies.",
  },
  {
    tag: "LABOR & ESTABLISHMENTS",
    title: "US Census NAICS 811192",
    body: "Verified US Census NAICS 811192 totals (16,166 employer establishments, 163,178 paid workers) plus ~28,000 California and Texas independent operators.",
  },
  {
    tag: "SEARCH & CPC INDEX",
    title: "Demand & Pricing Synthesis",
    body: "Combined Google Trends state demand scores, Google Ads Keyword Planner CPC benchmarks, and SEMrush geo-modified search query volumes.",
  },
];

export const FAQ_ITEMS = [
  {
    num: "01",
    q: "How large is the car detailing industry in 2026?",
    a: "The global car detailing services market is estimated at $45.9B in 2026 (Grand View Research; $45.21B per Mordor Intelligence) and is projected to reach $59.63B by 2031 and $70.8B by 2033 at a 5.69% to 6.4% CAGR. North America holds the largest global revenue share at 34.4%.",
  },
  {
    num: "02",
    q: "Which US states have the most car detailing businesses?",
    a: "Texas leads the United States with 5,635 active Google Business Profile listings, followed by California (3,556 verified directory listings; 9,000+ broader estimates), Florida (2,733), Pennsylvania (2,600), and Washington (2,179). Together, the top 10 states account for more than one-third of all 73,083 tracked US listings.",
  },
  {
    num: "03",
    q: "How fast are mobile detailing and ceramic coatings growing?",
    a: "Ceramic coating and paint protection is the fastest-growing detailing segment at a 12.39% CAGR through 2031, while mobile driveway detailing continues expanding rapidly as consumers prefer on-demand convenience over traditional 4.3-hour DIY washes.",
  },
  {
    num: "04",
    q: "How do websites and Google reviews affect detailing businesses?",
    a: "Listings with a linked website hold a median of 51 Google reviews compared to just 5 reviews for listings without a website (a 10.2x trust advantage). While 72.1% of rated detailers maintain 4.5 stars or higher, 34.3% still lack a website and 37.2% have fewer than 10 reviews.",
  },
  {
    num: "05",
    q: "Can journalists or researchers cite and download this dataset?",
    a: "Yes. All summary tables, state benchmarks, and charts are published under a Creative Commons CC BY 4.0 license for open citation with attribution to Panda Hub Research Desk. Academic and enterprise teams can also license the complete 51-state raw CSV/JSON dataset and regional CPC index.",
  },
];

export const CITATIONS = {
  APA: "Panda Hub Research Desk. (2026). US & Global Car Detailing Industry Report (v2026.12). https://www.pandahub.com/studies/car-detailing-industry-report/",
  MLA: 'Panda Hub Research Desk. "US & Global Car Detailing Industry Report (2026)." Panda Hub Studies, Dec. 2026, www.pandahub.com/studies/car-detailing-industry-report/.',
  BibTeX: `@techreport{pandahub2026detailing,\n  author = {{Panda Hub Research Desk}},\n  title = {US \\& Global Car Detailing Industry Report (2026)},\n  institution = {Panda Hub},\n  year = {2026},\n  url = {https://www.pandahub.com/studies/car-detailing-industry-report/}\n}`,
};

export function generateStatesCSV() {
  const header = "Rank,State,Code,Active_GBP_Listings,US_Share_Pct,Demand_Tier,PandaHub_Status,Region";
  const rows = US_STATES_DATA.map(
    (s) => `${s.rank},"${s.state}",${s.code},${s.listings},${s.share}%,${s.demand},${s.status},${s.region}`
  );
  return [header, ...rows].join("\n");
}
