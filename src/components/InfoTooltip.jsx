"use client";

import { useState, useRef, useEffect } from "react";
import { Info } from "lucide-react";

export default function InfoTooltip({ title, body }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={`Info: ${title}`}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
          open ? "text-panda-blueInk bg-panda-blue50" : "text-panda-muted hover:text-panda-blueInk"
        }`}
      >
        <Info className="h-3.5 w-3.5" />
      </button>

      {open && (
        <div
          role="tooltip"
          className="animate-tooltip absolute right-0 top-7 z-40 w-64 rounded-xl border border-white/10 bg-panda-ink p-3.5 text-left shadow-2xl"
        >
          {/* Upward floating pointer caret */}
          <div className="absolute -top-1.5 right-2 h-3 w-3 rotate-45 border-l border-t border-white/10 bg-panda-ink" />
          <p className="relative text-[12px] font-medium leading-[1.35] text-panda-blue">
            {title}
          </p>
          <p className="relative mt-1.5 text-[11.5px] leading-[1.5] text-white/85">
            {body}
          </p>
        </div>
      )}
    </div>
  );
}
