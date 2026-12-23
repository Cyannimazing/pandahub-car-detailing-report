"use client";

import { useState } from "react";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { NAV_LINKS } from "@/data/reportData";

export default function Header() {
  const [showBanner, setShowBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-panda-line bg-white">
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
              <span className="text-[12.5px] font-medium text-panda-ink">
                Panda Hub app
              </span>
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
              className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-md text-panda-muted hover:bg-panda-panel hover:text-panda-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-0">
        <a
          href="https://www.pandahub.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center"
          aria-label="Panda Hub Home"
        >
          <img
            src="/assets/pandahub-logo.svg"
            alt="Panda Hub"
            className="h-[26px] w-auto sm:h-[28px]"
          />
        </a>

        {/* Desktop & Tablet Nav Links */}
        <nav className="hidden items-center gap-6 md:flex lg:gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[14px] font-normal text-panda-ink transition hover:text-panda-blueInk"
            >
              <span>{item.label}</span>
              {item.hasChevron && <ChevronDown className="h-3.5 w-3.5 text-panda-muted" />}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://www.pandahub.com/book"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[10px] bg-panda-blue px-4 py-2 text-[14px] font-medium text-white shadow-sm transition hover:bg-panda-blueInk"
          >
            Book online
          </a>
          <a
            href="https://www.pandahub.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-[14px] font-normal text-panda-ink transition hover:bg-panda-panel"
          >
            <User className="h-4 w-4 text-panda-ink2" />
            <span>Log In</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-panda-line text-panda-ink md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-panda-line bg-white px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[14px] font-medium text-panda-ink hover:bg-panda-panel"
              >
                <span>{item.label}</span>
                {item.hasChevron && <ChevronDown className="h-4 w-4 text-panda-muted" />}
              </a>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-panda-line pt-3">
            <a
              href="https://www.pandahub.com/book"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-[10px] bg-panda-blue px-4 py-2.5 text-[14px] font-medium text-white"
            >
              Book online
            </a>
            <a
              href="https://www.pandahub.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-panda-line2 bg-white px-4 py-2.5 text-[14px] font-medium text-panda-ink"
            >
              <User className="h-4 w-4" />
              <span>Log In</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
