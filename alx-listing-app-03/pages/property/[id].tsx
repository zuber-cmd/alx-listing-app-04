import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import { PROPERTYLISTINGSAMPLE } from "@/constants";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const property =
    typeof id === "string"
      ? PROPERTYLISTINGSAMPLE.find((item) => item.name === id)
      : undefined;

  if (!property) return <p className="p-6">Property not found</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <PropertyDetail property={property} />
    </div>
  );
}
