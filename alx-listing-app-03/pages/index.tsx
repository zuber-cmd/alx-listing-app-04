import Layout from "../components/layout/Layout";
import Pill from "../components/Pill";
import { PROPERTYLISTINGSAMPLE } from "../constants"; // ✅ correct import
import { PropertyProps } from "../interfaces";

export default function Home() {
  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Available Properties</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROPERTYLISTINGSAMPLE.map((property: PropertyProps) => (
            <div
              key={property.name}
              className="rounded-2xl shadow-md overflow-hidden border p-4 bg-white"
            >
              <img
                src={property.image}
                alt={property.name}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <h2 className="text-xl font-semibold">{property.name}</h2>
              <p className="text-gray-600">
                {property.address.city}, {property.address.country}
              </p>
              <p className="text-gray-800 font-medium mt-2">
                ${property.pricePerNight}/night
              </p>
              <p className="text-yellow-500 mt-1">⭐ {property.rating}</p>

              {/* Example usage of Pill component for categories */}
              <div className="flex flex-wrap gap-2 mt-3">
                {property.category.map((cat) => (
                  <Pill key={cat} label={cat} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
