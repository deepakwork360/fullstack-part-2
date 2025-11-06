"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface BannerProduct {
  id: string;
  name: string;
  price?: number;
  image: string;
}

interface ClothingBannerProps {
  banners: BannerProduct[];
}

export default function ClothingBanner({ banners }: ClothingBannerProps) {
  const [index, setIndex] = useState(0);
  const router = useRouter();

  // Auto slide every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const current = banners[index];

  const handleClick = () => {
    router.push(`/products/${current.id}`);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <div
      onClick={handleClick}
      className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden cursor-pointer group"
    >
      {/* Background Image */}
      <Image
        src={current.image}
        alt={current.name}
        fill
        priority
        className="object-cover brightness-[0.55] group-hover:brightness-[0.65] transition-all duration-[1500ms] ease-in-out"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[0.2em] drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
          {current.name}
        </h2>
        {current.price && (
          <p className="text-white/80 text-lg sm:text-xl mt-3 tracking-wider">
            Starting at ${(current.price / 100).toFixed(2)}
          </p>
        )}
        <button className="mt-8 border border-white text-white px-10 py-3 rounded-full text-sm sm:text-base font-semibold tracking-[0.15em] uppercase bg-white/10 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300">
          Explore Now →
        </button>
      </div>

      {/* Fade Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <FaChevronLeft size={20} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        <FaChevronRight size={20} />
      </button>

      {/* Slide Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
        {banners.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-500 ${
              i === index ? "bg-white scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
