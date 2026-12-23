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

            // 1. HERO: Coordinated image-mask reveal + staggered intro copy (matches Holistic Work THEME.md)
            const heroImg = root.querySelector("[data-hero-image]");
            const heroCopy = root.querySelectorAll("[data-hero-copy] > *");
            const heroCard = root.querySelector("[data-hero-card]");
            const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

            if (heroImg) {
              heroTl.fromTo(
                heroImg,
                { clipPath: "inset(0 18% 0 0)" },
                { clipPath: "inset(0 0% 0 0)", duration: 0.9, clearProps: "clipPath" },
                0
              );
            }
            if (heroCopy.length) {
              heroTl.fromTo(
                heroCopy,
                { y: 24, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  stagger: 0.08,
                  clearProps: "transform,opacity",
                },
                0.08
              );
            }
            if (heroCard) {
              heroTl.fromTo(
                heroCard,
                { y: 28, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  clearProps: "transform,opacity",
                },
                0.14
              );
            }

            // 2. SECTION-SPECIFIC CHOREOGRAPHY: KPI / Card Grids (staggered upward settle)
            root.querySelectorAll("[data-reveal-grid]").forEach((grid) => {
              const items = grid.children;
              if (!items?.length) return;
              gsap.fromTo(
                items,
                { y: 26, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  stagger: 0.09,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                  scrollTrigger: { trigger: grid, start: "top 84%", once: true },
                }
              );
            });

            // 3. FORECAST TRAJECTORY BARS: Vertical bar rise from baseline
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
                  scrollTrigger: { trigger: chart, start: "top 82%", once: true },
                }
              );
            });

            // 4. HORIZONTAL SLIDE-IN PANELS (Regional Momentum & CPC Index)
            root.querySelectorAll("[data-slide-x]").forEach((panel) => {
              gsap.fromTo(
                panel,
                { x: 26, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.65,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                  scrollTrigger: { trigger: panel, start: "top 84%", once: true },
                }
              );
            });

            // 5. MASKED HEADING REVEALS (Dark Proprietary Band & FAQs — matches Contact mask in THEME.md)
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
                  scrollTrigger: { trigger: h, start: "top 86%", once: true },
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
