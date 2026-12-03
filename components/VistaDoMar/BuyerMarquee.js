"use client";

import { useEffect, useRef } from "react";

const PARTS = [
  "4 BHK + staff quarter - one residence per floor",
  "3 residences available - from Rs 8.75 Cr",
  "All-inclusive. Stamp duty and registration extra.",
  "Ekaya Spaces - building in Bangalore and Goa since 2014.",
];

function MarqueeLine({ parts }) {
  return (
    <span className="px-6 py-3 whitespace-nowrap">
      {parts.map((part, index) => (
        <span key={part}>
          {index > 0 && (
            <span className="mx-4 text-white/70" aria-hidden="true">
              |
            </span>
          )}
          {part}
        </span>
      ))}
    </span>
  );
}

function MarqueeHalf({ hidden, parts }) {
  return (
    <div className="flex shrink-0" aria-hidden={hidden || undefined}>
      {Array.from({ length: 4 }).map((_, index) => (
        <MarqueeLine key={index} parts={parts} />
      ))}
    </div>
  );
}

export default function BuyerMarquee({ parts = PARTS }) {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    const nav = document.querySelector("nav");
    if (!bar || !nav) return;

    const syncTop = () => {
      bar.style.top = `${nav.getBoundingClientRect().height}px`;
    };

    syncTop();
    window.addEventListener("resize", syncTop);
    return () => window.removeEventListener("resize", syncTop);
  }, []);

  return (
    <div
      ref={barRef}
      className="ekaya-marquee sticky top-[72px] z-40 overflow-hidden border-y border-white/20 text-white"
      style={{
        backdropFilter: "blur(16px) saturate(1.2)",
        WebkitBackdropFilter: "blur(16px) saturate(1.2)",
      }}
    >
      <div className="ekaya-marquee-track poppins-light text-[15px] lg:text-[16px]">
        <MarqueeHalf parts={parts} />
        <MarqueeHalf parts={parts} hidden />
      </div>
    </div>
  );
}
