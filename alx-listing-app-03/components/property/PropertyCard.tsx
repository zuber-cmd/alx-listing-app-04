import React from "react";

type Property = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

type Props = {
  property: Property;
};

export default function PropertyCard({ property }: Props) {
  return (
    <div className="border rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-48 object-cover rounded-md"
      />
      <h2 className="text-xl font-semibold mt-2">{property.title}</h2>
      <p className="text-gray-600">{property.description}</p>
      <p className="text-green-600 font-bold mt-2">${property.price}</p>
    </div>
  );
}
