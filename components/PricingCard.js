import PackageCard from "@/components/PackageCard";

export default function PricingCard({ pkg, index = 0 }) {
  return (
    <PackageCard
      name={pkg.name}
      index={index}
      featured={pkg.featured}
      featuredLabel="Most booked"
      tagline={pkg.tagline}
      bestFor={pkg.bestFor}
      features={pkg.features}
      timeline={pkg.timeline}
      enquiryText={`Hi! I'd like to enquire about the ${pkg.name} package.`}
    />
  );
}
