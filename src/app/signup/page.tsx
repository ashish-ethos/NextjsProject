"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    username: "",
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const onSignup = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/signup`,
        user
      );
      toast.success("Signup successful! Please login to continue.");
      router.push("/login");
      console.log("Signup response:", response.data);
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Signup failed, please try again.");
      console.error("Signup error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setButtonDisabled(!(user.username && user.email && user.password));
  }, [user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-700 mb-4">Sign Up</h1>
      <div className="w-full max-w-xs">
        <label htmlFor="username" className="text-gray-600">Username</label>
        <input
          className="w-full text-black p-2 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
          type="text"
          id="username"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="Enter username"
          disabled={loading}
        />

        <label htmlFor="email" className="text-gray-600">Email</label>
        <input
          className="w-full p-2 text-black mb-4 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600"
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
          onClick={onSignup}
          disabled={buttonDisabled || loading}
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>

        <div className="mt-4 text-center">
          <Link href="/login" className="text-blue-600 hover:underline">
            Already have an account? Log in
          </Link>
        </div>
      </div>
    </div>
  );
}