"use client";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function CategoryMenu() {
  const subCategories = [
    "Televisions",
    "Headphones",
    "Speakers",
    "Cameras",
    "Musical Instruments",
    "Gaming Consoles",
  ];

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-md mt-6 border border-gray-200">
      {/* Header with back button */}
      <div className="flex items-center border-b border-gray-200 px-4 py-3">
        <Link
          href="/"
          className="flex items-center text-gray-600 hover:text-black transition-colors"
        >
          <FaArrowLeft className="mr-2" />
          <span className="font-medium">Main Menu</span>
        </Link>
      </div>

      {/* Title */}
      <h2 className="px-4 py-3 text-lg font-semibold text-gray-900">
        TV, Audio & Cameras
      </h2>

      {/* Subcategories list */}
      <ul className="divide-y divide-gray-200">
        {subCategories.map((name) => (
          <li key={name}>
            <Link
              href={`/categories/electronics/${name
                .toLowerCase()
                .replace(/ /g, "-")}`}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Bottom item */}
      <div className="px-4 py-3 bg-gray-100 text-gray-800 font-medium hover:bg-gray-200 cursor-pointer transition-colors">
        <Link href="/categories/electronics/all" className="block">
          All Electronics
        </Link>
      </div>
    </div>
  );
}
