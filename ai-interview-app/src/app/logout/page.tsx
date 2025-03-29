'use client';

import React from 'react';
import { useRouter } from 'next/navigation'; // or 'react-router-dom'

const LogoutSuccessPage: React.FC = () => {
  const router = useRouter(); // or use useHistory from react-router-dom

  return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-100 flex flex-col items-center justify-start min-h-screen bg-gray-100">
      <div className="text-green-500 text-6xl mb-4 mt-50">
        {/* Replace with a success icon from a library like react-icons */}
        {/* Example using react-icons: */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-16 h-16"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>

      </div>
      <p className="text-2xl font-semibold mb-6">Logout Successful!</p>
      <button
        onClick={() => router.push('/login')} // or history.push('/login')
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Login Again
      </button>
    </div>
  );
};

export default LogoutSuccessPage;