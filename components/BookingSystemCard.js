import PackageCard from "@/components/PackageCard";

// Used for booking systems, brand packs and personal pages. Prices are no
// longer shown on the site; every card ends in an "Enquire" WhatsApp button.
export default function BookingSystemCard({ pkg, index = 0 }) {
  return (
    <PackageCard
      name={pkg.name}
      index={index}
      featured={pkg.featured}
      featuredLabel={pkg.featuredLabel}
      tagline={pkg.tagline}
      includesNote={pkg.includesNote}
      features={pkg.features}
      addOnsNote={pkg.addOnsNote}
      addOns={pkg.addOns}
      timeline={pkg.timeline}
    />
  );
}
