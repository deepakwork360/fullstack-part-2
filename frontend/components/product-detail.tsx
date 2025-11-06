"use client";

import Stripe from "stripe";
import Image from "next/image";
import { Button } from "./ui/button";
import { Heart } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useState } from "react";

interface Props {
  product: Stripe.Product;
}

export const ProductDetail = ({ product }: Props) => {
  const { items, addItem, removeItem } = useCartStore();
  const { wishlist, toggleWishlist } = useWishlistStore(); // ✅ fixed spelling here
  const [loading, setLoading] = useState(false);

  const price = product.default_price as Stripe.Price;
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const inWishlist = wishlist.some((item) => item.id === product.id);

  const handleWishlistToggle = () => {
     toggleWishlist({
    id: product.id,
    name: product.name,
    price: price?.unit_amount || 0,
    imageUrl: product.images?.[0] || "/placeholder.png",
  });
};
  const onAddItem = async () => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 400)); // small delay for smooth UI
    addItem({
      id: product.id,
      name: product.name,
      price: price.unit_amount as number,
      imageUrl: product.images ? product.images[0] : null,
      quantity: 1,
    });
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 items-center">
      {/* 🖼️ Product Image + Wishlist */}
      {product.images && product.images[0] && (
        <div className="relative h-96 w-full md:w-1/2 rounded-lg overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={300}
            height={600}
            className="transition duration-300 hover:opacity-90 object-cover object-center lg:ml-40"
          />

          {/* ❤️ Wishlist Toggle Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 p-2 bg-white/70 backdrop-blur-sm rounded-full hover:bg-white transition"
          >
            <Heart
              size={24}
              className={`transition-colors ${
                inWishlist ? "fill-red-500 text-red-500" : "text-gray-500"
              }`}
            />
          </button>
        </div>
      )}

      {/* 🧾 Product Info */}
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        {product.description && (
          <p className="text-gray-700 mb-4">{product.description}</p>
        )}
        {price && price.unit_amount && (
          <p className="text-lg font-semibold text-gray-900 mb-4">
            ${(price.unit_amount / 100).toFixed(2)}
          </p>
        )}

        {/* 🛒 Cart Quantity Controls */}
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => removeItem(product.id)}>
            –
          </Button>
          <span className="text-lg font-semibold">{quantity}</span>
          <Button onClick={onAddItem} disabled={loading}>
            {loading ? "Adding..." : "+"}
          </Button>
        </div>
      </div>
    </div>
  );
};
