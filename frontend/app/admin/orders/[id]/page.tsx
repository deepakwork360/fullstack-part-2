"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { useProtectAdmin } from "@/lib/useProtectAdmin";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const isVerified = useProtectAdmin();
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (!isVerified || !id) return;

    async function fetchOrder() {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`http://localhost:4000/admin/orders/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrder(res.data);
      } catch (err) {
        console.error("Error fetching order:", err);
      }
    }

    fetchOrder();
  }, [isVerified, id]);

  if (!isVerified) return <div className="p-8 text-white">Checking admin access...</div>;
  if (!order) return <div className="p-8 text-white">Loading order...</div>;

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Order Details</h1>
      <div className="bg-gray-800 p-6 rounded-xl space-y-4">
        <p><strong>Order ID:</strong> {order.id}</p>
        <p><strong>User:</strong> {order.user?.email}</p>
        <p><strong>Total:</strong> ₹{order.total}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <div>
          <strong>Items:</strong>
          <ul className="mt-2 list-disc list-inside">
            {order.items?.map((item: any) => (
              <li key={item.id}>
                {item.product?.name} — {item.quantity} × ₹{item.product?.price}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
