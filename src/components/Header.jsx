"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import {
  Armchair,
  ArrowUpRight,
  Car,
  ChevronDown,
  CircleDot,
  Crown,
  Gauge,
  HelpCircle,
  Layers,
  Menu,
  MessageSquareText,
  Phone,
  PlusCircle,
  Sparkles,
  Star,
  Tag,
  User,
  Users,
  X,
} from "lucide-react";
import { site } from "@/content/site.mjs";
import styles from "./Header.module.css";

const SERVICES_BY_SERVICE = [
  { label: "Car detailing", href: "https://www.pandahub.com/services/mobile-car-detailing", icon: Sparkles },
  { label: "Interior car detailing", href: "https://www.pandahub.com/services/interior-car-detailing", icon: Armchair },
  { label: "Exterior car detailing", href: "https://www.pandahub.com/services/exterior-car-detailing", icon: CircleDot },
  { label: "Add-ons", href: "https://www.pandahub.com/services/add-ons", icon: PlusCircle },
];

const SERVICES_BY_VEHICLE = [
  { label: "Sedans and SUVs", href: "https://www.pandahub.com/services", icon: Car },
  { label: "Classic cars", href: "https://www.pandahub.com/services", icon: Gauge },
  { label: "Exotic cars", href: "https://www.pandahub.com/services", icon: Crown },
];

const PRICING_ITEMS = [
  { label: "Packages", href: "https://www.pandahub.com/pricing", icon: Layers },
  { label: "Promos", href: "https://www.pandahub.com/promos", icon: Tag },
  { label: "Panda One", href: "https://www.pandahub.com/panda-one", isPandaOne: true },
];

const ABOUT_ITEMS = [
  { label: "What is Panda Hub", href: "https://www.pandahub.com/how-it-works", icon: Sparkles },
  { label: "Reviews", href: "https://www.pandahub.com/reviews", icon: Star },
  { label: "About us", href: "https://www.pandahub.com/about", icon: Users },
  { label: "Blog", href: "https://cartalk.pandahub.com/", icon: MessageSquareText },
  { label: "Contact", href: "https://www.pandahub.com/contact", icon: Phone },
  { label: "FAQs", href: "https://www.pandahub.com/faq", icon: HelpCircle },
];

export default function Header() {
  const [showBanner, setShowBanner] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mounted, setMounted] = useState(false);

  const navRef = useRef(null);
  const underlineRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--header-h", showBanner ? "117px" : "75px");
  }, [showBanner]);

  useEffect(() => {
    function handleOutside(e) {
      if (!navRef.current?.contains(e.target)) {
        setOpenMenu(null);
        clearUnderline();
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileMenuOpen(false);
        clearUnderline();
      }
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
      clearTimeout(closeTimerRef.current);
    };
  }, []);

  function moveUnderline(el, id) {
    if (!el || !navRef.current || !underlineRef.current) return;
    const box = el.getBoundingClientRect();
    const parent = navRef.current.getBoundingClientRect();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHoveredNav(id);
    gsap.to(underlineRef.current, {
      x: box.left - parent.left + 10,
      width: Math.max(24, box.width - 20),
      opacity: 1,
      duration: reduced ? 0 : 0.28,
      ease: "power3.out",
      overwrite: true,
    });
  }

  function clearUnderline() {
    setHoveredNav(null);
    if (!underlineRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(underlineRef.current, {
      opacity: 0,
      duration: reduced ? 0 : 0.2,
      ease: "power2.out",
      overwrite: true,
    });
  }

  useLayoutEffect(() => {
    return () => {
      if (underlineRef.current) gsap.killTweensOf(underlineRef.current);
    };
  }, []);

  function openDropdown(name) {
    clearTimeout(closeTimerRef.current);
    setOpenMenu(name);
  }

  function delayedCloseDropdown() {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 160);
  }

  const RollingLabel = ({ children }) => (
    <span className={styles.menuLabel}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-panda-line bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_rgba(17,19,23,0.06)]" : ""
      }`}
    >
      {/* Top App Announcement Banner (exact live pandahub.com chrome) */}
      {showBanner && (
        <div className="border-b border-panda-line bg-white">
          <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-2 sm:px-8 xl:px-0">
            <div className="flex flex-1 items-center justify-center gap-2.5 sm:gap-3">
              <img
                src="/assets/panda-app-icon.png"
                alt="Panda Hub App"
                className="h-6 w-6 rounded-md object-cover shadow-sm"
              />
              <span className="text-[12.5px] font-medium text-panda-ink">Panda Hub app</span>
              <span className="hidden text-[12.5px] text-panda-muted sm:inline">
                The better way to book
              </span>
              <a
                href="https://www.pandahub.com/app"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-[#F2F5F9] px-3 py-1 text-[11.5px] font-medium text-panda-ink transition hover:bg-panda-blue50 hover:text-panda-blueInk"
              >
                Get the app
              </a>
            </div>
            <button
              type="button"
              aria-label="Dismiss app banner"
              onClick={() => setShowBanner(false)}
              className="ml-2 inline-flex h-7 w-7 items-center justify-center rounded-md text-panda-muted transition hover:bg-panda-panel hover:text-panda-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Exact live pandahub.com Fixed Navbar: Logo left | Nav + Book online + Log In right (max-w-1280px exact match!) */}
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between px-5 sm:px-8 xl:px-0">
        <a
          href="https://www.pandahub.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center transition-transform duration-200 hover:scale-[1.02]"
          aria-label="Panda Hub Home"
        >
          <img
            src="/assets/pandahub-logo.svg"
            alt="Panda Hub"
            className="h-[26px] w-auto sm:h-[28px]"
          />
        </a>

        {/* Right-Grouped Nav Links + Book online + Log In (100% matching pandahub.com!) */}
        <div className="hidden items-center gap-6 md:flex lg:gap-7">
          <nav
            ref={navRef}
            aria-label="Main navigation"
            onMouseLeave={() => {
              if (!openMenu) clearUnderline();
            }}
            className={styles.navRail}
          >
            {/* Gliding Panda Blue underline */}
            <span ref={underlineRef} className={styles.navUnderline} aria-hidden="true" />

            {/* 1. Services 2-Col Mega Dropdown (exact pandahub.com: By service | By vehicle) */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown("Services")}
              onMouseLeave={delayedCloseDropdown}
            >
              <button
                type="button"
                aria-expanded={openMenu === "Services"}
                onClick={() => setOpenMenu((m) => (m === "Services" ? null : "Services"))}
                onMouseEnter={(e) => moveUnderline(e.currentTarget, "Services")}
                onFocus={(e) => moveUnderline(e.currentTarget, "Services")}
                className={`${styles.navLink} ${
                  hoveredNav === "Services" || openMenu === "Services" ? styles.highlighted : ""
                }`}
              >
                <RollingLabel>Services</RollingLabel>
                <ChevronDown />
              </button>

              <div
                className={`${styles.dropdown} w-[460px] ${
                  openMenu === "Services" ? styles.dropdownOpen : ""
                }`}
              >
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="mb-2 px-2.5 text-[12px] font-normal text-panda-muted">
                      By service
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {SERVICES_BY_SERVICE.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.dropItem}
                          >
                            <Icon strokeWidth={1.6} />
                            <span>{item.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 px-2.5 text-[12px] font-normal text-panda-muted">
                      By vehicle
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {SERVICES_BY_VEHICLE.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.dropItem}
                          >
                            <Icon strokeWidth={1.6} />
                            <span>{item.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Locations */}
            <a
              href="https://www.pandahub.com/locations"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={(e) => {
                setOpenMenu(null);
                moveUnderline(e.currentTarget, "Locations");
              }}
              onFocus={(e) => moveUnderline(e.currentTarget, "Locations")}
              className={styles.navLink}
            >
              <RollingLabel>Locations</RollingLabel>
            </a>

            {/* 3. Pricing Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown("Pricing")}
              onMouseLeave={delayedCloseDropdown}
            >
              <button
                type="button"
                aria-expanded={openMenu === "Pricing"}
                onClick={() => setOpenMenu((m) => (m === "Pricing" ? null : "Pricing"))}
                onMouseEnter={(e) => moveUnderline(e.currentTarget, "Pricing")}
                onFocus={(e) => moveUnderline(e.currentTarget, "Pricing")}
                className={styles.navLink}
              >
                <RollingLabel>Pricing</RollingLabel>
                <ChevronDown />
              </button>
              <div
                className={`${styles.dropdown} w-[210px] ${
                  openMenu === "Pricing" ? styles.dropdownOpen : ""
                }`}
              >
                <div className="flex flex-col gap-1">
                  {PRICING_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.dropItem}
                      >
                        {item.isPandaOne ? (
                          <span className="inline-flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-panda-ink font-mono text-[11px] font-bold text-white">
                            1
                          </span>
                        ) : (
                          <Icon strokeWidth={1.6} />
                        )}
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Gifts */}
            <a
              href="https://www.pandahub.com/gift-cards"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={(e) => {
                setOpenMenu(null);
                moveUnderline(e.currentTarget, "Gifts");
              }}
              onFocus={(e) => moveUnderline(e.currentTarget, "Gifts")}
              className={styles.navLink}
            >
              <RollingLabel>Gifts</RollingLabel>
            </a>

            {/* 5. About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown("About")}
              onMouseLeave={delayedCloseDropdown}
            >
              <button
                type="button"
                aria-expanded={openMenu === "About"}
                onClick={() => setOpenMenu((m) => (m === "About" ? null : "About"))}
                onMouseEnter={(e) => moveUnderline(e.currentTarget, "About")}
                onFocus={(e) => moveUnderline(e.currentTarget, "About")}
                className={styles.navLink}
              >
                <RollingLabel>About</RollingLabel>
                <ChevronDown />
              </button>
              <div
                className={`${styles.dropdown} left-0 w-[232px] ${
                  openMenu === "About" ? styles.dropdownOpen : ""
                }`}
              >
                <div className="flex flex-col gap-1">
                  {ABOUT_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.dropItem}
                      >
                        <Icon strokeWidth={1.6} />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </nav>

          {/* Book online + Log In */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.pandahub.com/book"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaSweep}
            >
              Book online
            </a>
            <a
              href="https://www.pandahub.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] px-3 py-2 text-[14px] font-normal text-panda-ink transition hover:bg-panda-panel"
            >
              <User className="h-4 w-4 text-panda-ink2" />
              <span>Log In</span>
            </a>
          </div>
        </div>

        {/* Mobile Hamburger (44px accessible target) */}
        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-panda-line text-panda-ink transition hover:bg-panda-panel md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Portaled Mobile Slide-In Navigation Sheet */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="animate-backdrop fixed inset-0 z-[100] flex justify-end bg-black/45 p-3 backdrop-blur-[2px] md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className={`${styles.sheetPanel} flex h-full w-full max-w-[360px] flex-col rounded-2xl border border-panda-line bg-white p-6 shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-6">
                <img src="/assets/pandahub-logo.svg" alt="Panda Hub" className="h-[26px] w-auto" />
                <button
                  type="button"
                  aria-label="Close navigation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-panda-line text-panda-ink hover:bg-panda-panel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col divide-y divide-panda-line overflow-y-auto">
                <div className="py-1">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="flex min-h-[54px] w-full items-center justify-between text-left text-[17px] font-medium text-panda-ink"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 text-panda-muted transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="mb-3 flex flex-col gap-1 pl-2">
                      <p className="px-2 pt-1 text-[11px] uppercase tracking-wider text-panda-muted">
                        By service
                      </p>
                      {SERVICES_BY_SERVICE.map((svc) => (
                        <a
                          key={svc.label}
                          href={svc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-[42px] items-center justify-between rounded-lg px-2 text-[14px] text-panda-ink2 hover:bg-panda-panel hover:text-panda-ink"
                        >
                          <span>{svc.label}</span>
                          <ArrowUpRight className="h-4 w-4 text-panda-muted" />
                        </a>
                      ))}
                      <p className="px-2 pt-2 text-[11px] uppercase tracking-wider text-panda-muted">
                        By vehicle
                      </p>
                      {SERVICES_BY_VEHICLE.map((svc) => (
                        <a
                          key={svc.label}
                          href={svc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex min-h-[42px] items-center justify-between rounded-lg px-2 text-[14px] text-panda-ink2 hover:bg-panda-panel hover:text-panda-ink"
                        >
                          <span>{svc.label}</span>
                          <ArrowUpRight className="h-4 w-4 text-panda-muted" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {site.navLinks
                  .filter((i) => i.label !== "Services")
                  .map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[54px] items-center justify-between text-[17px] font-medium text-panda-ink"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-panda-muted" />
                    </a>
                  ))}
              </nav>

              <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-panda-line pt-5">
                <a
                  href="https://www.pandahub.com/book"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-panda-blue px-4 text-[14px] font-medium text-white"
                >
                  Book online
                </a>
                <a
                  href="https://www.pandahub.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-panda-line2 bg-white px-4 text-[14px] font-medium text-panda-ink"
                >
                  <User className="h-4 w-4" />
                  <span>Log In</span>
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
