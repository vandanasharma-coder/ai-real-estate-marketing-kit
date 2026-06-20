import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="bg-orange-500 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Find Your Dream Property
          </h1>

          <p className="text-xl mb-8">
            Browse apartments, villas, and premium properties across India.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              href="/listings"
              className="bg-white text-orange-500 px-6 py-3 rounded font-semibold"
            >
              View Listings
            </Link>

            <Link
              href="/listings/new"
              className="bg-black text-white px-6 py-3 rounded"
            >
              Add Property
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="shadow p-6 rounded">
            <h3 className="font-bold text-xl mb-2">
              Verified Listings
            </h3>
            <p>
              Trusted property listings from verified owners.
            </p>
          </div>

          <div className="shadow p-6 rounded">
            <h3 className="font-bold text-xl mb-2">
              Easy Search
            </h3>
            <p>
              Quickly find properties by city and property type.
            </p>
          </div>

          <div className="shadow p-6 rounded">
            <h3 className="font-bold text-xl mb-2">
              Property Management
            </h3>
            <p>
              Create, edit and manage listings with ease.
            </p>
          </div>
          </div>

<div className="grid grid-cols-3 gap-6 mt-16 text-center">
  <div>
    <h3 className="text-4xl font-bold text-orange-500">500+</h3>
    <p>Properties Listed</p>
  </div>

  <div>
    <h3 className="text-4xl font-bold text-orange-500">100+</h3>
    <p>Happy Clients</p>
  </div>

  <div>
    <h3 className="text-4xl font-bold text-orange-500">50+</h3>
    <p>Cities Covered</p>
  </div>
</div>

</section>

<footer className="bg-black text-white py-6 mt-20">
  <div className="max-w-6xl mx-auto text-center">
    © 2026 Real Estate Portal. All Rights Reserved.
  </div>
</footer>
    </main>
  );
}

