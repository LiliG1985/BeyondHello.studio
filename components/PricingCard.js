const WHATSAPP_NUMBER = "971552537712";

export default function PricingCard({ pkg }) {
  const enquiryHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi! I'd like to enquire about the ${pkg.name} package.`
  )}`;

  return (
    <div
      className={`flex flex-col gap-4 rounded-lg border p-7 ${
        pkg.featured ? "border-pink/50 bg-pink/[0.04]" : "border-line bg-card"
      }`}
    >
      <span className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${pkg.featured ? "text-pink" : "text-muted"}`}>
        {pkg.name}{pkg.featured ? " Â· Most booked" : ""}
      </span>
      <p className="text-sm text-muted">{pkg.tagline}</p>
      <ul className="flex flex-1 flex-col gap-2 text-sm text-paper/90">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className={pkg.featured ? "text-pink" : "text-blue"}>âœ“</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted">Turnaround: {pkg.timeline}</p>
      <a
        href={enquiryHref}
        target="_blank"
        rel="noreferrer"
        className={`mt-2 rounded-md border px-5 py-3 text-center text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${
          pkg.featured
            ? "border-pink text-pink hover:bg-pink hover:text-ink"
            : "border-paper/25 text-paper hover:border-pink hover:text-pink"
        }`}
      >
        Enquire
      </a>
    </div>
  );
}
