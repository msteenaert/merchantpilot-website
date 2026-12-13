export default function HeroBadge({ locale }) {
  const nl = locale === "nl";
  return (
    <span className="hb">
      <i></i>
      <span>{nl ? <>Meer dan <b>8 jaar ervaring</b> in Google-diensten</> : <><b>8+ years</b> of Google experience</>}</span>
    </span>
  );
}
