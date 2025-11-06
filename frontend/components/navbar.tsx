"use client";

import Link from "next/link";
import {
  ShoppingCartIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useEffect, useState, useRef } from "react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import SignInMenu from "./SignInMenu";
import { Heart } from "lucide-react";

const categories = [
  { name: "Mobiles, Computers", slug: "mobiles-computers", image: "/categories/mobiles.jpg" },
  { name: "TV, Appliances & Electronics", slug: "electronics", image: "/categories/electronics.jpg" },
  { name: "Fashion", slug: "fashion", image: "/categories/fashion.jpg" },
  { name: "Games", slug: "games", image: "/categories/games.jpg" },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const { items } = useCartStore();
  const { wishlist } = useWishlistStore();
  const router = useRouter();
  const categoryRef = useRef<HTMLDivElement>(null);

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  // ✅ Detect screen size
  useEffect(() => {
    const checkScreen = () => setIsDesktop(window.innerWidth >= 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // ✅ Animate category cards in mobile
  useEffect(() => {
    if (mobileOpen && categoryRef.current) {
      const cards = categoryRef.current.querySelectorAll(".mobile-category-card");
      gsap.fromTo(cards,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, [mobileOpen]);

  const handleNavClick = (path: string) => {
    router.push(path);
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm transition-all duration-300">
      <div className="container mx-auto flex items-center justify-between px-4 py-4 relative">
        {/* ✅ Logo / Brand */}
        <button
          onClick={() => handleNavClick("/")}
          className="hover:text-blue-600 font-semibold text-lg whitespace-nowrap"
        >
          My Ecommerce
        </button>

        {/* ✅ Desktop Navigation */}
        {isDesktop && (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex space-x-8 text-gray-800 font-medium">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <Link href="/products" className="hover:text-blue-600">Products</Link>
              <Link href="/categories" className="hover:text-blue-600">Categories</Link>
              <Link href="/checkout" className="hover:text-blue-600">Checkout</Link>
              <Link href="/best-sellers" className="hover:text-blue-600">Best Sellers</Link>
              <Link href="/new-releases" className="hover:text-blue-600">New Releases</Link>
              <Link href="/wishlist" className="relative">
                <Heart className="text-gray-600 hover:text-red-500" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
        )}

        {/* ✅ Right Section */}
        <div className="flex items-center space-x-4">
          <SignInMenu />

          {/* 🛒 Cart */}
          <Link href="/checkout" className="relative">
            <ShoppingCartIcon className="h-6 w-6 text-gray-800" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* ❤️ Wishlist (MOBILE ONLY, between Cart & Menu) */}
          {!isDesktop && (
            <Link href="/wishlist" className="relative">
              <Heart className="h-6 w-6 text-gray-800 hover:text-red-500 transition-transform hover:scale-110" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
          )}

          {/* ☰ Mobile Menu Toggle */}
          {!isDesktop && (
            <Button
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      {!isDesktop && mobileOpen && (
        <nav className="md:hidden bg-white shadow-md border-t border-gray-100 pb-6">
          <ul className="flex flex-col p-4 space-y-3 text-gray-800">
            <li>
              <button onClick={() => handleNavClick("/")} className="block text-left w-full hover:text-blue-600">
                Home
              </button>
              <button onClick={() => handleNavClick("/products")} className="block text-left w-full hover:text-blue-600">
                Products
              </button>
              <button onClick={() => handleNavClick("/wishlist")} className="block text-left w-full hover:text-blue-600">
                Wishlist ❤️
              </button>
              <button onClick={() => handleNavClick("/checkout")} className="block text-left w-full hover:text-blue-600">
                Checkout
              </button>
            </li>

            <h2 className="font-bold text-lg text-gray-700 mt-3">Trending</h2>
            <li>
              <button onClick={() => handleNavClick("/best-sellers")} className="block text-left w-full hover:text-blue-600">
                Bestsellers
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("/new-releases")} className="block text-left w-full hover:text-blue-600">
                New Releases
              </button>
            </li>

            <h2 className="font-bold text-lg text-gray-700 mt-4">Shop by Category</h2>
            <div ref={categoryRef} className="grid grid-cols-2 gap-4 mt-2">
              {categories.map((cat, index) => (
                <div
                  key={index}
                  className="mobile-category-card relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 cursor-pointer"
                  onClick={() => handleNavClick(`/categories/${cat.slug}`)}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-28 object-cover transform hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <p className="text-white font-semibold text-sm sm:text-base text-center px-2">
                      {cat.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ul>
        </nav>
      )}
    </nav>
  );
};
