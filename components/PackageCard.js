// Shared look for every package card on the site (website packages, booking
// systems, brand packs, personal pages and care plans). Prices were taken
// off the cards, so the package name is now the headline and every card ends
// in the same full-width "Enquire" button, pinned to the bottom so cards in
// a row line up neatly.
const WHATSAPP_NUMBER = "971552537712";

const MAX_VISIBLE = 7;

function Feature({ text, tick }) {
  return (
    <li className="flex gap-2.5">
      <span className={`mt-0.5 shrink-0 ${tick}`}>✓</span>
      <span>{text}</span>
    </li>
  );
}

const ACCENTS = [
  { bar: "from-blue via-violet to-pink", text: "text-blue", glow: "from-blue to-violet" },
  { bar: "from-pink via-yellow to-violet", text: "text-pink", glow: "from-pink to-yellow" },
  { bar: "from-violet via-blue to-yellow", text: "text-violet", glow: "from-violet to-blue" },
];

export default function PackageCard({
  name,
  index = 0,
  featured = false,
  featuredLabel,
  tagline,
  bestFor,
  includesNote,
  features = [],
  addOnsNote,
  addOns = [],
  timeline,
  enquiryText,
}) {
  const accent = featured ? ACCENTS[1] : ACCENTS[index % ACCENTS.length];
  const tick = featured ? "text-pink" : accent.text;
  const shown = features.slice(0, MAX_VISIBLE);
  const hidden = features.slice(MAX_VISIBLE);
  const enquiryHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    enquiryText || `Hi! I'd like to enquire about ${name}.`
  )}`;

  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? "border-pink/60 bg-gradient-to-b from-pink/[0.09] via-card to-card shadow-[0_0_45px_-12px_rgba(255,47,126,0.45)]"
          : "border-line bg-card hover:border-paper/25"
      }`}
    >
      <div className={`h-1 w-full bg-gradient-to-r ${accent.bar}`} />
      <div
        aria-hidden="true"
        className={`glow-blob pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gradient-to-br opacity-[0.12] transition-opacity duration-300 group-hover:opacity-25 ${accent.glow}`}
      />

      <div className="relative flex flex-1 flex-col gap-5 p-7">
        <div className="flex h-6 items-center justify-between gap-3">
          <span className="font-display text-sm font-bold tracking-[0.2em] text-paper/30">
            {String(index + 1).padStart(2, "0")}
          </span>
          {featured && (
            <span className="rounded-full bg-pink px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
              {featuredLabel || "Most popular"}
            </span>
          )}
        </div>

        <div>
          <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-paper">
            {name}
          </h3>
          {tagline && <p className="mt-3 text-sm leading-relaxed text-muted">{tagline}</p>}
          {bestFor && (
            <p className="mt-3 text-xs leading-relaxed text-paper/60">
              <span className="font-semibold text-paper/80">Best for:</span> {bestFor}
            </p>
          )}
        </div>

        {features.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-line/70 pt-5">
            {includesNote && <p className="text-xs font-semibold text-paper/80">{includesNote}</p>}
            <ul className="flex flex-col gap-2.5 text-sm text-paper/90">
              {shown.map((f) => (
                <Feature key={f} text={f} tick={tick} />
              ))}
            </ul>
            {hidden.length > 0 && (
              // Long lists are trimmed so cards in a row stay a similar
              // height; the rest open in place, no JavaScript needed.
              <details className="group/more">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-semibold text-paper/70 transition-colors hover:text-pink [&::-webkit-details-marker]:hidden">
                  <span className="group-open/more:hidden">+ {hidden.length} more features</span>
                  <span className="hidden group-open/more:inline">Show fewer</span>
                </summary>
                <ul className="mt-2.5 flex flex-col gap-2.5 text-sm text-paper/90">
                  {hidden.map((f) => (
                    <Feature key={f} text={f} tick={tick} />
                  ))}
                </ul>
              </details>
            )}
          </div>
        )}

        {features.length === 0 && addOns.length === 0 && (
          <div className="rounded-lg border border-line/70 bg-paper/[0.03] p-5">
            <p className="text-sm font-semibold text-paper">Built entirely around you</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              No fixed checklist. We map out exactly what your business needs on a free call,
              then build it to fit.
            </p>
          </div>
        )}

        {addOns.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-line/70 pt-5">
            {addOnsNote && <p className="text-xs font-semibold text-paper/60">{addOnsNote}</p>}
            <ul className="flex flex-col gap-2 text-sm text-muted">
              {addOns.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <span className="shrink-0 text-muted">+</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-4 pt-2">
          {timeline && (
            <p className="flex gap-2 text-xs leading-relaxed text-muted">
              <span className={`mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full ${featured ? "bg-pink" : "bg-paper/40"}`} />
              <span>
                <span className="font-semibold text-paper/70">Turnaround:</span> {timeline}
              </span>
            </p>
          )}
          <a
            href={enquiryHref}
            target="_blank"
            rel="noreferrer"
            className={`rounded-md px-5 py-3.5 text-center text-[11px] font-bold uppercase tracking-[0.2em] transition-colors ${
              featured
                ? "bg-pink text-ink hover:bg-paper"
                : "border border-paper/25 text-paper hover:border-pink hover:bg-pink hover:text-ink"
            }`}
          >
            Enquire →
          </a>
        </div>
      </div>
    </div>
  );
}
