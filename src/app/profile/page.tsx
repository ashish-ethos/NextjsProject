"use client";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
export default function ProfilePage() { 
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
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-gray-500">Profile Page</h1>
            <hr />
            <p className="text-gray-700">This is the profile page.</p>
            <hr />
            <p className="text-gray-500">You can add user-specific information here.</p>
            <hr />
            <button onClick={logout} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Logout
            </button>
        
        </div>
    );
}