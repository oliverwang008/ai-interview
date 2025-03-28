'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getCompanyName } from '@/lib/questionData';
import Loading from '@/components/Loading';



const InterviewReady: React.FC = () => {
    const router = useRouter();
    const [companyName, setCompanyName] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (auth) {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        
        return () => unsubscribe();
        }
    }, []);

    useEffect(() => {
        if (!user) return;
        const fetchInterview = async () => {
            try {
                setLoading(true);
                setCompanyName(await getCompanyName(user.uid));
            } catch (error) {
                console.error('Error fetching QAs:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchInterview();
    }, [user]);

    useEffect(() => {
        if (companyName == null) {
            router.push('/interview-information');
        }
    }, [companyName]);

    if (loading || !user) {
        return <Loading message="Loading..." />;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', height: '100vh' }}>
            <p className="text-xl font-semibold mb-6 text-gray-800 mt-30" style={{ fontSize: '1.5rem' }}>Welcome to {companyName}</p>
            <p className="text-xl font-semibold mb-6 text-gray-500 mt-2" style={{ fontSize: '1.5rem' }}>Your AI interviewer is now ready to meet you :)</p>
            <button
                onClick={() => { router.push('/interview-questions') }}
                className="w-60 mt-3 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Start Interview Now
            </button>
            <button
                onClick={() => { router.push('/interview-information') }}
                className="w-60 mt-10 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
                Prepare Another Interview
            </button>
        </div>
    );
};

export default InterviewReady;
