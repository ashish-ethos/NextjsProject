"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Axios } from 'axios';
export default function SignupPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        username: '',
        email: '',
        password: '',
    });
    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const onSignup = async () => {

    }

    useEffect(() => {
       if(user.email && user.password && user.username) {
            setButtonDisabled(false);
        } else {
            setButtonDisabled(true);
        }
    }, [user]);
    return (
        <div className="flex flex-col items-center justify-center min-h-screen  ">
            <h1 className="text-gray-500">Signup</h1>
            <hr />
            <label htmlFor="username" className='text-gray-500'>username</label>
            <input className='p-1 bg-gray-100 text-gray-700 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' type="text" id='username' value={user.username} onChange={(e) => setUser({ ...user, username: e.target.value })} placeholder='Enter username' />

            <label htmlFor="email" className='text-gray-500'>email</label>
            <input className='p-1 bg-gray-100 text-gray-700 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' 
            type="text" id='email' value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} placeholder='Enter email' />

            <label htmlFor="password" className='text-gray-500'>password</label>
            <input className='p-1 bg-gray-100 text-gray-700 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' type="text" id='username' value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} placeholder='Enter password' />
            <hr />
            <button className='p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600' onClick={onSignup}>SignUp</button>

            <Link href='/login' className='text-gray-700'>Visit Login Page</Link>
        </div>
    );
}