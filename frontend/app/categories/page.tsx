"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import Link from "next/link";

// ✅ Custom category list with manual slugs
const categories = [
  {
    name: "Mobiles, Computers",
    slug: "mobiles-computers",
    image: "/categories/mobiles.jpg",
  },
  {
    name: "TV, Appliances & Electronics",
    slug: "electronics",
    image: "/categories/electronics.jpg",
  },
  {
    name: "Fashion",
    slug: "fashion",
    image: "/categories/fashion.jpg",
  },
  {
    name: "Games",
    slug: "games",
    image: "/categories/games.jpg",
  },
];

export default function CategoriesPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll(".category-card");
    if (cards) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 flex flex-col items-center justify-center px-6 py-12">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-4xl lg:text-5xl font-bold text-gray-900 mb-12 tracking-tight"
      >
        Shop by Category
      </motion.h1>

      <div
        ref={containerRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full max-w-7xl"
      >
        {categories.map((category, index) => (
          <Link
            key={index}
            href={`/categories/${category.slug}`} // ✅ uses your custom slug
            className="category-card group relative overflow-hidden rounded-3xl shadow-lg bg-white cursor-pointer hover:shadow-2xl transition-all duration-500"
          >
            <div className="relative w-full h-64">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-white text-2xl font-semibold drop-shadow-lg group-hover:text-3xl transition-all duration-500">
                {category.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
