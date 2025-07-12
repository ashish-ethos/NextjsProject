"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-700 mb-4">Welcome to the Dashboard</h1>
      <button
        className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        onClick={handleLogout}
      >
        Log Out
      </button>
    </div>
  );
}