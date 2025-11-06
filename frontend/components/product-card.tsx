"use client";

import Link from "next/link";
import Stripe from "stripe";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
import { Button } from "./ui/button";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  product: Stripe.Product;
}

export const ProductCard = ({ product }: Props) => {
  const price = product.default_price as Stripe.Price;
  const { addItem, removeItem, items } = useCartStore();
const { wishlist, toggleWishlist, isInWishlist, hydrated } = useWishlistStore();

  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const inWishlist = wishlist.some((item) => item.id === product.id);
  const productInCart = items.find((item) => item.id === product.id);
  const quantityInCart = productInCart ? productInCart.quantity : 0;

  const handleWishlistToggle = (e: React.MouseEvent) => {
  e.preventDefault();
  toggleWishlist({
    id: product.id,
    name: product.name,
    price: price?.unit_amount || 0,
    imageUrl: product.images?.[0] || "/placeholder.png",
  });
};
  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 600));
    addItem({
      id: product.id,
      name: product.name,
      price: price?.unit_amount || 0,
      quantity: 1,
      imageUrl: product.images?.[0] || "/placeholder.png",
    });
    setLoading(false);
  };

  const handleIncrease = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: price?.unit_amount || 0,
      quantity: 1,
      imageUrl: product.images?.[0] || "/placeholder.png",
    });
  };

  const handleDecrease = (e: React.MouseEvent) => {
    e.preventDefault();
    removeItem(product.id);
  };

  if (!mounted) return null;

  return (
    <Link href={`/products/${product.id}`} className="block h-full group">
      <Card className="relative hover:shadow-2xl transition duration-300 h-full flex flex-col border border-gray-200 rounded-2xl overflow-hidden">

        {/* ❤️ Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition"
        >
          <Heart
            size={22}
            className={`transition-colors ${
              inWishlist ? "fill-red-500 text-red-500" : "text-gray-500"
            }`}
          />
        </button>

        {/* 🖼️ Product Image */}
        <div className="relative h-60 w-full">
          <Image
            src={product.images?.[0] || "/placeholder.png"}
            alt={product.name}
            fill
            className="object-cover group-hover:opacity-90 transition-opacity duration-300"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        {/* 🧾 Product Info */}
        <CardHeader className="p-4">
          <CardTitle className="text-lg sm:text-xl font-semibold text-gray-800 line-clamp-2">
            {product.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="p-4 flex flex-col justify-between flex-grow space-y-3">
          {product.description && (
            <p className="text-gray-600 text-sm line-clamp-2">
              {product.description}
            </p>
          )}

          {price && price.unit_amount && (
            <p className="text-lg font-bold text-gray-900">
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          )}

          {/* 🛒 Cart Buttons */}
          <div className="flex justify-center mt-2">
            {quantityInCart > 0 ? (
              <div className="flex items-center justify-center gap-3 bg-gray-100 rounded-lg p-2 w-[70%]">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleDecrease}
                >
                  –
                </Button>
                <span className="font-semibold text-gray-800 min-w-[24px] text-center">
                  {quantityInCart}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleIncrease}
                >
                  +
                </Button>
              </div>
            ) : (
              <Button
                onClick={handleAddToCart}
                disabled={loading}
                variant="default"
                className={`relative bg-black text-white hover:bg-gray-800 w-[70%] transition-all ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="w-4 h-4 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      ></path>
                    </svg>
                    Adding...
                  </span>
                ) : (
                  "Add to Cart"
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
