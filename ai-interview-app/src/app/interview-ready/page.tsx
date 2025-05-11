'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { analytics, auth, logEvent } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getCompanyName } from '@/lib/questionData';
import Loading from '@/components/Loading';
import { fetchUserExpiry, fetchUserPremium } from '@/lib/userData';
import Link from 'next/link';



const InterviewReady: React.FC = () => {
    const router = useRouter();
    const [companyName, setCompanyName] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [userPremium, setUserPremium] = useState(false);
    const [userExpiry, setUserExpiry] = useState(Date.now() - 60000);
    const [interviewError, setInterviewError] = useState(false);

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
        const setPremium = async () => {
            if(user) {
                setUserPremium(await fetchUserPremium(user.uid));
                if (await fetchUserExpiry(user.uid)) {
                    setUserExpiry(await fetchUserExpiry(user.uid));
                }
            }
        }
        setPremium();
    }, [user]);
    

    useEffect(() => {
        if (companyName == null) {
            router.push('/interview-information');
        }
    }, [companyName]);

    if (loading || !user) {
        return <Loading message="Loading..." />;
    }

    const anotherInterview = () => {
        if (analytics) {
            logEvent(analytics, 'another_interview');
        }
        if (userPremium && (userExpiry > Date.now())) {
            router.push('/interview-information');
        } else {
            setInterviewError(true);
        }
        
    }

    return (
        <div className=" bg-gray-50 " style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'flex-start', height: '80vh'}}>
            <p className="p-5 text-xl font-semibold mb-6 text-gray-800 mt-30" style={{ fontSize: '1.5rem' }}>Welcome to {companyName} Office</p>
            <p className="p-5 text-xl font-semibold mb-6 text-gray-500 mt-2" style={{ fontSize: '1.5rem', textAlign: 'center', marginLeft: '20px', marginRight: '20px'}}>Your AI interviewer is now ready to meet you :)</p>
            <button
                onClick={() => { router.push('/interview-questions') }}
                className="w-60 mt-3 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Start Interview Now
            </button>
            {interviewError ?
                (
                    <button
                        onClick={anotherInterview}
                        className="w-60 mt-10 bg-gray-500 text-white font-bold py-2 px-4 rounded"
                    >
                        Prepare Another Interview
                    </button>
                ) : (
                    <button
                        onClick={anotherInterview}
                        className="w-60 mt-10 bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Prepare Another Interview
                    </button>
                )
            }
            
            {interviewError ? 
                (
                <p className="p-5 text-gray-700 mt-4">
                    Ready for more interview practice?{' '}
                    <Link href="/pricing" className="text-blue-600 hover:underline">
                      Unlock Premium
                    </Link>{' '}
                    and practice as much as you need!
                </p>
                ):(
                null
                )
            }
        </div>
    );
};

export default InterviewReady;
