'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { analytics, auth, logEvent } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getResumeContent, getResumeName } from '@/lib/resumeData';
import Loading from '@/components/Loading';
import { fetchUserPremium } from '@/lib/userData';
import Link from 'next/link';



const ResumeBuilder: React.FC = () => {
    const router = useRouter();
    const [resumeName, setResumeName] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [userPremium, setUserPremium] = useState(false);
    const [resumeError, setResumeError] = useState(false);
    const [enhancedResume, setEnhancedResume] = useState('');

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
        const fetchResume = async () => {
            try {
                setLoading(true);
                setResumeName(await getResumeName(user.uid));
            } catch (error) {
                console.error('Error fetching QAs:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchResume();
    }, [user]);

    useEffect(() => {
        const setPremium = async () => {
            if(user) {
                setUserPremium(await fetchUserPremium(user.uid));
            }
        }
        setPremium();
       }, [user]);
    

    useEffect(() => {
        if (resumeName == null) {
            router.push('/interview-information');
        }
    }, [resumeName]);

    if (loading || !user) {
        return <Loading message="Loading..." />;
    }

    const anotherResume = () => {
        if (analytics) {
            logEvent(analytics, 'another_resume');
          }
        if (userPremium) {
            router.push('/resume-information');
        } else {
            setResumeError(true);
        }
        
    }

    const showResume = async () => {
        if(user) {
            setEnhancedResume(await getResumeContent(user.uid));
        }
        
    }

    return (
        <div className=" bg-gray-50 " style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'flex-start', height: '80vh'}}>
            <p className="p-5 text-xl font-semibold mb-6 text-gray-800 mt-30 mb-10" style={{ fontSize: '1.5rem' }}>Your Resume for {resumeName} is Generated</p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <div dangerouslySetInnerHTML={{ __html: enhancedResume }} />
            </div>
            
            <button
                onClick={showResume}
                className="w-60 mt-3 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                Show Resume
            </button>
            {resumeError ?
                (
                    <button
                        onClick={anotherResume}
                        className="w-60 mt-10 bg-gray-500 text-white font-bold py-2 px-4 rounded"
                    >
                        Generate Another Resume
                    </button>
                ) : (
                    <button
                        onClick={anotherResume}
                        className="w-60 mt-10 bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded"
                    >
                        Generate Another Resume
                    </button>
                )
            }
            
            {resumeError ? 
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

export default ResumeBuilder;
