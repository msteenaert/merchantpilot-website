"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LangMenu({ locale }) {
  const ref = useRef(null);
  const path = usePathname() || `/${locale}`;
  const rest = path.replace(/^\/(en|nl)/, "") || "";
  useEffect(() => { if (ref.current) ref.current.open = false; }, [path]);
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) ref.current.open = false; };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  const flag = (l) => (l === "nl" ? "🇳🇱" : "🇬🇧");
  return (
    <details className="lm" ref={ref}>
      <summary aria-label="Language"><span aria-hidden="true">{flag(locale)}</span><svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" /></svg></summary>
      <div className="lm-p">
        <Link href={`/nl${rest}`} className={locale === "nl" ? "on" : ""}><span aria-hidden="true">🇳🇱</span> Nederlands</Link>
        <Link href={`/en${rest}`} className={locale === "en" ? "on" : ""}><span aria-hidden="true">🇬🇧</span> English</Link>
      </div>
    </details>
  );
}
