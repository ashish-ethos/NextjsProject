"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/login`,
        user
      );
      toast.success("Login successful!");
      router.push("/dashboard"); // Redirect to a protected route
      console.log("Login response:", response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Login failed, please try again.");
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setButtonDisabled(!(user.email && user.password));
  }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-700 mb-4">Log In</h1>
      <div className="w-full max-w-xs">
        <label htmlFor="email" className="text-gray-600">Email</label>
        <input
          className="w-full p-2 mb-4 border text-black border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
          type="email"
          id="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="Enter email"
          disabled={loading}
        />

        <label htmlFor="password" className="text-gray-600">Password</label>
        <input
          className="w-full p-2 text-black mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
          type="password"
          id="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="Enter password"
          disabled={loading}
        />

        <button
          className={`w-full p-2 rounded-lg text-white ${
            buttonDisabled || loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
          onClick={onLogin}
          disabled={buttonDisabled || loading}
        >
          {loading ? "Logging in..." : "Log In"}
        </button>

        <div className="mt-4 text-center">
          <Link href="/signup" className="text-blue-600 hover:underline">
            Don’t have an account? Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}