"use client";

import Stripe from "stripe";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface Props {
  products: Stripe.Product[];
}

export const Carousel = ({ products }: Props) => {
  const visibleProducts = products.slice(0, 5);
  const [current, setCurrent] = useState<number>(0);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % visibleProducts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [visibleProducts.length]);

  const currentProduct = visibleProducts[current];
  const price = currentProduct.default_price as Stripe.Price;

  const handleClick = () => {
    router.push(`/products/${currentProduct.id}`);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((prev) =>
      prev === 0 ? visibleProducts.length - 1 : prev - 1
    );
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((prev) => (prev + 1) % visibleProducts.length);
  };

  return (
    <div
      onClick={handleClick}
      className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden cursor-pointer group rounded-2xl shadow-xl border border-gray-200 bg-white transition-all duration-500 hover:shadow-2xl"
    >
      {/* Product Image */}
      {currentProduct.images?.[0] && (
        <Image
          src={currentProduct.images[0]}
          alt={currentProduct.name}
          fill
          priority
          className="object-cover brightness-[0.55] group-hover:brightness-[0.65] transition-all duration-[1500ms] ease-in-out"
        />
      )}

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-[0.15em] drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
          {currentProduct.name}
        </h2>
        {price?.unit_amount && (
          <p className="text-white/80 text-lg sm:text-xl mt-2 tracking-wider">
            ${(price.unit_amount / 100).toFixed(2)}
          </p>
        )}
        <button className="mt-6 border border-white text-white px-8 py-2.5 rounded-full text-sm sm:text-base font-semibold tracking-[0.1em] uppercase bg-white/10 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300">
          View Details →
        </button>
      </div>

      {/* Fade Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/80 to-transparent" />

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <FaChevronLeft size={18} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <FaChevronRight size={18} />
      </button>

      {/* Slide Dots */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-3">
        {visibleProducts.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-500 ${
              i === current ? "bg-white scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
