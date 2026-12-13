"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function MobileMenu({ children }) {
  const ref = useRef(null);
  const path = usePathname();
  useEffect(() => { if (ref.current) ref.current.open = false; }, [path]);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const sync = () => document.documentElement.classList.toggle("menu-open", d.open);
    d.addEventListener("toggle", sync);
    return () => { d.removeEventListener("toggle", sync); document.documentElement.classList.remove("menu-open"); };
  }, []);
  return <details className="mnav" ref={ref}>{children}</details>;
}
