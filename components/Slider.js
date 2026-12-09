"use client";
import { useRef } from "react";

// Horizontal swipe row with arrow buttons. Children are the cards.
export default function Slider({ children, className = "" }) {
  const ref = useRef(null);
  const go = (d) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : 340;
    el.scrollBy({ left: d * step, behavior: "smooth" });
  };
  return (
    <div className="sl">
      <div className={"sl-t " + className} ref={ref}>{children}</div>
      <div className="sl-b">
        <button type="button" aria-label="Vorige" onClick={() => go(-1)}>←</button>
        <button type="button" aria-label="Volgende" onClick={() => go(1)}>→</button>
      </div>
    </div>
  );
}
