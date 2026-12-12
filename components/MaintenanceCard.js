import PackageCard from "@/components/PackageCard";

export default function MaintenanceCard({ plan, index = 0 }) {
  return (
    <PackageCard
      name={plan.name}
      index={index}
      tagline={plan.tagline}
      features={plan.features}
    />
  );
}
