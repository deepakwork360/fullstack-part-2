"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { useProtectAdmin } from "@/lib/useProtectAdmin";

export default function UserDetailsPage() {
  const { id } = useParams();
  const isVerified = useProtectAdmin();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (!isVerified || !id) return;

    async function fetchUser() {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`http://localhost:4000/admin/users/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    }

    fetchUser();
  }, [isVerified, id]);

  if (!isVerified) return <div className="p-8 text-white">Checking admin access...</div>;
  if (!user) return <div className="p-8 text-white">Loading user...</div>;

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">User Details</h1>
      <div className="bg-gray-800 p-6 rounded-xl space-y-4">
        <p><strong>User ID:</strong> {user.id}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Created At:</strong> {new Date(user.createdAt).toLocaleString()}</p>
      </div>
    </div>
  );
}
