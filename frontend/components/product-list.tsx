"use client";

import Stripe from "stripe";
import { ProductCard } from "./product-card";
import { useState, useMemo } from "react";
import Fuse from "fuse.js";

interface Props {
  products: Stripe.Product[];
}

// 🧩 Helper: Normalize + singularize
const normalize = (str: string) =>
  str
    .toLowerCase()
    .replace(/\s+/g, "") // remove spaces
    .replace(/[^\w]/g, "") // remove punctuation
    .replace(/s\b/g, ""); // remove plural 's' endings

export const ProductList = ({ products }: Props) => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  // ⚙️ Fuse.js setup (stricter threshold)
  const fuse = useMemo(() => {
    return new Fuse(products, {
      keys: ["name", "description", "metadata.category"],
      threshold: 0.25, // 👈 lower = stricter (no random matches)
      distance: 50, // how far in text it can look
      minMatchCharLength: 3, // avoid matching tiny words
      includeScore: false,
    });
  }, [products]);

  const filteredProduct = useMemo(() => {
    if (!searchTerm) return products;

    const search = normalize(searchTerm);

    // 🧠 Use Fuse only if input has at least 3 chars
    const fuzzyResults =
      searchTerm.length >= 3 ? fuse.search(searchTerm) : [];

    // Collect fuzzy matches
    const fuzzyItems = fuzzyResults.map((r) => r.item);

    // 🧩 Manual normalized match (space-insensitive)
    const manualMatches = products.filter((product) => {
      const name = normalize(product.name);
      const desc = normalize(product.description || "");
      const category = normalize(product.metadata?.category || "");
      return (
        name.includes(search) ||
        desc.includes(search) ||
        category.includes(search)
      );
    });

    // Combine unique matches
    const allMatches = [
      ...new Set([...manualMatches, ...fuzzyItems]),
    ];

    return allMatches;
  }, [searchTerm, products, fuse]);

  return (
    <div>
      {/* 🔍 Search Input */}
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className="w-full max-w-md rounded-lg border border-gray-300 px-4 py-2 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 
                     shadow-sm text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* 🛍️ Product Grid */}
      {filteredProduct.length > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProduct.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No products found matching “{searchTerm}”.
        </p>
      )}
    </div>
  );
};
