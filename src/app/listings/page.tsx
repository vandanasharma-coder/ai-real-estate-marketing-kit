import { prisma } from "@/lib/db/prisma";

export default async function ListingsPage() {
  const listings = await prisma.listing.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Property Listings
      </h1>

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

<td className="p-3">
  <button className="bg-red-500 text-white px-3 py-1 rounded">
    Delete
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}