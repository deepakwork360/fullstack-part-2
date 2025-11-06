"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useProtectAdmin } from "@/lib/useProtectAdmin";

export default function AdminDashboard() {
  const isVerified = useProtectAdmin();
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0 });

  useEffect(() => {
    if (!isVerified) return; // ⛔ wait until verified

    async function fetchStats() {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };

        const [products, orders, users] = await Promise.all([
          axios.get("http://localhost:4000/products", { headers }),
          axios.get("http://localhost:4000/admin/orders", { headers }),
          axios.get("http://localhost:4000/admin/users", { headers }),
        ]);

        setStats({
          products: products.data.length,
          orders: orders.data.length,
          users: users.data.length,
        });
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    }

    fetchStats();
  }, [isVerified]);

  if (!isVerified)
    return (
      <div className="flex justify-center items-center h-screen text-white">
        Checking admin access...
      </div>
    );

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Products</h2>
          <p className="text-2xl">{stats.products}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Orders</h2>
          <p className="text-2xl">{stats.orders}</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Users</h2>
          <p className="text-2xl">{stats.users}</p>
        </div>
      </div>
    </div>
  );
}
