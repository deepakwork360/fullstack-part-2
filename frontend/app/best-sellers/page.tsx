// app/best-sellers/page.tsx
import React from "react";
import { stripe } from "@/lib/stripe";
import { ProductCard } from "@/components/product-card";
import Stripe from "stripe";

const BestSellers = async () => {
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

  const bestSellerProducts = products.data.filter(
    (product) => product.metadata?.bestsellers === "true"
  );

  console.log("Filtered Bestsellers:", bestSellerProducts.length);

  return (
    <div className="px-6 py-8">
      <h1 className="text-3xl font-semibold mb-6">Bestsellers</h1>
      {bestSellerProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {bestSellerProducts.map((product: Stripe.Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p>No bestsellers found.</p>
      )}
    </div>
  );
};

export default BestSellers;
