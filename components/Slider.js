"use client";
import { useRef, useEffect } from "react";

// Horizontal swipe row with centered arrow buttons. Children are the cards.
// When the row first scrolls into view it nudges itself a little and returns, so people see there is more.
export default function Slider({ children, className = "" }) {
  const ref = useRef(null);
  const go = (d) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : 340;
    el.scrollBy({ left: d * step, behavior: "smooth" });
  };
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t1, t2;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      if (el.scrollWidth <= el.clientWidth + 8 || el.scrollLeft > 0) return;
      t1 = setTimeout(() => {
        el.style.scrollSnapType = "none";
        el.scrollTo({ left: 90, behavior: "smooth" });
        t2 = setTimeout(() => {
          el.scrollTo({ left: 0, behavior: "smooth" });
          setTimeout(() => { el.style.scrollSnapType = ""; }, 600);
        }, 900);
      }, 500);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t1); clearTimeout(t2); };
  }, []);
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
