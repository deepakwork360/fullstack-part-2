"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useProtectAdmin } from "@/lib/useProtectAdmin";

export default function AdminUsers() {
  const { loading } = useProtectAdmin();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (loading) return;

    async function fetchUsers() {
      try {
        const token = localStorage.getItem("token");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get("http://localhost:4000/api/admin/users", { headers });
        setUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    }

    fetchUsers();
  }, [loading]);

  if (loading) return <div className="text-white p-8">Checking access...</div>;

  return (
    <div className="p-8 text-white">
      <h1 className="text-2xl font-bold mb-6">Manage Users</h1>

      <table className="w-full border border-gray-700">
        <thead>
          <tr className="bg-gray-900">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u: any) => (
            <tr key={u.id} className="border-t border-gray-700">
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3">{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
