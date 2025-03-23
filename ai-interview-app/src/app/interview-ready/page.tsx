'use client'
import React, { useEffect, useState } from 'react';
import { app } from '@/firebase'; // Adjust path as needed
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { useRouter } from 'next/navigation';


const auth = getAuth(app);


const InterviewReady: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();


    useEffect(() => {
        if (auth) {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        
        return () => unsubscribe();
        }
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', height: '100vh' }}>
            <p className="text-xl font-semibold mb-4 text-gray-500 mt-50" style={{ fontSize: '1.5rem' }}>Your AI interviewer is ready to meet you :)</p>
            <button
                onClick={() => { router.push('/interview-questions') }}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Start Interview Now
            </button>
        </div>
    );
};

export default InterviewReady;