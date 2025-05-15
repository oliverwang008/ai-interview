'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getResumeContent, getResumeName } from '@/lib/resumeData';
import Loading from '@/components/Loading';


const DownloadableResumeWord: React.FC = () => {
    const router = useRouter();
    const [resumeName, setResumeName] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);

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
        if (resumeName == null) {
            router.push('/resume-information');
        }
    }, [resumeName]);

    if (loading || !user) {
        return <Loading message="Loading..." />;
    }
      
    const handleDownload = async () => {
        setIsDownloading(true);
        let html = '';
        if(user) {
            const htmlContent = await getResumeContent(user.uid);
            const startIndex = 7
            const endIndex = htmlContent.length - 3;
            html = htmlContent.slice(startIndex,endIndex);
        }

        const res = await fetch('https://word-generator-api-111262394952.us-west2.run.app/generate-docx', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
        },
            body: JSON.stringify({ html }),
        });

        if (!res.ok) {
            alert('Failed to generate PDF');
            return;
        }

        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'resume-aiofferme.docx';
        a.click();
        window.URL.revokeObjectURL(url);
        setIsDownloading(false);
    };

    return (
        <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-5 min-h-screen">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'flex-start' }}>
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
            <p className="text-2xl font-semibold mb-6">Your Resume for {resumeName} is Generated</p>
            <button
                onClick={handleDownload}
                disabled={isDownloading}
                className={isDownloading ? "w-60 mt-3 bg-gray-500 text-white font-bold py-2 px-4 rounded" : "w-60 mt-3 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"}
            >
                {isDownloading ? 'Downloading...' : 'Download Resume'}
            </button>
            
        </div>
        </div>
    );
};

export default DownloadableResumeWord;
