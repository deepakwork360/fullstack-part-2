"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useProtectAdmin } from "@/lib/useProtectAdmin";

export default function NewProductPage() {
  const router = useRouter();
  const isVerified = useProtectAdmin();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    images: "",
    categoryId: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      await axios.post("http://localhost:4000/admin/products", {
        ...form,
        price: Number(form.price),
        images: form.images.split(",").map((url) => url.trim()),
      }, { headers });

      alert("✅ Product added successfully!");
      router.push("/admin/products");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create product");
    }
  };

  if (!isVerified)
    return <div className="text-white p-10">Checking admin access...</div>;

  return (
    <div className="p-8 text-white">
      <h1 className="text-2xl font-bold mb-6">Add New Product</h1>
      <form onSubmit={handleSubmit} className="grid gap-4 max-w-lg">
        <input
          name="name"
          placeholder="Product Name"
          className="p-2 bg-gray-800 rounded"
          value={form.name}
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          className="p-2 bg-gray-800 rounded"
          value={form.description}
          onChange={handleChange}
        />
        <input
          name="price"
          placeholder="Price"
          type="number"
          className="p-2 bg-gray-800 rounded"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="images"
          placeholder="Image URLs (comma separated)"
          className="p-2 bg-gray-800 rounded"
          value={form.images}
          onChange={handleChange}
        />
        <input
          name="categoryId"
          placeholder="Category ID"
          className="p-2 bg-gray-800 rounded"
          value={form.categoryId}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 py-2 rounded font-semibold"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
