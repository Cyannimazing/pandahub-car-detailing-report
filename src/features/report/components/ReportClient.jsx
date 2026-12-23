"use client";

import { useState, useMemo, useEffect, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BarChart3,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Database,
  DollarSign,
  Download,
  Droplets,
  Globe,
  Link2,
  MapPin,
  Minus,
  Plus,
  Quote,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Table2,
  TrendingUp,
  X,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoTooltip from "@/components/InfoTooltip";
import USChoroplethMap from "@/components/USChoroplethMap";
import {
  CITATIONS,
  CONSUMER_HABITS,
  CPC_PRICING_INDEX,
  FAQ_ITEMS,
  FORECAST_MODELS,
  INDUSTRY_TRENDS,
  JUMP_SECTIONS,
  METHODOLOGY_CARDS,
  PROPRIETARY_METRICS,
  REGIONAL_MOMENTUM,
  SERVICE_SEGMENTS_TABS,
  US_STATES_DATA,
  generateStatesCSV,
} from "@/content/report.mjs";

function TrendArrowSVG({ color = "#48A3FE", fill = "rgba(72,163,254,0.12)" }) {
  return (
    <svg viewBox="0 0 240 34" className="h-[34px] w-full overflow-visible" fill="none">
      <path d="M2 30 C75 28, 150 20, 232 7 L232 32 L2 32 Z" fill={fill} />
      <path
        data-draw-line
        d="M2 30 C75 28, 150 20, 232 7"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        data-draw-line
        d="M222 3.5 L234 6.5 L226 15.5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ReportClient() {
  // Active Jump Nav state + GSAP sliding pill ref + reading progress bar
  const [activeSection, setActiveSection] = useState("overview");
  const [hoveredJump, setHoveredJump] = useState(null);
  const [readProgress, setReadProgress] = useState(0);
  const jumpRailRef = useRef(null);
  const jumpHighlightRef = useRef(null);

  useEffect(() => {
    function updateProgress() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setReadProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  function moveJumpHighlight(el) {
    if (!el || !jumpRailRef.current || !jumpHighlightRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(jumpHighlightRef.current, {
      x: el.offsetLeft,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1,
      duration: reduced ? 0 : 0.3,
      ease: "power3.out",
      overwrite: true,
    });
  }

  function returnJumpHighlight() {
    setHoveredJump(null);
    const activeEl = jumpRailRef.current?.querySelector(`[data-jump="${activeSection}"]`);
    if (activeEl) moveJumpHighlight(activeEl);
  }

  useLayoutEffect(() => {
    const activeEl = jumpRailRef.current?.querySelector(`[data-jump="${activeSection}"]`);
    if (activeEl) moveJumpHighlight(activeEl);
    const ro = new ResizeObserver(() => {
      const el = jumpRailRef.current?.querySelector(`[data-jump="${activeSection}"]`);
      if (el) moveJumpHighlight(el);
    });
    if (jumpRailRef.current) ro.observe(jumpRailRef.current);
    return () => {
      ro.disconnect();
      if (jumpHighlightRef.current) gsap.killTweensOf(jumpHighlightRef.current);
    };
  }, [activeSection]);

  // Section 1 Read More state (default collapsed to 3 lines with GSAP liquid height tween!)
  const [insightExpanded, setInsightExpanded] = useState(false);
  const insightWrapRef = useRef(null);

  useEffect(() => {
    const el = insightWrapRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetH = insightExpanded ? el.scrollHeight : 68;
    gsap.to(el, {
      height: targetH,
      duration: reduced ? 0 : 0.42,
      ease: "power3.out",
      overwrite: true,
      onComplete: () => {
        if (insightExpanded && el) el.style.height = "auto";
      },
    });
  }, [insightExpanded]);

  // Section 2 Forecast Model Switcher (Grand View vs Mordor Intel)
  const [forecastKey, setForecastKey] = useState("grandView");
  const activeForecast = FORECAST_MODELS[forecastKey];

  // Section 3 US State Table interactive filters, search, view & pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("all");
  const [viewMode, setViewMode] = useState("table");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Section 4 Service Segments 3-tab switcher
  const [serviceTab, setServiceTab] = useState("service");
  const activeServiceTab = SERVICE_SEGMENTS_TABS[serviceTab];

  // Section 6 FAQs (1 open by default: Q01)
  const [openFaq, setOpenFaq] = useState("01");

  // Modals & Toasts
  const [citeModalOpen, setCiteModalOpen] = useState(false);
  const [citeFormat, setCiteFormat] = useState("APA");
  const [licModalOpen, setLicModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setCiteModalOpen(false);
        setLicModalOpen(false);
      }
    }
    if (citeModalOpen || licModalOpen) {
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }
  }, [citeModalOpen, licModalOpen]);

  function showToast(msg) {
    setToastMsg(msg);
  }

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 3600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  // Scroll spy for Jump Nav
  useEffect(() => {
    const ids = JUMP_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Filtered + Paginated States
  const filteredStates = useMemo(() => {
    let list = [...US_STATES_DATA];
    if (stateFilter === "active") {
      list = list.filter((s) => s.status === "Active");
    } else if (stateFilter === "expansion") {
      list = list.filter((s) => s.status === "Expansion");
    } else if (stateFilter === "top10") {
      list = list.slice(0, 10);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (s) =>
          s.state.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.region.toLowerCase().includes(q)
      );
    }
    return list;
  }, [stateFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredStates.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedStates = filteredStates.slice((safePage - 1) * pageSize, safePage * pageSize);

  function handleFilterChange(nextFilter) {
    setStateFilter(nextFilter);
    setCurrentPage(1);
  }

  function handleSearchChange(val) {
    setSearchQuery(val);
    setCurrentPage(1);
  }

  function handleMapSelectState(stateName) {
    setStateFilter("all");
    setSearchQuery(stateName);
    setCurrentPage(1);
    const el = document.getElementById("state-table-anchor");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleCopyCSV() {
    const csv = generateStatesCSV();
    try {
      await navigator.clipboard.writeText(csv);
    } catch {}
    showToast("Copied: 51-state Car Detailing Industry Report dataset (CSV)");
  }

  function handleDownloadCSV() {
    const csv = generateStatesCSV();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pandahub-2026-us-car-detailing-industry-report.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setLicModalOpen(false);
    showToast("Downloaded: pandahub-2026-us-car-detailing-industry-report.csv");
  }

  async function handleCopyCitation() {
    try {
      await navigator.clipboard.writeText(CITATIONS[citeFormat]);
    } catch {}
    setCiteModalOpen(false);
    showToast(`Copied ${citeFormat} citation to clipboard`);
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {}
    showToast("Report URL copied to clipboard");
  }

  return (
    <div className="min-h-screen bg-white text-panda-ink">
      <Header />

      {/* =================================================================== */}
      {/* HERO: OPEN-DATA COMMAND DECK                                        */}
      {/* Responsive: Desktop 2-Col | Tablet 2-Col Dark Bento | Mobile First  */}
      {/* =================================================================== */}
      <section className="border-b border-panda-line bg-white py-6 md:py-8 lg:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[720px_1fr] lg:items-stretch lg:gap-10">
            {/* HERO LEFT (Exact 720px Figma width, aligned bottom-to-bottom with right Dark Pulse Card!) */}
            <div data-hero-copy className="flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-4">
              {/* Breadcrumb + Open Dataset Status Pill */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:justify-start lg:gap-4">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-panda-muted">
                  <a href="https://www.pandahub.com/" target="_blank" rel="noopener noreferrer" className="hover:text-panda-blueInk">
                    Home
                  </a>
                  <span>/</span>
                  <a href="https://www.pandahub.com/studies" target="_blank" rel="noopener noreferrer" className="hover:text-panda-blueInk">
                    Studies
                  </a>
                  <span>/</span>
                  <span className="text-panda-ink2">Car Detailing Industry Report</span>
                </nav>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-panda-greenTint px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-panda-green" />
                  OPEN DATASET · UPDATED DEC 2026 · V2026.12
                </span>
              </div>

              {/* H1 */}
              <h1 className="text-[32px] font-normal leading-[1.14] tracking-[-0.025em] text-panda-ink md:text-[46px] lg:text-[48px]">
                US &amp; Global Car Detailing Industry Report (2026)
              </h1>

              {/* Justified Lead Copy */}
              <p className="text-justify text-[16px] font-light leading-[1.58] text-panda-ink2 md:text-[18px]">
                An open, citation-ready dataset tracking the $45.9B global car detailing market, 73,083 active US Google Business listings across 51 jurisdictions, NAICS labor totals, and Panda Hub mobile detailing benchmarks.
              </p>

              {/* Smart Responsive CTAs: Full-width + 50/50 split on Mobile, inline row on Tablet/Desktop */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href="#overview"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-panda-blue px-5 py-2.5 text-[14px] font-medium text-white shadow-sm transition hover:bg-panda-blueInk sm:w-auto sm:text-[15px]"
                >
                  <span>Explore the data</span>
                  <ArrowDown className="h-4 w-4" />
                </a>
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setCiteModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-panda-line2 bg-white px-4 py-2.5 text-[13.5px] font-medium text-panda-ink transition hover:border-panda-blue hover:bg-panda-blue50 sm:text-[14px]"
                  >
                    <Quote className="h-4 w-4 text-panda-ink2" />
                    <span>Cite this report</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCSV}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-panda-line2 bg-white px-4 py-2.5 text-[13.5px] font-medium text-panda-ink transition hover:border-panda-blue hover:bg-panda-blue50 sm:text-[14px]"
                  >
                    <Table2 className="h-4 w-4 text-panda-ink2" />
                    <span>Copy CSV</span>
                  </button>
                </div>
              </div>

              {/* Open-Data Trust Strip: ALL 4 pills strictly 1 single line on Tablet/Desktop (exact Figma!), sideways scroll + Mirage Fade on Mobile */}
              <div className="relative">
                <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pr-10 md:overflow-visible md:pr-0">
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-panda-line bg-panda-panel px-2.5 py-1.5 text-[11.5px] font-medium text-panda-ink2">
                    <ShieldCheck className="h-3.5 w-3.5 text-panda-ink2" />
                    CC BY 4.0 License
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-panda-line bg-panda-panel px-2.5 py-1.5 text-[11.5px] font-medium text-panda-ink2">
                    <MapPin className="h-3.5 w-3.5 text-panda-ink2" />
                    73,083 GBP Listings
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-panda-line bg-panda-panel px-2.5 py-1.5 text-[11.5px] font-medium text-panda-ink2">
                    <Globe className="h-3.5 w-3.5 text-panda-ink2" />
                    51 US Jurisdictions
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-panda-blue100 bg-panda-blue50 px-2.5 py-1.5 text-[11.5px] font-medium text-panda-blueInk">
                    <Sparkles className="h-3.5 w-3.5 text-panda-blueInk" />
                    Panda Hub Research Desk
                  </span>
                </div>
                <div className="mirage-fade-white pointer-events-none absolute inset-y-0 right-0 w-10 md:hidden" />
              </div>

              {/* Desktop-only 3-Col Executive Highlights with exact 1px Figma divider above */}
              </div>
              <div className="hidden border-t border-panda-line pt-5 lg:block">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                  2026 EXECUTIVE HIGHLIGHTS · CLICK TO JUMP
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-3">
                  <a
                    href="#forecast"
                    className="group flex flex-col justify-between rounded-xl border border-panda-line bg-panda-panel p-3.5 transition hover:border-panda-blue hover:bg-white hover:shadow-sm"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-green">
                        FASTEST SEGMENT
                      </p>
                      <p className="mt-1 text-[21px] font-normal tracking-tight text-panda-ink">+12.39% CAGR</p>
                      <p className="mt-0.5 text-[12px] text-panda-ink2">Ceramic &amp; paint correction</p>
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-panda-blueInk group-hover:translate-x-0.5 transition">
                      Jump to forecast <ArrowRight className="h-3 w-3" />
                    </span>
                  </a>
                  <a
                    href="#state-demand"
                    className="group flex flex-col justify-between rounded-xl border border-panda-line bg-panda-panel p-3.5 transition hover:border-panda-blue hover:bg-white hover:shadow-sm"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                        #1 US MARKET
                      </p>
                      <p className="mt-1 text-[21px] font-normal tracking-tight text-panda-ink">5,635 Listings</p>
                      <p className="mt-0.5 text-[12px] text-panda-ink2">Texas leads 51 US states</p>
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-panda-blueInk group-hover:translate-x-0.5 transition">
                      View state table <ArrowRight className="h-3 w-3" />
                    </span>
                  </a>
                  <a
                    href="#overview"
                    className="group flex flex-col justify-between rounded-xl border border-panda-line bg-panda-panel p-3.5 transition hover:border-panda-blue hover:bg-white hover:shadow-sm"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-amberInk">
                        DIGITAL TRUST LIFT
                      </p>
                      <p className="mt-1 text-[21px] font-normal tracking-tight text-panda-ink">10.2x Reviews</p>
                      <p className="mt-0.5 text-[12px] text-panda-ink2">51 with website vs 5 without</p>
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-panda-blueInk group-hover:translate-x-0.5 transition">
                      Inspect GBP audit <ArrowRight className="h-3 w-3" />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* HERO DARK PULSE CARD (Exact 440px Figma card on Desktop | 2-Col Editorial Bento on Tablet) */}
            <div data-hero-card className="flex">
              <div className="flex w-full flex-col justify-between rounded-2xl bg-panda-ink p-5 text-white shadow-xl sm:p-6">
                <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1">
                  {/* Left half on Tablet / Top half on Desktop & Mobile */}
                  <div className="flex flex-col gap-4">
                    <figure data-hero-image className="relative overflow-hidden rounded-xl">
                      <img
                        src="/images/hero-detailing.jpg"
                        alt="Mobile driveway car detailing across North America"
                        className="aspect-[2.1/1] w-full object-cover object-[center_22%] md:aspect-[1.8/1] lg:aspect-[2.23/1]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <figcaption className="absolute bottom-2.5 left-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-white/90">
                        MOBILE DRIVEWAY DETAILING · NORTH AMERICA
                      </figcaption>
                    </figure>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-white/65">
                        2026 GLOBAL SNAPSHOT
                      </span>
                      <span className="rounded-full border border-panda-green/40 bg-panda-green/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#5CE1A5]">
                        +6.4% CAGR
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        data-count-to="45.9"
                        data-count-prefix="$"
                        data-count-suffix="B"
                        data-count-decimals="1"
                        className="text-[32px] font-light leading-none tracking-[-0.02em] text-white sm:text-[36px]"
                      >
                        $45.9B
                      </span>
                      <span className="text-[12px] leading-[1.35] text-white/70">
                        Est. Global Market (2026)
                        <br />
                        Projected $70.8B by 2033
                      </span>
                    </div>
                  </div>

                  {/* Right half on Tablet (glass inner panel) / Bottom half on Desktop & Mobile */}
                  <div className="flex flex-col justify-between gap-3.5 md:rounded-xl md:border md:border-white/10 md:bg-white/[0.04] md:p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
                    {/* 4-Bar Mini Forecast Chart (exact Figma breathing space all around!) */}
                    <div data-bar-chart className="rounded-xl bg-white/[0.05] px-4 pb-4 pt-5">
                      <div className="grid min-h-[104px] grid-cols-4 items-end gap-3">
                        {[
                          { yr: "2025", val: "$43.5B", h: "h-7", col: "bg-[#656E7E]" },
                          { yr: "2026", val: "$45.9B", h: "h-9", col: "bg-panda-blue" },
                          { yr: "2031", val: "$59.6B", h: "h-12", col: "bg-[#60B0FF]" },
                          { yr: "2033", val: "$70.8B", h: "h-16", col: "bg-panda-green" },
                        ].map((b) => (
                          <div key={b.yr} className="flex flex-col items-center gap-1.5">
                            <span className="font-mono text-[10px] font-medium leading-none text-white/90">
                              {b.val}
                            </span>
                            <div data-bar-col className={`${b.h} w-full rounded-[5px] ${b.col}`} />
                            <span className="pt-0.5 font-mono text-[10px] leading-none text-white/60">
                              {b.yr}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3 Tight Benchmark Rows */}
                    <div className="divide-y divide-white/10 text-[12.5px]">
                      <div className="flex items-center justify-between py-2">
                        <span className="text-white/70">US Active GBP Listings</span>
                        <span className="font-mono font-medium text-white">73,083</span>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <span className="text-white/70">US Car Wash Establishments (NAICS)</span>
                        <span className="font-mono font-medium text-white">16,166</span>
                      </div>
                      <div className="flex items-center justify-between py-2">
                        <span className="text-white/70">US Paid Sector Workforce</span>
                        <span className="font-mono font-medium text-white">163,178</span>
                      </div>
                    </div>

                    {/* Pulse CTA */}
                    <button
                      type="button"
                      onClick={() => setLicModalOpen(true)}
                      className="flex w-full items-center justify-between pt-1 text-left transition hover:opacity-90"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-panda-blue">
                        Download Executive PDF (2026) <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/50">
                        FREE SAMPLE
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Executive Highlights Strip (Sideways Carousel w/ Mirage Fade on Mobile, 3-Col on Tablet) */}
          <div className="mt-6 lg:hidden">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-muted">
              2026 EXECUTIVE HIGHLIGHTS · CLICK TO JUMP
            </p>
            <div className="relative mt-2.5">
              <div className="no-scrollbar flex gap-3 overflow-x-auto pr-10 md:grid md:grid-cols-3 md:overflow-visible md:pr-0">
                <a
                  href="#forecast"
                  className="flex min-w-[220px] shrink-0 flex-col justify-between rounded-xl border border-panda-line bg-panda-panel p-3.5 transition hover:border-panda-blue md:min-w-0"
                >
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-green">
                      FASTEST SEGMENT
                    </p>
                    <p className="mt-1 text-[20px] font-normal text-panda-ink">+12.39% CAGR</p>
                    <p className="mt-0.5 text-[12px] text-panda-ink2">Ceramic &amp; paint correction</p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-panda-blueInk">
                    Jump to forecast <ArrowRight className="h-3 w-3" />
                  </span>
                </a>
                <a
                  href="#state-demand"
                  className="flex min-w-[220px] shrink-0 flex-col justify-between rounded-xl border border-panda-line bg-panda-panel p-3.5 transition hover:border-panda-blue md:min-w-0"
                >
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                      #1 US MARKET
                    </p>
                    <p className="mt-1 text-[20px] font-normal text-panda-ink">5,635 Listings</p>
                    <p className="mt-0.5 text-[12px] text-panda-ink2">Texas leads 51 US states</p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-panda-blueInk">
                    View state table <ArrowRight className="h-3 w-3" />
                  </span>
                </a>
                <a
                  href="#overview"
                  className="flex min-w-[220px] shrink-0 flex-col justify-between rounded-xl border border-panda-line bg-panda-panel p-3.5 transition hover:border-panda-blue md:min-w-0"
                >
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-amberInk">
                      DIGITAL TRUST LIFT
                    </p>
                    <p className="mt-1 text-[20px] font-normal text-panda-ink">10.2x Reviews</p>
                    <p className="mt-0.5 text-[12px] text-panda-ink2">51 with website vs 5 without</p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-panda-blueInk">
                    Inspect GBP audit <ArrowRight className="h-3 w-3" />
                  </span>
                </a>
              </div>
              <div className="mirage-fade-white pointer-events-none absolute inset-y-0 right-0 w-10 md:hidden" />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* STICKY JUMP NAV WITH GSAP SLIDING PILL + 6-STOP MIRAGE FADE         */}
      {/* Docks directly beneath fixed/sticky Panda Hub Header                */}
      {/* =================================================================== */}
      <div
        style={{ top: "var(--header-h, 113px)" }}
        className="sticky z-30 border-b border-panda-line bg-panda-panel/95 backdrop-blur-md transition-[top] duration-200"
      >
        <div className="relative mx-auto max-w-[1200px] px-4 py-2.5 sm:px-6 lg:px-0">
          <div
            ref={jumpRailRef}
            onMouseLeave={returnJumpHighlight}
            className="no-scrollbar relative flex items-center gap-1.5 overflow-x-auto pr-12 lg:overflow-visible lg:pr-0"
          >
            <span
              ref={jumpHighlightRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0 rounded-[10px] bg-panda-ink opacity-0 shadow-sm will-change-transform"
            />
            {JUMP_SECTIONS.map((sec) => {
              const isHighlighted = (hoveredJump || activeSection) === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  data-jump={sec.id}
                  onMouseEnter={(e) => {
                    setHoveredJump(sec.id);
                    moveJumpHighlight(e.currentTarget);
                  }}
                  onFocus={(e) => {
                    setHoveredJump(sec.id);
                    moveJumpHighlight(e.currentTarget);
                  }}
                  onClick={() => setActiveSection(sec.id)}
                  className={`relative z-10 shrink-0 rounded-[10px] border px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isHighlighted
                      ? "border-transparent bg-transparent text-white"
                      : "border-panda-line bg-white text-panda-ink2 hover:border-panda-blue hover:text-panda-ink"
                  }`}
                >
                  {sec.label}
                </a>
              );
            })}
          </div>
          <div className="mirage-fade-panel pointer-events-none absolute inset-y-1 right-0 w-16 lg:hidden" />
        </div>
        {/* Subtle 2px live reading progress hairline */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            style={{ transform: `scaleX(${readProgress})` }}
            className="h-full origin-left bg-panda-blue transition-transform duration-150 ease-out"
          />
        </div>
      </div>

      {/* =================================================================== */}
      {/* SECTION 1: US GBP BENCHMARK (6 HIGH-CRAFT KPI CARDS + READ MORE)    */}
      {/* =================================================================== */}
      <section id="overview" className="scroll-mt-44 border-b border-panda-line bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                US LOCAL MARKET BENCHMARK
              </p>
              <h2 className="mt-1 text-[24px] font-normal leading-[1.22] tracking-[-0.02em] text-panda-ink md:text-[28px]">
                US Car Detailing &amp; Car Wash Listings on Google (2026)
              </h2>
            </div>
            <span className="w-fit rounded-full border border-panda-line bg-panda-panel px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-ink2">
              SOURCE: DETAILER MARKETING HQ · 51 STATES
            </span>
          </div>

          {/* 6 KPI Cards Grid (1-col Mobile, 2-col Tablet, 3-col Desktop — 0px diff via CSS grid stretch!) */}
          <div data-reveal-grid className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* KPI 1: 73,083 */}
            <div className="card-lift flex flex-col justify-between gap-4 rounded-2xl border border-panda-line bg-white p-5 shadow-[0_2px_10px_rgba(17,19,23,0.03)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                    <Building2 className="h-4 w-4 text-panda-blueInk" />
                    <span>US DIRECTORY</span>
                  </div>
                  <InfoTooltip
                    title="Active US GBP Listings"
                    body="Total verified auto detailing and car wash Google Business Profiles audited across all 50 US states plus Washington, DC."
                  />
                </div>
                <p
                  data-count-to="73083"
                  data-count-comma="true"
                  className="text-[32px] font-light leading-none tracking-[-0.02em] text-panda-ink"
                >
                  73,083
                </p>
                <p className="text-[15px] font-medium text-panda-ink">Active US Google Listings</p>
                <p className="text-justify text-[13px] leading-[1.5] text-panda-ink2">
                  Tracked auto detailers and car washes across all 50 states plus DC, anchored by Texas, California, and Florida.
                </p>
              </div>
              {/* Micro-Visual: Top 5 States Sparkbars */}
              <div className="grid grid-cols-5 items-end gap-2 pt-2">
                {[
                  { st: "TX", h: "h-7", col: "bg-panda-blueInk" },
                  { st: "CA", h: "h-5", col: "bg-panda-blue" },
                  { st: "FL", h: "h-4", col: "bg-panda-blue" },
                  { st: "PA", h: "h-3.5", col: "bg-panda-blue100" },
                  { st: "WA", h: "h-3", col: "bg-panda-blue100" },
                ].map((b) => (
                  <div key={b.st} className="flex flex-col items-center gap-1">
                    <div className={`${b.h} w-full rounded-[4px] ${b.col}`} />
                    <span className="font-mono text-[9.5px] text-panda-muted">{b.st}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* KPI 2: 24 */}
            <div className="card-lift flex flex-col justify-between gap-4 rounded-2xl border border-panda-line bg-white p-5 shadow-[0_2px_10px_rgba(17,19,23,0.03)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                    <Star className="h-4 w-4 text-panda-amber" />
                    <span>REVIEW DEPTH</span>
                  </div>
                  <InfoTooltip
                    title="Median Google Review Count"
                    body="Half of all tracked US car detailing Google Business Profiles have 24 or fewer total customer reviews."
                  />
                </div>
                <p
                  data-count-to="24"
                  className="text-[32px] font-light leading-none tracking-[-0.02em] text-panda-ink"
                >
                  24
                </p>
                <p className="text-[15px] font-medium text-panda-ink">Median Google Review Count</p>
                <p className="text-justify text-[13px] leading-[1.5] text-panda-ink2">
                  National midpoint across all listed detailing operators, highlighting substantial room for digital reputation growth.
                </p>
              </div>
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between font-mono text-[9.5px] uppercase tracking-wider text-panda-muted">
                  <span>0 REVIEWS</span>
                  <span className="text-panda-ink">MEDIAN: 24</span>
                  <span>100+</span>
                </div>
                <div className="relative h-2 w-full rounded-full bg-panda-panel2">
                  <div className="h-2 w-[36%] rounded-full bg-panda-amber" />
                  <div className="absolute left-[36%] top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-panda-ink shadow" />
                </div>
              </div>
            </div>

            {/* KPI 3: 34.3% */}
            <div className="card-lift flex flex-col justify-between gap-4 rounded-2xl border border-panda-line bg-white p-5 shadow-[0_2px_10px_rgba(17,19,23,0.03)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                    <Globe className="h-4 w-4 text-panda-amberInk" />
                    <span>DIGITAL GAP</span>
                  </div>
                  <InfoTooltip
                    title="Listings Without a Website"
                    body="34.3% of active US detailing profiles (over 25,000 operators) have no linked website URL on their Google Business Profile."
                  />
                </div>
                <p
                  data-count-to="34.3"
                  data-count-decimals="1"
                  data-count-suffix="%"
                  className="text-[32px] font-light leading-none tracking-[-0.02em] text-panda-ink"
                >
                  34.3%
                </p>
                <p className="text-[15px] font-medium text-panda-ink">Listings With No Website</p>
                <p className="text-justify text-[13px] leading-[1.5] text-panda-ink2">
                  Over one in three local operators lack a linked website URL, losing high-intent online quote and booking traffic.
                </p>
              </div>
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between font-mono text-[9.5px] uppercase tracking-wider">
                  <span className="text-panda-amberInk">34.3% NO SITE</span>
                  <span className="text-panda-muted">65.7% LINKED</span>
                </div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-panda-panel2">
                  <div className="w-[34.3%] bg-panda-amber" />
                  <div className="w-[65.7%] bg-panda-blue100" />
                </div>
              </div>
            </div>

            {/* KPI 4: 37.2% */}
            <div className="card-lift flex flex-col justify-between gap-4 rounded-2xl border border-panda-line bg-white p-5 shadow-[0_2px_10px_rgba(17,19,23,0.03)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                    <BarChart3 className="h-4 w-4 text-panda-ink2" />
                    <span>LOW-REVIEW RISK</span>
                  </div>
                  <InfoTooltip
                    title="Sub-10 Review Vulnerability"
                    body="37.2% of US detailing profiles hold fewer than 10 reviews, reducing conversion in local map packs."
                  />
                </div>
                <p
                  data-count-to="37.2"
                  data-count-decimals="1"
                  data-count-suffix="%"
                  className="text-[32px] font-light leading-none tracking-[-0.02em] text-panda-ink"
                >
                  37.2%
                </p>
                <p className="text-[15px] font-medium text-panda-ink">Listings Under 10 Reviews</p>
                <p className="text-justify text-[13px] leading-[1.5] text-panda-ink2">
                  Nearly four in ten businesses lack sufficient social proof to rank competitively in Google Map Pack searches.
                </p>
              </div>
              {/* 10-Dot Waffle Visual */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex gap-1.5">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2.5 w-2.5 rounded-full ${
                        idx < 4 ? "bg-panda-ink" : "bg-panda-panel2"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-panda-muted">
                  ~4 IN 10 SHOPS
                </span>
              </div>
            </div>

            {/* KPI 5: 51 vs 5 */}
            <div className="card-lift flex flex-col justify-between gap-4 rounded-2xl border border-panda-line bg-white p-5 shadow-[0_2px_10px_rgba(17,19,23,0.03)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                    <TrendingUp className="h-4 w-4 text-panda-green" />
                    <span>WEBSITE LIFT</span>
                  </div>
                  <InfoTooltip
                    title="How this multiplier is computed"
                    body="Median Google review count across 73,083 US detailing listings with a website URL (51) vs listings without a website (5) — a 10.2x trust multiplier."
                  />
                </div>
                <div className="flex items-baseline gap-2.5">
                  <p className="text-[32px] font-light leading-none tracking-[-0.02em] text-panda-ink">51 vs 5</p>
                  <span className="rounded-full bg-panda-greenTint px-2 py-0.5 font-mono text-[10px] font-medium text-panda-green">
                    10.2X LIFT
                  </span>
                </div>
                <p className="text-[15px] font-medium text-panda-ink">Website Review Multiplier</p>
                <p className="text-justify text-[13px] leading-[1.5] text-panda-ink2">
                  Listings with an active website earn 10.2x more median customer reviews than unlinked local profiles.
                </p>
              </div>
              <div className="space-y-1.5 pt-2">
                <div className="flex items-center gap-2">
                  <span className="w-14 font-mono text-[9.5px] uppercase text-panda-muted">WEBSITE</span>
                  <div className="h-2 flex-1 rounded-full bg-panda-green" />
                  <span className="font-mono text-[10px] font-medium text-panda-ink">51</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-14 font-mono text-[9.5px] uppercase text-panda-muted">NO SITE</span>
                  <div className="h-2 w-[10%] rounded-full bg-panda-line2" />
                  <span className="font-mono text-[10px] font-medium text-panda-muted">5</span>
                </div>
              </div>
            </div>

            {/* KPI 6: 72.1% */}
            <div className="card-lift flex flex-col justify-between gap-4 rounded-2xl border border-panda-line bg-white p-5 shadow-[0_2px_10px_rgba(17,19,23,0.03)]">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                    <Award className="h-4 w-4 text-panda-blue" />
                    <span>HIGH-RATED SHARE</span>
                  </div>
                  <InfoTooltip
                    title="4.5+ Star Rating Concentration"
                    body="72.1% of rated detailing providers maintain 4.5 stars or higher, meaning review volume and online booking UX separate top winners."
                  />
                </div>
                <p
                  data-count-to="72.1"
                  data-count-decimals="1"
                  data-count-suffix="%"
                  className="text-[32px] font-light leading-none tracking-[-0.02em] text-panda-ink"
                >
                  72.1%
                </p>
                <p className="text-[15px] font-medium text-panda-ink">Rated 4.5 Stars or Higher</p>
                <p className="text-justify text-[13px] leading-[1.5] text-panda-ink2">
                  Service satisfaction is consistently high across rated detailers, shifting competition toward convenience and review count.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1 text-panda-amber">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-panda-blueInk">
                  4.5★+ BENCHMARK
                </span>
              </div>
            </div>
          </div>

          {/* 3-Line Direct Text Alpha-Fade Read More / Show Less Card (GSAP liquid height tween!) */}
          <div
            className={`mt-5 rounded-2xl border p-5 transition-colors duration-300 ${
              insightExpanded ? "border-panda-blue bg-white shadow-sm" : "border-panda-line bg-panda-panel"
            }`}
          >
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
              KEY DIGITAL VISIBILITY INSIGHT
            </p>
            <div
              ref={insightWrapRef}
              style={{ height: "68px" }}
              className={`mt-2 overflow-hidden ${insightExpanded ? "" : "read-more-fade-mask"}`}
            >
              <p className="text-justify text-[14px] leading-[1.6] text-panda-ink2">
                Local car detailing remains heavily fragmented across 73,083 active US Google Business Profiles. While 72.1% of rated providers maintain 4.5 stars or higher, 34.3% still operate without a linked website and 37.2% hold fewer than 10 reviews. Operators with an active website capture a median of 51 reviews compared to just 5 without one, creating a decisive 10.2x trust advantage. High-density states including Texas (5,635 listings), California (3,556 verified directory profiles), and Florida (2,733) show the widest conversion gap between digitally optimized mobile detailers and legacy walk-in bays, highlighting clear growth upside for operators offering transparent online booking, verified reviews, and recurring maintenance packages.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInsightExpanded((v) => !v)}
              className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-medium text-panda-blueInk hover:underline"
            >
              <span>{insightExpanded ? "Show less" : "Read more"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${insightExpanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: GLOBAL MARKET SIZE & FORECAST (GRAND VIEW vs MORDOR)     */}
      {/* =================================================================== */}
      <section id="forecast" className="scroll-mt-44 border-b border-panda-line bg-panda-panel py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          {/* Header + Source Switcher Toggle */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                MARKET SIZE &amp; GROWTH FORECAST
              </p>
              <h2 className="mt-1 text-[24px] font-normal leading-[1.22] tracking-[-0.02em] text-panda-ink md:text-[28px]">
                {activeForecast.title}
              </h2>
            </div>

            <div className="relative">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pr-8 sm:overflow-visible sm:pr-0">
                {Object.values(FORECAST_MODELS).map((model) => {
                  const active = forecastKey === model.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => setForecastKey(model.id)}
                      className={`shrink-0 rounded-[10px] px-4 py-2 text-[13px] font-medium transition ${
                        active
                          ? "bg-panda-ink text-white shadow-sm"
                          : "border border-panda-line2 bg-white text-panda-ink2 hover:border-panda-blue hover:text-panda-ink"
                      }`}
                    >
                      {model.label}
                    </button>
                  );
                })}
              </div>
              <div className="mirage-fade-panel pointer-events-none absolute inset-y-0 right-0 w-10 sm:hidden" />
            </div>
          </div>

          {/* 4 Forecast KPI Cards */}
          <div data-reveal-grid className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {activeForecast.kpis.map((kpi) => (
              <div
                key={kpi.tag}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-panda-line bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                      {kpi.type === "slider" && <DollarSign className="h-3.5 w-3.5 text-panda-ink2" />}
                      {kpi.type === "arrow-blue" && <DollarSign className="h-3.5 w-3.5 text-panda-blueInk" />}
                      {kpi.type === "arrow-green" && <TrendingUp className="h-3.5 w-3.5 text-panda-green" />}
                      {kpi.type === "velocity" && <Sparkles className="h-3.5 w-3.5 text-panda-amberInk" />}
                      <span>{kpi.tag}</span>
                    </div>
                    <InfoTooltip title={kpi.tooltipTitle} body={kpi.tooltipBody} />
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="text-[28px] font-normal leading-none tracking-[-0.02em] text-panda-ink">
                      {kpi.value}
                    </span>
                    {kpi.pill && (
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium uppercase ${
                          kpi.pillColor === "green"
                            ? "bg-panda-greenTint text-panda-green"
                            : "bg-panda-blue50 text-panda-blueInk"
                        }`}
                      >
                        {kpi.pill}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[12px] text-panda-ink2">{kpi.sub}</p>
                </div>

                {/* Micro-Visual Bottom */}
                <div className="pt-1">
                  {kpi.type === "slider" && (
                    <div className="space-y-2">
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                        {kpi.progressLabel}
                      </p>
                      <div className="relative h-1.5 w-full rounded-full bg-panda-panel2">
                        <div
                          style={{ width: `${kpi.progressPct}%` }}
                          className="h-1.5 rounded-full bg-[#7A8496]"
                        />
                        <div
                          style={{ left: `${kpi.progressPct}%` }}
                          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-panda-ink"
                        />
                      </div>
                    </div>
                  )}

                  {kpi.type === "arrow-blue" && (
                    <TrendArrowSVG color="#48A3FE" fill="rgba(72,163,254,0.12)" />
                  )}

                  {kpi.type === "arrow-green" && (
                    <TrendArrowSVG color="#2F9E6A" fill="rgba(47,158,106,0.12)" />
                  )}

                  {kpi.type === "velocity" && (
                    <div className="space-y-2">
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-amberInk">
                        {kpi.velocityLabel}
                      </p>
                      <div className="grid grid-cols-6 gap-1.5">
                        {Array.from({ length: 6 }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-2 rounded-full ${
                              i < kpi.filledSegments - 1
                                ? "bg-panda-amber"
                                : i === kpi.filledSegments - 1
                                ? "bg-[#F5C57A]"
                                : "bg-panda-panel2"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Trajectory Bar Chart + Regional Growth Momentum Split */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Trajectory Bar Chart (7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-panda-line bg-white p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[16px] font-medium text-panda-ink">
                  Global Market Size Trajectory (USD Billions)
                </h3>
                <span className="rounded-full bg-panda-greenTint px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-green">
                  {activeForecast.growthBadge}
                </span>
              </div>

              <div data-bar-chart className="my-6 rounded-2xl bg-panda-panel px-5 pb-6 pt-8 sm:px-7">
                <div className="grid h-[236px] grid-cols-5 items-end gap-3 sm:gap-5">
                  {activeForecast.bars.map((bar) => {
                    const barColor =
                      bar.tone === "slate"
                        ? "bg-[#9BB3CF]"
                        : bar.tone === "sky"
                        ? "bg-panda-blue"
                        : bar.tone === "blue"
                        ? "bg-[#248BF7]"
                        : bar.tone === "deepBlue"
                        ? "bg-panda-blueInk"
                        : "bg-panda-ink";
                    return (
                      <div key={bar.year} className="flex h-full flex-col items-center justify-end gap-1.5">
                        <span className="font-mono text-[11px] font-medium text-panda-ink sm:text-[12px]">
                          {bar.value}
                        </span>
                        <div
                          data-bar-col
                          style={{ height: `${bar.heightPct * 0.72}%` }}
                          className={`w-full rounded-t-lg transition-all duration-300 ${barColor}`}
                        />
                        <div className="text-center">
                          <p className="font-mono text-[11px] font-medium text-panda-ink">{bar.year}</p>
                          <p className="text-[11px] text-panda-muted">{bar.role}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-panda-line bg-panda-panel px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                    MARKET CONCENTRATION: MEDIUM
                  </p>
                  <p className="mt-0.5 text-[12px] text-panda-ink2">
                    Major chains: Mister Car Wash, 3M, Splash Car Wash, Autobell, Ziebart
                  </p>
                </div>
                <span className="rounded-full border border-panda-line2 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-panda-ink2">
                  MORDOR INTEL
                </span>
              </div>
            </div>

            {/* Regional Growth Momentum (5 cols) */}
            <div data-slide-x className="flex flex-col justify-between rounded-2xl border border-panda-line bg-white p-5 sm:p-6 lg:col-span-5">
              <div>
                <h3 className="text-[16px] font-medium text-panda-ink">Regional Growth Momentum</h3>
                <p className="mt-1 text-[13px] text-panda-ink2">
                  Revenue share &amp; expansion pace by geography (2026-2033)
                </p>
              </div>

              <div className="mt-5 divide-y divide-panda-line">
                {REGIONAL_MOMENTUM.map((r) => (
                  <div key={r.region} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-medium text-panda-ink">{r.region}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-medium uppercase ${
                          r.badge === "HIGH"
                            ? "bg-panda-blue50 text-panda-blueInk"
                            : "bg-panda-panel text-panda-muted"
                        }`}
                      >
                        {r.badge}
                      </span>
                    </div>
                    <div data-segment-row className="mt-2 grid grid-cols-8 gap-1">
                      {Array.from({ length: 8 }).map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1.5 rounded-full ${
                            idx < r.filled ? r.color : "bg-panda-panel2"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-1.5 text-[12px] text-panda-muted">{r.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Industry Trend Cards (equal height, justified body) */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {INDUSTRY_TRENDS.map((tr) => (
              <div key={tr.title} className="rounded-2xl border border-panda-line bg-white p-5">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                  {tr.eyebrow}
                </p>
                <h3 className="mt-1.5 text-[15px] font-medium text-panda-ink">{tr.title}</h3>
                <p className="mt-2 text-justify text-[13px] leading-[1.55] text-panda-ink2">
                  {tr.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: US STATE DEMAND, 51-STATE MAP, CPC & PAGINATED TABLE     */}
      {/* =================================================================== */}
      <section id="state-demand" className="scroll-mt-44 border-b border-panda-line bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                GEOGRAPHIC TOPICAL MAP &amp; DEMAND
              </p>
              <h2 className="mt-1 text-[24px] font-normal leading-[1.22] tracking-[-0.02em] text-panda-ink md:text-[28px]">
                US Car Detailing Demand by State (All 51 Jurisdictions)
              </h2>
            </div>
            <span className="w-fit rounded-full border border-panda-line bg-panda-panel px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-ink2">
              HOVER OR CLICK ANY STATE ON MAP
            </span>
          </div>

          {/* Map + CPC Pricing Index 2-Col Split */}
          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* US Vector Choropleth Map Card (7 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-panda-line bg-white p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-medium text-panda-ink">
                    US Car Detailing Geographic Demand Map (51 Jurisdictions)
                  </h3>
                  <p className="mt-0.5 text-[12px] text-panda-muted">
                    Synthesizes GBP counts (Apify), Google Trends, &amp; Panda Hub active coverage
                  </p>
                </div>
              </div>

              <div className="my-4">
                <USChoroplethMap onSelectState={handleMapSelectState} />
              </div>

              {/* Clean Wrapped Map Legend */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-panda-line pt-3 text-[11.5px] text-panda-ink2">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-panda-blueInk" /> Peak (2,500+)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-panda-blue" /> High (1,000-2,499)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-panda-blue100" /> Emerging (&lt;1,000)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-panda-amber" /> Expansion (NY, UT)
                </span>
                <span className="ml-auto font-mono text-[10.5px] text-panda-muted">
                  CA broader est.: 9,000+ businesses
                </span>
              </div>
            </div>

            {/* CPC & Service Pricing Index Card (5 cols) */}
            <div data-slide-x className="flex flex-col justify-between rounded-2xl border border-panda-line bg-white p-5 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-[16px] font-medium text-panda-ink">
                    High-Intent Query CPC &amp; Service Pricing
                  </h3>
                  <InfoTooltip
                    title="Keyword Planner & SEMrush Synthesis"
                    body="Combines Google Ads Keyword Planner US CPC benchmarks with Panda Hub centralized booking ticket averages."
                  />
                </div>
                <p className="mt-1 text-[12px] text-panda-muted">
                  National commercial intent benchmarks across core detailing queries
                </p>

                <div className="mt-4 divide-y divide-panda-line">
                  {CPC_PRICING_INDEX.map((row) => (
                    <div key={row.query} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-panda-ink">{row.query}</p>
                        <p className="font-mono text-[10.5px] text-panda-muted">
                          {row.volume} · {row.ticket}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-[13px] font-medium text-panda-blueInk">
                          {row.cpc}
                        </span>
                        <span className="rounded-full bg-panda-blue50 px-2 py-0.5 font-mono text-[9.5px] uppercase text-panda-blueInk">
                          {row.intent}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-panda-line bg-panda-panel p-3 text-justify text-[11.5px] leading-[1.48] text-panda-ink2">
                <strong className="font-medium text-panda-ink">Methodology note:</strong> SEMrush only estimates geo-demand when a location name appears explicitly in the query, undercounting generic &ldquo;near me&rdquo; volume. Triangulated with Google Trends &amp; Ads Planner.
              </div>
            </div>
          </div>

          {/* Interactive Table Toolbar (Search + Filter Pills + View Switcher + Copy CSV) */}
          <div id="state-table-anchor" className="scroll-mt-44 mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search Box */}
              <div className="relative w-full sm:w-60">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-panda-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Filter state or region..."
                  className="w-full rounded-[10px] border border-panda-line2 bg-panda-panel py-2 pl-9 pr-8 text-[13px] text-panda-ink placeholder:text-panda-muted focus:border-panda-blue focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => handleSearchChange("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-panda-muted hover:text-panda-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Filter Pills: Single-Row Sideways Scroll + Mirage Fade on Mobile */}
              <div className="relative">
                <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pr-10 sm:overflow-visible sm:pr-0">
                  {[
                    { id: "all", label: "All 51 States" },
                    { id: "active", label: "Panda Hub Active" },
                    { id: "expansion", label: "Expansion Targets" },
                    { id: "top10", label: "Top 10 Volume" },
                  ].map((pill) => {
                    const active = stateFilter === pill.id;
                    return (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => handleFilterChange(pill.id)}
                        className={`shrink-0 rounded-[10px] px-3.5 py-2 text-[12.5px] font-medium transition ${
                          active
                            ? "bg-panda-ink text-white"
                            : "border border-panda-line2 bg-white text-panda-ink2 hover:border-panda-blue hover:text-panda-ink"
                        }`}
                      >
                        {pill.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mirage-fade-white pointer-events-none absolute inset-y-0 right-0 w-10 sm:hidden" />
              </div>
            </div>

            {/* Right Controls: View Switcher + Copy CSV */}
            <div className="flex items-center justify-between gap-2.5 sm:justify-start">
              <div className="inline-flex rounded-[10px] border border-panda-line bg-panda-panel p-1">
                {["table", "grid", "list"].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`rounded-lg px-3 py-1 text-[12px] font-medium capitalize transition ${
                      viewMode === mode
                        ? "bg-white text-panda-ink shadow-sm"
                        : "text-panda-muted hover:text-panda-ink"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopyCSV}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-panda-line2 bg-white px-3.5 py-2 text-[12.5px] font-medium text-panda-ink transition hover:border-panda-blue hover:bg-panda-blue50"
              >
                <Table2 className="h-3.5 w-3.5" />
                <span>Copy CSV</span>
              </button>
            </div>
          </div>

          {/* Crisp 4-Sided Responsive State Data View (Table / Grid / List) + Real Pagination */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-panda-line bg-white">
            {pagedStates.length === 0 ? (
              <div className="p-10 text-center text-[13.5px] text-panda-muted">
                No US jurisdictions match &ldquo;{searchQuery}&rdquo;.{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setStateFilter("all");
                  }}
                  className="font-medium text-panda-blueInk underline"
                >
                  Reset filters
                </button>
              </div>
            ) : viewMode === "table" ? (
              <div>
                {/* Desktop & Tablet Full 4-Sided Table */}
                <div className="hidden md:block">
                  <div className="grid grid-cols-12 border-b border-panda-line bg-panda-panel px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                    <div className="col-span-1">RANK</div>
                    <div className="col-span-3">STATE</div>
                    <div className="col-span-2 text-right">GBP LISTINGS</div>
                    <div className="col-span-2 text-right">US SHARE</div>
                    <div className="col-span-2 pl-6">DEMAND</div>
                    <div className="col-span-2 text-right">COVERAGE</div>
                  </div>
                  <div key={`${safePage}-${stateFilter}-${searchQuery}`} className="animate-row-in divide-y divide-panda-line">
                    {pagedStates.map((st) => (
                      <div
                        key={st.code}
                        className="grid grid-cols-12 items-center px-5 py-3.5 text-[13.5px] transition hover:bg-panda-panel/60"
                      >
                        <div className="col-span-1 font-mono text-[12px] text-panda-muted">
                          {String(st.rank).padStart(2, "0")}
                        </div>
                        <div className="col-span-3 flex items-center gap-2 font-medium text-panda-ink">
                          <span>{st.state}</span>
                          <span className="font-mono text-[10px] text-panda-muted">{st.code}</span>
                        </div>
                        <div className="col-span-2 text-right font-mono text-[13px] font-medium text-panda-ink">
                          {st.listings.toLocaleString()}
                        </div>
                        <div className="col-span-2 flex items-center justify-end gap-2">
                          <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-panda-panel2 lg:block">
                            <div
                              style={{ width: `${Math.min(100, (st.listings / 5635) * 100)}%` }}
                              className="h-full rounded-full bg-panda-blue"
                            />
                          </div>
                          <span className="font-mono text-[12px] text-panda-ink2">{st.share}%</span>
                        </div>
                        <div className="col-span-2 pl-6">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              st.demand === "Peak"
                                ? "bg-panda-blue50 text-panda-blueInk"
                                : st.demand === "High"
                                ? "bg-panda-panel text-panda-ink"
                                : "bg-panda-panel text-panda-muted"
                            }`}
                          >
                            {st.demand}
                          </span>
                        </div>
                        <div className="col-span-2 text-right">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              st.status === "Expansion"
                                ? "bg-panda-amber50 text-panda-amberInk"
                                : "bg-panda-greenTint text-panda-green"
                            }`}
                          >
                            <span>{st.status === "Expansion" ? "◎" : "●"}</span>
                            <span>{st.status}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile Clean Full-Fit 4-Sided Card Rows (Zero Horizontal Clipping!) */}
                <div className="divide-y divide-panda-line md:hidden">
                  {pagedStates.map((st) => (
                    <div key={st.code} className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-panda-muted">
                            {String(st.rank).padStart(2, "0")}
                          </span>
                          <span className="truncate text-[14px] font-medium text-panda-ink">
                            {st.state}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-panda-ink2">
                          {st.listings.toLocaleString()} listings · {st.share}% US share
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="rounded-full bg-panda-panel px-2 py-0.5 text-[10.5px] font-medium text-panda-ink2">
                          {st.demand}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
                            st.status === "Expansion"
                              ? "bg-panda-amber50 text-panda-amberInk"
                              : "bg-panda-greenTint text-panda-green"
                          }`}
                        >
                          {st.status === "Expansion" ? "◎ Exp" : "● Active"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
                {pagedStates.map((st) => (
                  <div
                    key={st.code}
                    className="flex flex-col justify-between rounded-xl border border-panda-line bg-panda-panel/40 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-panda-muted">
                        #{String(st.rank).padStart(2, "0")}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          st.status === "Expansion"
                            ? "bg-panda-amber50 text-panda-amberInk"
                            : "bg-panda-greenTint text-panda-green"
                        }`}
                      >
                        {st.status}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] font-medium text-panda-ink">{st.state}</p>
                    <p className="mt-1 font-mono text-[18px] font-normal text-panda-blueInk">
                      {st.listings.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-panda-muted">
                      {st.share}% US share · {st.demand}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-panda-line">
                {pagedStates.map((st) => (
                  <div key={st.code} className="flex items-center justify-between px-5 py-2.5 text-[13px]">
                    <div className="flex items-center gap-3">
                      <span className="w-6 font-mono text-[11px] text-panda-muted">
                        {String(st.rank).padStart(2, "0")}
                      </span>
                      <span className="font-medium text-panda-ink">{st.state}</span>
                      <span className="text-[12px] text-panda-muted">({st.region})</span>
                    </div>
                    <span className="font-mono text-[12.5px] text-panda-ink">
                      {st.listings.toLocaleString()} ({st.share}%)
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Real Table Pagination Footer */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-panda-line bg-panda-panel/60 px-4 py-3.5 sm:flex-row sm:px-5">
              <p className="text-[12px] text-panda-ink2">
                Showing{" "}
                <span className="font-medium text-panda-ink">
                  {filteredStates.length === 0 ? 0 : (safePage - 1) * pageSize + 1}-
                  {Math.min(safePage * pageSize, filteredStates.length)}
                </span>{" "}
                of <span className="font-medium text-panda-ink">{filteredStates.length}</span> US jurisdictions
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-panda-line2 bg-white px-2.5 py-1.5 text-[12px] font-medium text-panda-ink transition hover:border-panda-blue disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>

                {/* Numbered pages on Tablet/Desktop */}
                <div className="hidden items-center gap-1 sm:flex">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const p = idx + 1;
                    const active = p === safePage;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setCurrentPage(p)}
                        className={`h-8 w-8 rounded-lg text-[12px] font-medium transition ${
                          active
                            ? "bg-panda-ink text-white"
                            : "border border-panda-line2 bg-white text-panda-ink2 hover:border-panda-blue"
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>

                {/* Compact Page X of Y on Mobile */}
                <span className="px-2 font-mono text-[11px] text-panda-ink2 sm:hidden">
                  Page {safePage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-panda-line2 bg-white px-2.5 py-1.5 text-[12px] font-medium text-panda-ink transition hover:border-panda-blue disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: SERVICE SEGMENTS (3-TAB) & CONSUMER HABITS               */}
      {/* =================================================================== */}
      <section id="segments" className="scroll-mt-44 border-b border-panda-line bg-panda-panel py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          <div className="mb-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
              CATEGORY BREAKDOWN &amp; DRIVER BEHAVIOR
            </p>
            <h2 className="mt-1 text-[24px] font-normal leading-[1.22] tracking-[-0.02em] text-panda-ink md:text-[28px]">
              Service Segments &amp; Consumer Car Care Habits
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left 6 Cols: Interactive 3-Tab Service Segments Switcher + Ceramic Banner */}
            <div className="flex flex-col justify-between rounded-2xl border border-panda-line bg-white p-5 sm:p-6 lg:col-span-6">
              <div>
                <div className="relative">
                  <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pr-8 sm:overflow-visible sm:pr-0">
                    {Object.values(SERVICE_SEGMENTS_TABS).map((tab) => {
                      const active = serviceTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setServiceTab(tab.id)}
                          className={`shrink-0 rounded-[10px] px-3.5 py-2 text-[12.5px] font-medium transition ${
                            active
                              ? "bg-panda-ink text-white"
                              : "border border-panda-line2 bg-white text-panda-ink2 hover:border-panda-blue"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mirage-fade-white pointer-events-none absolute inset-y-0 right-0 w-10 sm:hidden" />
                </div>

                <h3 className="mt-5 text-[16px] font-medium text-panda-ink">
                  {activeServiceTab.title}
                </h3>

                <div className="mt-4 space-y-4">
                  {activeServiceTab.rows.map((row) => (
                    <div key={row.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-[13.5px]">
                        <span className="font-medium text-panda-ink">{row.name}</span>
                        <span className="font-mono text-[12px] font-medium text-panda-blueInk">
                          {row.share}
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-panda-panel2">
                        <div
                          style={{ width: `${row.pct}%` }}
                          className={`h-full rounded-full transition-all duration-300 ${row.bar}`}
                        />
                      </div>
                      <p className="text-[12px] text-panda-muted">{row.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ceramic Coating Editorial Photo Banner */}
              <figure className="relative mt-6 overflow-hidden rounded-xl">
                <img
                  src="/images/ceramic-macro.jpg"
                  alt="Ceramic coating hydrophobic water beading macro"
                  className="aspect-[2.6/1] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <figcaption className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#5CE1A5]">
                      HIGHEST GROWTH VELOCITY · +12.39% CAGR
                    </p>
                    <p className="text-[12.5px] text-white/90">
                      Luxury auto detailing &amp; ceramic protection drive highest ticket expansion
                    </p>
                  </div>
                </figcaption>
              </figure>
            </div>

            {/* Right 6 Cols: Consumer Habits 2x2 KPI Grid + NAICS Strip */}
            <div id="habits" className="scroll-mt-44 flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                {CONSUMER_HABITS.map((h, i) => (
                  <div
                    key={h.tag}
                    className="flex flex-col justify-between rounded-2xl border border-panda-line bg-white p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                          {i === 0 && <Sparkles className="h-3.5 w-3.5 text-panda-blueInk" />}
                          {i === 1 && <Clock className="h-3.5 w-3.5 text-panda-amberInk" />}
                          {i === 2 && <Droplets className="h-3.5 w-3.5 text-panda-green" />}
                          {i === 3 && <Award className="h-3.5 w-3.5 text-panda-blue" />}
                          <span>{h.tag}</span>
                        </div>
                        <InfoTooltip title={h.tooltipTitle} body={h.tooltipBody} />
                      </div>
                      <p className="mt-3 text-[26px] font-normal tracking-[-0.02em] text-panda-ink">
                        {h.value}
                      </p>
                      <p className="mt-1 text-[14.5px] font-medium text-panda-ink">{h.title}</p>
                    </div>
                    <p className="mt-3 text-[12px] leading-[1.45] text-panda-ink2">{h.sub}</p>
                  </div>
                ))}
              </div>

              {/* NAICS 811192 Labor & Establishments Callout */}
              <div className="rounded-2xl border border-panda-line bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                    US CENSUS NAICS 811192 BENCHMARK
                  </span>
                  <span className="font-mono text-[11px] font-medium text-panda-ink">
                    16,166 Sites · 163,178 Workers
                  </span>
                </div>
                <p className="mt-2 text-justify text-[12.5px] leading-[1.52] text-panda-ink2">
                  NAICS 811192 labor census captures formal employer car washes and detailing centers, while solo mobile detailers expand total active North American service supply beyond 73,000 Google Business listings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: DARK PANDA HUB PROPRIETARY INDEX & DATASET LICENSING     */}
      {/* =================================================================== */}
      <section id="proprietary" className="scroll-mt-44 bg-panda-ink py-14 text-white lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-panda-blue">
                FIRST-PARTY PLATFORM TELEMETRY
              </p>
              <h2 data-mask-heading className="mt-1 text-[24px] font-normal leading-[1.22] tracking-[-0.02em] text-white md:text-[28px]">
                Panda Hub Proprietary Benchmark Index &amp; Dataset Licensing
              </h2>
            </div>
            <span className="w-fit rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white/80">
              PANDA X · REVIVE · BLACK BENCHMARKS
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PROPRIETARY_METRICS.map((m) => (
              <div
                key={m.tag}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5"
              >
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-blue">
                    {m.tag}
                  </p>
                  <p className="mt-2 font-mono text-[24px] font-medium text-white">{m.value}</p>
                  <h3 className="mt-1.5 text-[15px] font-medium text-white">{m.title}</h3>
                </div>
                <p className="mt-3 text-justify text-[13px] leading-[1.55] text-white/75">{m.body}</p>
              </div>
            ))}
          </div>

          {/* B2B Dataset Licensing & Consumer CTA Banner */}
          <div className="mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-panda-blue/35 bg-gradient-to-r from-[#1D2B3E] to-[#18202B] p-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-panda-blue">
                ACADEMIC &amp; ENTERPRISE DATA LICENSING
              </p>
              <h3 className="mt-1 text-[19px] font-medium text-white">
                License Full 2026 Raw Dataset &amp; State Pricing Index
              </h3>
              <p className="mt-1.5 text-justify text-[13px] leading-[1.55] text-white/75">
                Access all 73,083 structured US GBP records, state-by-state Google Ads CPC tables, and quarterly Panda Hub mobile booking benchmarks in CSV and JSON formats.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
              <button
                type="button"
                onClick={() => setLicModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-panda-blue px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-panda-blueInk"
              >
                <Database className="h-4 w-4" />
                <span>Request Licensing Info</span>
              </button>
              <button
                type="button"
                onClick={() => setCiteModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/20 bg-white/5 px-4 py-2.5 text-[14px] font-medium text-white transition hover:bg-white/10"
              >
                <Quote className="h-4 w-4" />
                <span>Cite Report</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6: METHODOLOGY, PARHAM K. AUTHORITY, SHARE BAR & 5 FAQS     */}
      {/* =================================================================== */}
      <section id="methodology" className="scroll-mt-44 bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
            DATA VERIFICATION &amp; SOURCES
          </p>
          <h2 className="mt-1 text-[24px] font-normal leading-[1.22] tracking-[-0.02em] text-panda-ink md:text-[28px]">
            Research Methodology &amp; Expert Verification
          </h2>

          {/* 4 Equal-Height Methodology Cards */}
          <div data-reveal-grid className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_CARDS.map((card) => (
              <div
                key={card.tag}
                className="card-lift flex flex-col justify-between rounded-2xl border border-panda-line bg-panda-panel p-5"
              >
                <div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
                    {card.tag}
                  </p>
                  <h3 className="mt-1.5 text-[15px] font-medium text-panda-ink">{card.title}</h3>
                  <p className="mt-2 text-justify text-[12.5px] leading-[1.52] text-panda-ink2">
                    {card.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Author / Lead Detailer Authority Card + Share Bar */}
          <div className="mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-panda-line bg-white p-5 shadow-sm lg:flex-row lg:items-center">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <img
                src="/images/parham-portrait.jpg"
                alt="Parham K., Lead Detailer at Panda Hub"
                className="h-16 w-16 shrink-0 rounded-full border-2 border-panda-blue100 object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15.5px] font-medium text-panda-ink">
                    Reviewed by Parham K., Lead Detailer
                  </h3>
                  <span className="rounded-full bg-panda-blue50 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-panda-blueInk">
                    IDA &amp; CERAMIC PRO CERTIFIED
                  </span>
                </div>
                <p className="mt-1 max-w-2xl text-justify text-[13px] leading-[1.5] text-panda-ink2">
                  Technical methodology, service-tier benchmarks (Panda X, Revive &amp; Black), and water-conservation metrics verified by Panda Hub&rsquo;s Toronto / Etobicoke detailing operations desk.
                </p>
              </div>
            </div>

            {/* Interactive Share Bar */}
            <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-panda-line2 bg-panda-panel px-3 py-2 text-[12px] font-medium text-panda-ink transition hover:border-panda-blue hover:bg-white"
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>Copy Link</span>
              </button>
              <a
                href="https://x.com/intent/tweet?text=US+%26+Global+Car+Detailing+Industry+Report+(2026)+by+Panda+Hub"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-panda-line2 bg-panda-panel px-3 py-2 text-[12px] font-medium text-panda-ink transition hover:border-panda-blue hover:bg-white"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share on X</span>
              </a>
              <a
                href="https://www.linkedin.com/company/pandahub/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-panda-line2 bg-panda-panel px-3 py-2 text-[12px] font-medium text-panda-ink transition hover:border-panda-blue hover:bg-white"
              >
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={() => setCiteModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-panda-ink px-3.5 py-2 text-[12px] font-medium text-white transition hover:bg-panda-blueInk"
              >
                <Quote className="h-3.5 w-3.5" />
                <span>Cite</span>
              </button>
            </div>
          </div>

          {/* Interactive FAQs (1 Open by Default: Q01) */}
          <div id="faqs" className="scroll-mt-44 mt-12">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-panda-blueInk">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 data-mask-heading className="mt-1 text-[24px] font-normal leading-[1.22] tracking-[-0.02em] text-panda-ink md:text-[28px]">
              Car Detailing Industry Report FAQs
            </h2>

            <div className="mt-5 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaq === item.num;
                return (
                  <div
                    key={item.num}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-panda-blue bg-white shadow-sm"
                        : "border-panda-line bg-panda-panel hover:border-panda-line2"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? "" : item.num)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[12px] font-medium text-panda-blueInk">
                          {item.num}
                        </span>
                        <span className="text-[14.5px] font-medium text-panda-ink">{item.q}</span>
                      </div>
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-panda-blueInk" : "text-panda-muted"
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    <div className="faq-body-grid" data-open={isOpen ? "true" : "false"}>
                      <div className="faq-body-inner">
                        <div className="px-5 pb-5 pl-12">
                          <p className="text-justify text-[13.5px] leading-[1.6] text-panda-ink2">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* =================================================================== */}
      {/* MODAL 1: CITE THIS REPORT (PORTALED TO document.body, ESC TO CLOSE) */}
      {/* =================================================================== */}
      {mounted && citeModalOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cite This Report"
          className="animate-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setCiteModalOpen(false)}
        >
          <div
            className="animate-modal w-full max-w-lg rounded-2xl border border-panda-line bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[17px] font-medium text-panda-ink">
                Cite This Report (CC BY 4.0)
              </h3>
              <button
                type="button"
                onClick={() => setCiteModalOpen(false)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-panda-panel px-2.5 py-1 text-[12px] font-medium text-panda-ink2 hover:text-panda-ink"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2">
              {Object.keys(CITATIONS).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setCiteFormat(fmt)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider transition ${
                    citeFormat === fmt
                      ? "bg-panda-ink text-white"
                      : "border border-panda-line bg-panda-panel text-panda-ink2 hover:border-panda-blue"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-panda-line bg-panda-panel p-4 font-sans text-[12.5px] leading-[1.55] text-panda-ink">
              {CITATIONS[citeFormat]}
            </pre>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-panda-blue px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-panda-blueInk"
              >
                <Copy className="h-4 w-4" />
                <span>Copy {citeFormat} Citation</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* =================================================================== */}
      {/* MODAL 2: EXECUTIVE PDF & DATASET LICENSING (PORTALED TO body)       */}
      {/* =================================================================== */}
      {mounted && licModalOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Executive PDF and Raw Dataset Licensing"
          className="animate-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setLicModalOpen(false)}
        >
          <div
            className="animate-modal w-full max-w-lg rounded-2xl border border-panda-line bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[17px] font-medium text-panda-ink">
                Executive PDF &amp; Raw Dataset Licensing
              </h3>
              <button
                type="button"
                onClick={() => setLicModalOpen(false)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-panda-panel px-2.5 py-1 text-[12px] font-medium text-panda-ink2 hover:text-panda-ink"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2.5 text-justify text-[13px] leading-[1.55] text-panda-ink2">
              Download the open CC BY 4.0 51-state benchmark CSV right away, or request enterprise access to all 73,083 US GBP listings, NAICS labor tables, and state-level CPC pricing datasets.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-panda-blue bg-panda-blue50 p-3.5">
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-blueInk">
                  FREE SAMPLE · CC BY 4.0
                </p>
                <p className="mt-1 text-[14px] font-medium text-panda-ink">51-State Benchmark CSV</p>
                <p className="mt-1 text-[12px] text-panda-ink2">
                  Instant download of all 51 jurisdictions, listing counts, and US shares.
                </p>
              </div>
              <div className="rounded-xl border border-panda-line bg-panda-panel p-3.5">
                <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-panda-muted">
                  FULL DATASET · CSV / JSON
                </p>
                <p className="mt-1 text-[14px] font-medium text-panda-ink">Enterprise Pack</p>
                <p className="mt-1 text-[12px] text-panda-ink2">
                  All 73,083 US records + regional CPC &amp; Panda Hub booking telemetry.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadCSV}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-panda-blue px-4 py-2.5 text-[13.5px] font-medium text-white transition hover:bg-panda-blueInk"
              >
                <Download className="h-4 w-4" />
                <span>Download 51-State CSV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLicModalOpen(false);
                  showToast("Licensing inquiry copied: research@pandahub.com");
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-panda-line2 bg-white px-4 py-2.5 text-[13.5px] font-medium text-panda-ink transition hover:border-panda-blue"
              >
                <span>Copy Licensing Contact</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* =================================================================== */}
      {/* FLOATING BOTTOM TOAST NOTIFICATION                                  */}
      {/* =================================================================== */}
      {mounted && toastMsg && createPortal(
        <div className="animate-toast fixed bottom-20 left-1/2 z-[110] flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-panda-ink px-5 py-3 text-white shadow-2xl md:bottom-6">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-panda-green/20 text-[#5CE1A5]">
            <Check className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12.5px] font-medium">{toastMsg}</span>
          <button
            type="button"
            onClick={() => setToastMsg("")}
            className="ml-1 font-mono text-[10.5px] uppercase tracking-wider text-panda-blue hover:underline"
          >
            Dismiss
          </button>
        </div>,
        document.body
      )}
    </div>
  );
}
