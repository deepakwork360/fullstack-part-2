"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useProtectAdmin } from "@/lib/useProtectAdmin";

export default function AdminOrders() {
  const { loading } = useProtectAdmin();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (loading) return;

    async function fetchOrders() {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get("http://localhost:4000/api/admin/orders", { headers });
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      }
    }

    fetchOrders();
  }, [loading]);

  if (loading) return <div className="text-white p-8">Checking access...</div>;

  return (
    <div className="p-8 text-white">
      <h1 className="text-2xl font-bold mb-6">Manage Orders</h1>

      <table className="w-full border border-gray-700">
        <thead>
          <tr className="bg-gray-900">
            <th className="p-3">Order ID</th>
            <th className="p-3">User</th>
            <th className="p-3">Total</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o: any) => (
            <tr key={o.id} className="border-t border-gray-700">
              <td className="p-3">{o.id}</td>
              <td className="p-3">{o.user?.email || "Guest"}</td>
              <td className="p-3">${o.total}</td>
              <td className="p-3">{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
