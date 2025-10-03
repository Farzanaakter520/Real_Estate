import React, { useState } from "react";
import { useParams } from "react-router-dom";
import properties from "../data/properties";

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === parseInt(id));
  const [favorite, setFavorite] = useState(false);
  const [rating, setRating] = useState(0);

  if (!property)
    return <h2 className="text-center mt-10 text-red-500">Property not found!</h2>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-80 object-cover rounded-lg"
      />
      <h1 className="text-3xl font-bold mt-4">{property.title}</h1>
      <p className="text-xl font-semibold text-gray-700">${property.price}</p>
      <div className="flex space-x-6 mt-3 text-gray-600">
        <p>Bedrooms: {property.bedrooms}</p>
        <p>Bathrooms: {property.bathrooms}</p>
        <p>Area: {property.area} sq.ft</p>
        <p>Location: {property.location}</p>
      </div>
      <p className="mt-4 text-gray-700">{property.description}</p>

      <div className="flex items-center space-x-6 mt-6">
        <button
          onClick={() => setFavorite(!favorite)}
          className={`px-4 py-2 rounded ${
            favorite ? "bg-red-600 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          {favorite ? "❤️ Favorited" : "♡ Add to Favorites"}
        </button>

        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`cursor-pointer text-2xl ${
                rating >= star ? "text-yellow-400" : "text-gray-300"
              }`}
              onClick={() => setRating(star)}
            >
              ★
            </span>
          ))}
          <span className="ml-2 text-gray-600">{rating} / 5</span>
        </div>
      </div>

      <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Contact Agent
      </button>
    </div>
  );
}
