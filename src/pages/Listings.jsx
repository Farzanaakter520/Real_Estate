import React from "react";
import PropertyList from "../components/PropertyList";

export default function Listings() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white py-12 text-center">
        <h1 className="text-4xl font-bold">Available Properties</h1>
        <p className="mt-2 text-lg">
          Browse through our latest listings and find your dream home.
        </p>
      </header>

      {/* Property List */}
      <main className="max-w-7xl mx-auto py-10 px-6">
        <PropertyList />
      </main>
    </div>
  );
}
