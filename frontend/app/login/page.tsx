"use client";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import axios from "axios";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken(); // 🔥 Firebase Token

      localStorage.setItem("token", token); // save for backend
      localStorage.setItem("user", JSON.stringify({ email }));

      // Optionally verify from backend (optional)
      const res = await axios.get("http://localhost:4000/api/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log(res.data);
      window.location.href = "/admin"; // redirect after success
    } catch (err: any) {
      console.error(err);
      setError("Login failed. Please check credentials.");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen text-white">
      <h1 className="text-3xl mb-4">Admin Login</h1>
      <form onSubmit={handleLogin} className="flex flex-col gap-3 w-80">
        <input
          className="p-2 bg-gray-800 rounded"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="p-2 bg-gray-800 rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-blue-600 p-2 rounded" type="submit">Login</button>
        {error && <p className="text-red-400 text-sm">{error}</p>}
      </form>
    </div>
  );
}
