const WHATSAPP_NUMBER = "971552537712";

export default function MaintenanceCard({ plan }) {
  const enquiryHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi! I'd like to enquire about ${plan.name}.`
  )}`;

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-line bg-card p-7">
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
        {plan.name}
      </span>
      <p className="text-sm text-muted">{plan.tagline}</p>
      <ul className="flex flex-1 flex-col gap-2 text-sm text-paper/90">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-blue">âœ“</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <a
        href={enquiryHref}
        target="_blank"
        rel="noreferrer"
        className="mt-2 rounded-md border border-paper/25 px-5 py-3 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-paper transition-colors hover:border-pink hover:text-pink"
      >
        Enquire
      </a>
    </div>
  );
}
