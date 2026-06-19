import { prisma } from "@/lib/db/prisma";

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const listing = await prisma.listing.findUnique({
    where: {
      id,
    },
  });

  if (!listing) {
    return <div>Listing not found</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Edit Listing
      </h1>

      <form
  className="space-y-4"
  action={async (formData) => {
    "use server";

    await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/update/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.get("title"),
          propertyType: formData.get("propertyType"),
          price: formData.get("price"),
          city: formData.get("city"),
        }),
      }
    );
  }}
>
      <input
  name="title"
  defaultValue={listing.title}
  className="w-full border rounded p-3"
/>

<input
  name="propertyType"
  defaultValue={listing.propertyType}
  className="w-full border rounded p-3"
/>

<input
  name="price"
  defaultValue={String(listing.price)}
  className="w-full border rounded p-3"
/>

<input
  name="city"
  defaultValue={listing.city}
  className="w-full border rounded p-3"
/>

<button
  type="submit"
  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded"
>
  Save Changes
</button>
      </form>
    </div>
  );
}