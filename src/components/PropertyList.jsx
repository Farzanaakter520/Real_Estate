import React from "react";
import { Link } from "react-router-dom";
import properties from "../data/properties";
import PropertyCard from "./PropertyCard";

export default function PropertyList() {
  return (
    <section className="p-10 grid md:grid-cols-3 gap-8">
      {properties.map((p) => (
        <PropertyCard
          key={p.id}
          id={p.id}
          title={p.title}
          price={p.price}
          image={p.image}
        />
      ))}
    </section>
  );
}
