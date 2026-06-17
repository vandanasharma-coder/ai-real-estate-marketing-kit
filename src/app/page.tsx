"use client";

import { useState } from "react";

export default function NewListingPage() {
  const [form, setForm] = useState({
    title: "",
    propertyType: "",
    price: "",
    city: "",
    ownerName: "",
    ownerEmail: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/listings/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Listing saved successfully!");
      setForm({
        title: "",
        propertyType: "",
        price: "",
        city: "",
        ownerName: "",
        ownerEmail: "",
      });
    } else {
      alert("Failed to save listing");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        New Property Listing
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          placeholder="Property Title"
          className="w-full border rounded p-3"
        />

        <input
          value={form.propertyType}
          onChange={(e) =>
            setForm({ ...form, propertyType: e.target.value })
          }
          placeholder="Property Type"
          className="w-full border rounded p-3"
        />

        <input
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
          placeholder="Price"
          className="w-full border rounded p-3"
        />

        <input
          value={form.city}
          onChange={(e) =>
            setForm({ ...form, city: e.target.value })
          }
          placeholder="City"
          className="w-full border rounded p-3"
        />

        <input
          value={form.ownerName}
          onChange={(e) =>
            setForm({ ...form, ownerName: e.target.value })
          }
          placeholder="Owner Name"
          className="w-full border rounded p-3"
        />

        <input
          value={form.ownerEmail}
          onChange={(e) =>
            setForm({ ...form, ownerEmail: e.target.value })
          }
          placeholder="Owner Email"
          className="w-full border rounded p-3"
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