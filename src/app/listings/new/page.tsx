"use client";

import { useState } from "react";

export default function NewListingPage() {
  const [title, setTitle] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [price, setPrice] = useState("");
  const [city, setCity] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        New Property Listing
      </h1>

      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();

          const res = await fetch("/api/create", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              title,
              propertyType,
              price,
              city,
              ownerName,
              ownerEmail,
              imageUrl,
            }),
          });

          const data = await res.json();

          alert("Listing saved successfully!");
          console.log(data);
        }}
      >
        <input
          type="text"
          placeholder="Property Title"
          className="w-full border rounded p-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Property Type"
          className="w-full border rounded p-3"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          className="w-full border rounded p-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="City"
          className="w-full border rounded p-3"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Owner Name"
          className="w-full border rounded p-3"
          value={ownerName}
          onChange={(e) => setOwnerName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Owner Email"
          className="w-full border rounded p-3"
          value={ownerEmail}
          onChange={(e) => setOwnerEmail(e.target.value)}
        />
        <input
  type="text"
  placeholder="Image URL"
  className="w-full border rounded p-3"
  value={imageUrl}
  onChange={(e) => setImageUrl(e.target.value)}
/>

        <button
          type="submit"
          className="bg-orange-500 text-white px-6 py-3 rounded"
        >
          Save Listing
        </button>
      </form>
    </div>
  );
}