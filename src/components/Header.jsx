"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ArrowUpRight, ChevronDown, Menu, User, X } from "lucide-react";
import { site } from "@/content/site.mjs";
import styles from "./Header.module.css";

const SERVICE_MENU = [
  { label: "Mobile Car Detailing", href: "https://www.pandahub.com/services/mobile-car-detailing" },
  { label: "Interior Car Detailing", href: "https://www.pandahub.com/services/interior-car-detailing" },
  { label: "Exterior Car Detailing", href: "https://www.pandahub.com/services/exterior-car-detailing" },
  { label: "Fleet & Dealerships", href: "https://www.pandahub.com/fleet" },
];

export default function Header() {
  const [showBanner, setShowBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mounted, setMounted] = useState(false);

  const navRef = useRef(null);
  const highlightRef = useRef(null);
  const serviceAreaRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleOutside(e) {
      if (!serviceAreaRef.current?.contains(e.target)) {
        setServicesDropdown(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") {
        setServicesDropdown(false);
        setMobileMenuOpen(false);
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

  function moveHighlight(el, id) {
    if (!el || !navRef.current || !highlightRef.current) return;
    const box = el.getBoundingClientRect();
    const parent = navRef.current.getBoundingClientRect();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHoveredNav(id);
    gsap.to(highlightRef.current, {
      x: box.left - parent.left,
      y: box.top - parent.top,
      width: box.width,
      height: box.height,
      opacity: 1,
      duration: reduced ? 0 : 0.32,
      ease: "power3.out",
      overwrite: true,
    });
  }

  function clearHighlight() {
    setHoveredNav(null);
    if (!highlightRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(highlightRef.current, {
      opacity: 0,
      duration: reduced ? 0 : 0.22,
      ease: "power2.out",
      overwrite: true,
    });
  }

  useLayoutEffect(() => {
    return () => {
      if (highlightRef.current) gsap.killTweensOf(highlightRef.current);
    };
  }, []);

  function openDropdown() {
    clearTimeout(closeTimerRef.current);
    setServicesDropdown(true);
  }

  function delayedCloseDropdown() {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setServicesDropdown(false), 160);
  }

  const RollingLabel = ({ children }) => (
    <span className={styles.menuLabel}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );

  return (
    <header className="relative z-40 w-full border-b border-panda-line bg-white">
      {/* Top App Announcement Banner (exact live pandahub.com chrome) */}
      {showBanner && (
        <div className="border-b border-panda-line bg-[#F8FAFC]">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-2 sm:px-6 lg:px-0">
            <div className="flex flex-1 items-center justify-center gap-2.5 sm:gap-3">
              <img
                src="/assets/panda-app-icon.png"
                alt="Panda Hub App"
                className="h-6 w-6 rounded-md object-cover shadow-sm"
              />
              <span className="text-[12.5px] font-medium text-panda-ink">Panda Hub app</span>
              <span className="hidden text-[12.5px] text-panda-ink2 sm:inline">
                The better way to book
              </span>
              <a
                href="https://www.pandahub.com/app"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-panda-line2 bg-white px-3 py-1 text-[11.5px] font-medium text-panda-ink transition hover:border-panda-blue hover:text-panda-blueInk"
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

      {/* Main Navigation Bar with GSAP Sliding Highlight & Rolling Labels */}
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-0">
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

        {/* Animated Nav Rail */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          onMouseLeave={clearHighlight}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) clearHighlight();
          }}
          className={`hidden md:flex ${styles.navRail}`}
        >
          <span ref={highlightRef} className={styles.navHighlight} aria-hidden="true" />

          {site.navLinks.map((item) => {
            if (item.label === "Services") {
              return (
                <div
                  key={item.label}
                  ref={serviceAreaRef}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={delayedCloseDropdown}
                >
                  <button
                    type="button"
                    aria-expanded={servicesDropdown}
                    aria-controls="pandahub-services-dropdown"
                    onClick={() => setServicesDropdown((v) => !v)}
                    onMouseEnter={(e) => moveHighlight(e.currentTarget, item.label)}
                    onFocus={(e) => moveHighlight(e.currentTarget, item.label)}
                    className={`${styles.navLink} ${
                      hoveredNav === item.label ? styles.highlighted : ""
                    }`}
                  >
                    <RollingLabel>{item.label}</RollingLabel>
                    <ChevronDown />
                  </button>

                  <div
                    id="pandahub-services-dropdown"
                    className={`${styles.dropdown} ${servicesDropdown ? styles.dropdownOpen : ""}`}
                  >
                    <p className="px-3 pb-2 pt-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-panda-muted">
                      Explore Panda Hub Services
                    </p>
                    {SERVICE_MENU.map((svc) => (
                      <a
                        key={svc.label}
                        href={svc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.serviceItem}
                      >
                        <span>{svc.label}</span>
                        <ArrowUpRight />
                      </a>
                    ))}
                    <a
                      href="https://www.pandahub.com/services"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.serviceItem} mt-1 border-t border-panda-line pt-2.5 text-[12.5px] text-panda-blueInk`}
                    >
                      <span>View all detailing packages</span>
                      <ArrowUpRight />
                    </a>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={(e) => moveHighlight(e.currentTarget, item.label)}
                onFocus={(e) => moveHighlight(e.currentTarget, item.label)}
                className={`${styles.navLink} ${
                  hoveredNav === item.label ? styles.highlighted : ""
                }`}
              >
                <RollingLabel>{item.label}</RollingLabel>
                {item.hasChevron && <ChevronDown />}
              </a>
            );
          })}
        </nav>

        {/* Right Actions with Signature Rising-Fill CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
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
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] px-3 py-2 text-[13.5px] font-medium text-panda-ink transition hover:bg-panda-panel"
          >
            <User className="h-4 w-4 text-panda-ink2" />
            <span>Log In</span>
          </a>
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
            className="fixed inset-0 z-[100] flex justify-end bg-black/45 p-3 backdrop-blur-[2px] md:hidden"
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
                {site.navLinks.map((item) => {
                  if (item.label === "Services") {
                    return (
                      <div key={item.label} className="py-1">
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
                          <div className="mb-2 flex flex-col gap-1 pl-3">
                            {SERVICE_MENU.map((svc) => (
                              <a
                                key={svc.label}
                                href={svc.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-[44px] items-center justify-between rounded-lg px-2 text-[14px] text-panda-ink2 hover:bg-panda-panel hover:text-panda-ink"
                              >
                                <span>{svc.label}</span>
                                <ArrowUpRight className="h-4 w-4 text-panda-muted" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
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
                  );
                })}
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
