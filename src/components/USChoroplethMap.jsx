"use client";

import { useEffect, useState, useRef } from "react";
import { US_STATES_DATA } from "@/content/report.mjs";

const STATE_BY_CODE = Object.fromEntries(US_STATES_DATA.map((s) => [s.code, s]));

export default function USChoroplethMap({ onSelectState }) {
  const [svgMarkup, setSvgMarkup] = useState("");
  const [hovered, setHovered] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    fetch("/assets/us-choropleth.svg")
      .then((r) => r.text())
      .then((txt) => setSvgMarkup(txt))
      .catch(() => {});
  }, []);

  function extractCode(target) {
    if (!target || target.tagName?.toLowerCase() !== "path") return null;
    const raw = (target.getAttribute("id") || target.getAttribute("class") || "").toUpperCase();
    const match = raw.match(/\b([A-Z]{2})\b/);
    if (match && STATE_BY_CODE[match[1]]) return match[1];
    return null;
  }

  function handleMouseMove(e) {
    const code = extractCode(e.target);
    if (!code) {
      setHovered(null);
      return;
    }
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setMousePos({
        x: Math.min(Math.max(e.clientX - rect.left + 14, 12), rect.width - 210),
        y: Math.max(e.clientY - rect.top - 78, 8),
      });
    }
    setHovered(STATE_BY_CODE[code]);
  }

  function handleClick(e) {
    const code = extractCode(e.target);
    if (code && STATE_BY_CODE[code] && onSelectState) {
      onSelectState(STATE_BY_CODE[code].state);
    }
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(null)}
      onClick={handleClick}
      className="relative w-full select-none"
    >
      {svgMarkup ? (
        <div
          className="us-map-svg w-full"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      ) : (
        <div className="flex h-64 items-center justify-center rounded-xl bg-panda-panel text-xs text-panda-muted">
          Loading 51-state US choropleth map...
        </div>
      )}

      {hovered && (
        <div
          style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
          className="pointer-events-none absolute z-30 w-52 rounded-xl border border-white/10 bg-panda-ink px-3.5 py-2.5 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-medium text-white">
              #{String(hovered.rank).padStart(2, "0")} {hovered.state}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider ${
                hovered.status === "Expansion"
                  ? "bg-panda-amber50 text-panda-amberInk"
                  : "bg-panda-greenTint text-panda-green"
              }`}
            >
              {hovered.status}
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between font-mono text-[11px] text-white/80">
            <span>{hovered.listings.toLocaleString()} GBP listings</span>
            <span className="text-panda-blue">{hovered.share}% US</span>
          </div>
          <p className="mt-1 text-[10px] text-white/55">Click state to filter table below</p>
        </div>
      )}
    </div>
  );
}
