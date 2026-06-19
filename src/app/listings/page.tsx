import { prisma } from "@/lib/db/prisma";
import Link from "next/link";
import DeleteButton from "./DeleteButton";

export default async function ListingsPage({
searchParams,
}: {
searchParams: Promise<{ search?: string }>;
}) {
const params = await searchParams;
const search = params.search || "";

const listings = await prisma.listing.findMany({
where: search
? {
OR: [
{
title: {
contains: search,
},
},
{
city: {
contains: search,
},
},
],
}
: undefined,


orderBy: {
  createdAt: "desc",
},


});

if (listings.length === 0) {
return ( <div className="max-w-6xl mx-auto p-6"> <h1 className="text-3xl font-bold mb-6">
Property Listings </h1>

```
    <p className="text-gray-500">
      No listings found. Create your first listing.
    </p>
  </div>
);


}

return ( <div className="max-w-6xl mx-auto p-6"> <h1 className="text-3xl font-bold mb-6">
Property Listings </h1>


<div className="grid grid-cols-4 gap-4 mb-6">
    <div className="bg-blue-100 p-4 rounded">
      <h2 className="font-bold">Listings</h2>
      <p className="text-2xl">{listings.length}</p>
    </div>

    <div className="bg-green-100 p-4 rounded">
      <h2 className="font-bold">Cities</h2>
      <p className="text-2xl">
        {new Set(listings.map((l) => l.city)).size}
      </p>
    </div>

    <div className="bg-yellow-100 p-4 rounded">
      <h2 className="font-bold">Owners</h2>
      <p className="text-2xl">
        {new Set(listings.map((l) => l.ownerName)).size}
      </p>
    </div>
  </div>
  <div className="bg-purple-100 p-4 rounded">
  <h2 className="font-bold">Avg Price</h2>
  <p className="text-2xl">
    ₹
    {Math.round(
      listings.reduce((sum, l) => sum + l.price, 0) /
        listings.length
    ).toLocaleString()}
  </p>
</div>

  <form className="mb-6">
    <input
      type="text"
      name="search"
      defaultValue={search}
      placeholder="Search by title or city..."
      className="w-full border rounded p-3"
    />
  </form>

  <table className="w-full border">
    <thead>
      <tr className="border-b">
        <th className="p-3 text-left">Title</th>
        <th className="p-3 text-left">Type</th>
        <th className="p-3 text-left">Price</th>
        <th className="p-3 text-left">City</th>
        <th className="p-3 text-left">Owner</th>
        <th className="p-3 text-left">Actions</th>
      </tr>
    </thead>

    <tbody>
      {listings.map((listing) => (
        <tr key={listing.id} className="border-b">
          <td className="p-3">{listing.title}</td>
          <td className="p-3">{listing.propertyType}</td>
          <td className="p-3">₹{listing.price}</td>
          <td className="p-3">{listing.city}</td>
          <td className="p-3">{listing.ownerName}</td>

          <td className="p-3 flex gap-2">
            <a
              href={`/listings/edit/${listing.id}`}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Edit
            </a>

            <DeleteButton id={listing.id} />
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>


);
}
