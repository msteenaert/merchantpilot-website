import Link from "next/link";

const PARTNERS = [
  ["Marketing Storm", "/agencies/storm.png"],
  ["MediaGrow", "/agencies/mediagrow.png"],
  ["Pinscale", "/agencies/ps.png"],
  ["Ecomflows", "/agencies/ecomflows.png"],
];

// Row of partner logos in equal tiles. Scrolls slowly on its own; stays still for people who prefer less motion.
export default function PartnerStrip({ locale, title, inHero }) {
  const set = (keyPrefix, hidden) => PARTNERS.concat(PARTNERS).map(([name, src], i) => (
    <Link key={keyPrefix + i} href={`/${locale}/ad-partners`} className="ps-t" aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined}>
      <img src={src} alt={hidden ? "" : name} loading="lazy" />
    </Link>
  ));
  if (inHero) {
    return (
      <div className="ps-h">
        <p className="ps-l">{title}</p>
        <div className="ps" role="region" aria-label={title}>
          <div className="ps-tr">
            <div className="ps-g">{set("a", false)}</div>
            <div className="ps-g ps-dup">{set("b", true)}</div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <section>
      <div className="w">
        <div className="head c"><h2>{title}</h2></div>
        <div className="ps" role="region" aria-label={title}>
          <div className="ps-tr">
            <div className="ps-g">{set("a", false)}</div>
            <div className="ps-g ps-dup">{set("b", true)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
