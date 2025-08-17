import React from "react";
import { PropertyProps } from "@/interfaces";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="container mx-auto px-4 py-6 lg:flex lg:gap-8">
      <div className="flex-1">
        <h1 className="text-3xl font-bold">{property.name}</h1>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
          <div>{property.rating} ⭐</div>
          <div>
            {property.address.city}, {property.address.country}
          </div>
        </div>
        {/* Simplified image grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <img src={property.images[0] || property.image} alt={property.name} className="w-full h-72 object-cover rounded" />
          <div className="grid grid-cols-2 gap-2">
            {property.images.slice(1, 5).map((src, i) => (
              <img key={i} src={src} alt={`${property.name} ${i}`} className="w-full h-32 object-cover rounded" />
            ))}
          </div>
        </div>
        <div className="mt-6">
          <h2 className="text-xl font-semibold">Description</h2>
          <p>{property.description}</p>
        </div>
        <div className="mt-4">
          <h2 className="text-xl font-semibold">What this place offers</h2>
          <ul className="flex flex-wrap gap-2 mt-2">
            {property.category.map((amenity) => (
              <li key={amenity} className="bg-gray-200 px-3 py-1 rounded">
                {amenity}
              </li>
            ))}
          </ul>
        </div>
        <ReviewSection reviews={property.reviews} />
      </div>
      <div className="mt-8 lg:mt-0 lg:w-[350px] flex-shrink-0">
        <div className="sticky top-24">
          <BookingSection price={property.pricePerNight} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
