export default function HeroBadge({ locale }) {
  const nl = locale === "nl";
  return (
    <span className="hb">
      <i></i>
      <span>{nl ? <><b>8+ jaar</b> ervaring met Google</> : <><b>8+ years</b> of Google experience</>}</span>
    </span>
  );
}
