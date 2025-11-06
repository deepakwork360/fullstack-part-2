"use client";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      <aside className="w-64 bg-gray-900 p-6 space-y-4">
        <h2 className="text-2xl font-bold mb-8">Admin</h2>
        <nav className="flex flex-col space-y-3">
          <a href="/admin" className="hover:text-blue-400">Dashboard</a>
          <a href="/admin/products" className="hover:text-blue-400">Products</a>
          <a href="/admin/orders" className="hover:text-blue-400">Orders</a>
          <a href="/admin/users" className="hover:text-blue-400">Users</a>
        </nav>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
