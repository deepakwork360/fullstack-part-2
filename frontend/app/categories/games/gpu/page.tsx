// app/best-sellers/page.tsx
import React from "react";
import { stripe } from "@/lib/stripe";
import { ProductCard } from "@/components/product-card";
import Stripe from "stripe";

const GPU = async () => {
  const products = await stripe.products.list({
    active: true,
    expand: ["data.default_price"],
    limit:100,
  });

  // ✅ Debug log
  console.log(
    "Fetched Products Metadata:",
    products.data.map((p) => ({
      name: p.name,
      metadata: p.metadata,
    }))
  );

  const GPUProduct = products.data.filter(
    (product) => product.metadata?.gpu === "true"
  );

  console.log("Filtered Bestsellers:", GPUProduct.length);

  return (
    <div className="px-6 py-8">
      <h1 className="text-3xl font-semibold mb-6"> GPU </h1>
      {GPUProduct.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {GPUProduct.map((product: Stripe.Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p>No GPU found.</p>
      )}
    </div>
  );
};

export default GPU;
