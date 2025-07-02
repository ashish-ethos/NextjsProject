"use client";
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Axios } from 'axios';
export default function LoginPage() {
    const [user, setUser] = React.useState({
      
        email: '',
        password: '',
    });
    const onLogin = async () => {

    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen  ">
            <h1 className="text-gray-500">Login</h1>
            <hr />
            
            <label htmlFor="email" className='text-gray-500'>email</label>
            <input className='p-1 bg-gray-100 text-gray-700 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' 
            type="text" id='email' value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} placeholder='Enter email' />

            <label htmlFor="password" className='text-gray-500'>password</label>
            <input className='p-1 bg-gray-100 text-gray-700 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' type="text" id='username' value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} placeholder='Enter password' />
            <hr />
            <button className='p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' onClick={onLogin}>Login</button>

            <Link href='/signup' className='text-gray-700'>Visit SignUp Page</Link>
        </div>
    );
}