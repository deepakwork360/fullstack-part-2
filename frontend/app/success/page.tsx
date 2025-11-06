"use client";

import { useCartStore } from "@/store/cart-store";
import Link from "next/link";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react"; // Optional icon library

export default function SuccessPage() {
  const { clearCart } = useCartStore();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100 text-center px-6">
      {/* Floating background shapes */}
      <motion.div
        className="absolute -top-20 -left-20 w-64 h-64 bg-green-300 rounded-full opacity-30 blur-3xl"
        animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200 rounded-full opacity-20 blur-3xl"
        animate={{ y: [0, -30, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className="mb-6"
      >
        <CheckCircle className="w-24 h-24 text-green-500 drop-shadow-lg" />
      </motion.div>

      {/* Success Message */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-500 to-emerald-700 bg-clip-text text-transparent"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Payment Successful!
      </motion.h1>

      <motion.p
        className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        Thank you for your purchase 💚 Your order is being processed and will be on its way soon.
      </motion.p>

      {/* Confetti Burst */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {[...Array(30)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute bg-green-400 w-2 h-2 rounded-full"
            style={{
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -200],
              x: [0, Math.random() * 100 - 50],
              opacity: [1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeOut",
            }}
          />
        ))}
      </motion.div>

      {/* Button */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-10"
      >
        <Link
          href="/products"
          className="inline-block px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-600 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
        >
          Continue Shopping →
        </Link>
      </motion.div>
    </div>
  );
}
