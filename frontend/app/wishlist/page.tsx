"use client";

import { useWishlistStore } from "@/store/wishlist-store";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlistStore();

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-gray-600 text-lg mb-6">
            No items in your wishlist yet.
          </p>
          <Link href="/products">
            <Button className="bg-black text-white hover:bg-gray-800">
              Browse Products
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="border p-4 rounded-xl flex flex-col items-center bg-white shadow-sm hover:shadow-md transition duration-200"
            >
              <img
                src={item.imageUrl || "/placeholder.png"}
                alt={item.name}
                className="w-40 h-40 object-cover rounded-md mb-4"
              />
              <h2 className="font-medium text-lg text-center line-clamp-2">
                {item.name}
              </h2>
              <p className="text-gray-700 mb-4 font-semibold">
                ${item.price.toFixed(2)}
              </p>

              <div className="flex gap-3">
                <Link href={`/products/${item.id}`}>
                  <Button className="bg-black text-white hover:bg-gray-800">
                    View Product
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  className="hover:text-red-600 hover:border-red-400"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
