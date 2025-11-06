// app/new-releases/page.tsx
import React from "react";
import { stripe } from "@/lib/stripe";
import { ProductCard } from "@/components/product-card";
import Stripe from "stripe";

const NewReleases = async () => {
  const products = await stripe.products.list({
    active: true,
    expand: ["data.default_price"],
    limit: 100,
  });

  // ✅ Debug log
  console.log(
    "Fetched Products Metadata:",
    products.data.map((p) => ({
      name: p.name,
      metadata: p.metadata,
    }))
  );

  const NewReleasesProducts = products.data.filter(
    (product) => product.metadata?.newreleases === "true"
  );

  console.log("Filtered Bestsellers:", NewReleasesProducts.length);

  return (
    <div className="px-6 py-8">
      <h1 className="text-3xl font-semibold mb-6">New Releases</h1>
      {NewReleasesProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {NewReleasesProducts.map((product: Stripe.Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p>No New Release yet.</p>
      )}
    </div>
  );
};

export default NewReleases;
