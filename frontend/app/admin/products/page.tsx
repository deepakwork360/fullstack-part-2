"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useProtectAdmin } from "@/lib/useProtectAdmin";
import { useRouter } from "next/navigation";


export default function AdminProducts() {
  const isVerified = useProtectAdmin();
  const [products, setProducts] = useState([]);
  const router = useRouter();


  useEffect(() => {
    if (!isVerified) return; // ⛔ wait until verified

    async function fetchProducts() {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get("http://localhost:4000/products", { headers });
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }

    fetchProducts();
  }, [isVerified]);

  if (!isVerified)
    return (
      <div className="flex justify-center items-center h-screen text-white">
        Checking admin access...
      </div>
    );

  return (
    <div className="p-8 text-white">
      <h1 className="text-2xl font-bold mb-6">Manage Products</h1>

      <table className="w-full border border-gray-700">
        <thead>
          <tr className="bg-gray-900">
            <th className="p-3">Name</th>
            <th className="p-3">Price</th>
            <th className="p-3">Category</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p: any) => (
            <tr key={p.id} className="border-t border-gray-700">
              <td className="p-3">{p.name}</td>
              <td className="p-3">${p.price}</td>
              <td className="p-3">{p.category?.name || "-"}</td>
              <td className="p-3">
                <button
  onClick={() => router.push(`/admin/products/${p.id}`)}
  className="bg-blue-600 px-3 py-1 rounded mr-2"
>
  Edit
</button>
               <button
  onClick={async () => {
    if (!confirm("Delete this product?")) return;
    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };
    await axios.delete(`http://localhost:4000/admin/products/${p.id}`, { headers });
    alert("Deleted!");
    window.location.reload();
  }}
  className="bg-red-600 px-3 py-1 rounded"
>
  Delete
</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
