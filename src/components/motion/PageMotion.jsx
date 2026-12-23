"use client";

import { useEffect, useRef } from "react";

export default function PageMotion({ children }) {
  const scope = useRef(null);

  useEffect(() => {
    let disposed = false;
    let media;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed || !scope.current) return;
        gsap.registerPlugin(ScrollTrigger);
        media = gsap.matchMedia();

        media.add(
          "(prefers-reduced-motion: no-preference)",
          () => {
            const root = scope.current;

            // 1. HERO: Coordinated image-mask reveal + staggered intro copy
            const heroImg = root.querySelector("[data-hero-image]");
            const heroCopy = root.querySelectorAll("[data-hero-copy] > *");
            const heroCard = root.querySelector("[data-hero-card]");
            const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

            if (heroImg) {
              heroTl.fromTo(
                heroImg,
                { clipPath: "inset(0 16% 0 0)" },
                { clipPath: "inset(0 0% 0 0)", duration: 0.9, clearProps: "clipPath" },
                0
              );
            }
            if (heroCopy.length) {
              heroTl.fromTo(
                heroCopy,
                { y: 22, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  stagger: 0.08,
                  clearProps: "transform,opacity",
                },
                0.06
              );
            }
            if (heroCard) {
              heroTl.fromTo(
                heroCard,
                { y: 26, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  clearProps: "transform,opacity",
                },
                0.12
              );
            }

            // 2. CREATIVE NUMBER COUNT-UP (keeps real static HTML text pre-JS for SEO!)
            root.querySelectorAll("[data-count-to]").forEach((el) => {
              const target = parseFloat(el.getAttribute("data-count-to") || "0");
              const prefix = el.getAttribute("data-count-prefix") || "";
              const suffix = el.getAttribute("data-count-suffix") || "";
              const decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
              const useComma = el.getAttribute("data-count-comma") === "true";
              const obj = { val: 0 };

              gsap.to(obj, {
                val: target,
                duration: 1.05,
                ease: "power2.out",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
                onUpdate: () => {
                  const numStr = decimals > 0
                    ? obj.val.toFixed(decimals)
                    : Math.round(obj.val).toString();
                  const formatted = useComma
                    ? Number(numStr).toLocaleString("en-US", {
                        minimumFractionDigits: decimals,
                        maximumFractionDigits: decimals,
                      })
                    : numStr;
                  el.textContent = `${prefix}${formatted}${suffix}`;
                },
              });
            });

            // 3. KPI / CARD GRIDS: Staggered upward settle
            root.querySelectorAll("[data-reveal-grid]").forEach((grid) => {
              const items = grid.children;
              if (!items?.length) return;
              gsap.fromTo(
                items,
                { y: 24, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.58,
                  stagger: 0.08,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                  scrollTrigger: { trigger: grid, start: "top 85%", once: true },
                }
              );
            });

            // 4. SVG TREND ARROW DRAW-IN (left-to-right stroke sweep!)
            root.querySelectorAll("[data-draw-line]").forEach((path) => {
              try {
                const len = path.getTotalLength();
                gsap.fromTo(
                  path,
                  { strokeDasharray: len, strokeDashoffset: len },
                  {
                    strokeDashoffset: 0,
                    duration: 0.9,
                    ease: "power2.out",
                    clearProps: "strokeDasharray,strokeDashoffset",
                    scrollTrigger: { trigger: path, start: "top 88%", once: true },
                  }
                );
              } catch {}
            });

            // 5. FORECAST TRAJECTORY BARS: Vertical rise from baseline
            root.querySelectorAll("[data-bar-chart]").forEach((chart) => {
              const bars = chart.querySelectorAll("[data-bar-col]");
              if (!bars.length) return;
              gsap.fromTo(
                bars,
                { scaleY: 0, transformOrigin: "bottom center" },
                {
                  scaleY: 1,
                  duration: 0.72,
                  stagger: 0.08,
                  ease: "power3.out",
                  clearProps: "transform",
                  scrollTrigger: { trigger: chart, start: "top 84%", once: true },
                }
              );
            });

            // 6. REGIONAL MOMENTUM SEGMENT WAVE (sequential left-to-right light-up!)
            root.querySelectorAll("[data-segment-row]").forEach((row) => {
              const segs = row.children;
              if (!segs?.length) return;
              gsap.fromTo(
                segs,
                { scaleX: 0, transformOrigin: "left center" },
                {
                  scaleX: 1,
                  duration: 0.35,
                  stagger: 0.04,
                  ease: "power2.out",
                  clearProps: "transform",
                  scrollTrigger: { trigger: row, start: "top 88%", once: true },
                }
              );
            });

            // 7. HORIZONTAL SLIDE-IN PANELS (Regional Momentum & CPC Index)
            root.querySelectorAll("[data-slide-x]").forEach((panel) => {
              gsap.fromTo(
                panel,
                { x: 24, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.65,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                  scrollTrigger: { trigger: panel, start: "top 85%", once: true },
                }
              );
            });

            // 8. MASKED HEADING REVEALS (Dark Proprietary Band & FAQs)
            root.querySelectorAll("[data-mask-heading]").forEach((h) => {
              gsap.fromTo(
                h,
                { clipPath: "inset(0 0 100% 0)", y: 12 },
                {
                  clipPath: "inset(0 0 0% 0)",
                  y: 0,
                  duration: 0.65,
                  ease: "power3.out",
                  clearProps: "clipPath,transform",
                  scrollTrigger: { trigger: h, start: "top 88%", once: true },
                }
              );
            });
          },
          scope
        );
      }
    );

    return () => {
      disposed = true;
      media?.revert();
    };
  }, []);

  return (
    <div ref={scope} className="motion-page">
      {children}
    </div>
  );
}
