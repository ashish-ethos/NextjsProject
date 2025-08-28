"use client";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
export default function DashboardPage() {
  const router = useRouter();

  const logout = () => {
        try {
            axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/logout`)
                .then(response => {
                    console.log("Logout response:", response.data);
                    // Optionally redirect to login page or home page
                    window.location.href = "/login";
                    toast.success("Logout successful!");
                    // router.push('/login')
                })
                .catch(error => {
                    console.error("Logout error:", error);
                });
        } catch (error:any) {
            console.error("Error during logout:", error.message);
            toast.error(error.message || "Logout failed, please try again.");
        }
    }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-700 mb-4">Welcome to the Dashboard</h1>
      <button
        className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        onClick={logout}
      >
        Log Out
      </button>
    </div>
  );
}