'use client'
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, analytics, logEvent } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getCoverLetterContent, getResumeContent, getResumeName } from '@/lib/resumeData';
import { fetchUserExpiry, fetchUserPremium } from '@/lib/userData';
import Loading from '@/components/Loading';
import Link from 'next/link';


const DownloadableResume: React.FC = () => {
    const router = useRouter();
    const [resumeName, setResumeName] = useState('');
    const [coverLetterName, setCoverLetterName] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [userPremium, setUserPremium] = useState(false);
    const [userExpiry, setUserExpiry] = useState(Date.now() - 60000);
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
        if (!user) return;
        const fetchResume = async () => {
            try {
                setLoading(true);
                setCoverLetterName(await getResumeName(user.uid));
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
        if (coverLetterName == null && resumeName == null) {
            router.push('/resume-information');
        }
    }, [coverLetterName]);

    if (loading || !user) {
        return <Loading message="Loading..." />;
    }

    const handleDownloadPdfCoverLetter = async () => {
        if (analytics) {
            logEvent(analytics, 'download_pdf_coverletter');
        }
        setIsDownloading(true);
        let html = '';
        if(user) {
            const htmlContent = await getCoverLetterContent(user.uid);
            const startIndex = 7
            const endIndex = htmlContent.length - 3;
            html = htmlContent.slice(startIndex,endIndex);
        }

        const res = await fetch('https://pdf-generator-api-111262394952.us-west2.run.app/generate-pdf', {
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
        a.download = 'coverletter-aiofferme.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
        setIsDownloading(false);
    };

    const handleDownloadWordCoverLetter = async () => {
        if (analytics) {
            logEvent(analytics, 'download_word_coverletter');
        }
        setIsDownloading(true);
        let html = '';
        if(user) {
            const htmlContent = await getCoverLetterContent(user.uid);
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
        a.download = 'coverletter-aiofferme.docx';
        a.click();
        window.URL.revokeObjectURL(url);
        setIsDownloading(false);
    };
      
    const handleDownloadPdfResume = async () => {
        if (analytics) {
            logEvent(analytics, 'download_pdf_resume');
        }
        setIsDownloading(true);
        let html = '';
        if(user) {
            const htmlContent = await getResumeContent(user.uid);
            const startIndex = 7
            const endIndex = htmlContent.length - 3;
            html = htmlContent.slice(startIndex,endIndex);
        }

        const res = await fetch('https://pdf-generator-api-111262394952.us-west2.run.app/generate-pdf', {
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
        a.download = 'resume-aiofferme.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
        setIsDownloading(false);
    };

    const handleDownloadWordResume = async () => {
        if (analytics) {
            logEvent(analytics, 'download_word_resume');
        }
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
                <div className="text-green-500 text-6xl mb-4 mt-30">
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
                <p className="text-2xl font-semibold mb-6">Your Documents for {resumeName} are Generated :)</p>
                {
                isDownloading? 
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'flex-start' }}>
                    <div style={{ border: '4px solid #f3f3f3', borderTop: '4px solid #3498db', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 2s linear infinite', marginBottom: '20px' }}></div>
                    <p style= {{color: 'gray'}}>Downloading...</p>
                    <style jsx global>{`
                        @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                        }
                    `}</style>
                </div>
                : userPremium && (userExpiry > Date.now()) ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'flex-start' }}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-6">
                            <button
                                onClick={handleDownloadPdfCoverLetter}
                                disabled={isDownloading}
                                className="w-70 bg-green-600 hover:bg-green-800 text-white font-bold py-2 px-4 rounded"
                            >
                                {isDownloading ? 'Downloading...' : 'Download Cover Letter (PDF)'}
                            </button>
                            <button
                                onClick={handleDownloadPdfResume}
                                disabled={isDownloading}
                                className="w-70 bg-green-600 hover:bg-green-800 text-white font-bold py-2 px-4 rounded"
                            >
                                {isDownloading ? 'Downloading...' : 'Download Resume (PDF)'}
                            </button>
                            <button
                                onClick={handleDownloadWordCoverLetter}
                                disabled={isDownloading}
                                className="w-70 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            >
                                {isDownloading ? 'Downloading...' : 'Download Cover Letter (Word)'}
                            </button>
                            <button
                                onClick={handleDownloadWordResume}
                                disabled={isDownloading}
                                className="w-70 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            >
                                {isDownloading ? 'Downloading...' : 'Download Resume (Word)'}
                            </button>
                        </div>
                    </div>
                    ):(
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'flex-start' }}>
                        <button
                            onClick={handleDownloadPdfCoverLetter}
                            disabled={isDownloading}
                            className="w-70 mt-3 bg-green-600 hover:bg-green-800 text-white font-bold py-2 px-4 rounded"
                        >
                            {isDownloading ? 'Downloading...' : 'Download Cover Letter (PDF)'}
                        </button>
                        <button
                            onClick={handleDownloadWordCoverLetter}
                            disabled={isDownloading}
                            className="w-70 mt-6 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            {isDownloading ? 'Downloading...' : 'Download Cover Letter (Word)'}
                        </button>
                        <p className="p-5 text-gray-700 mt-6">
                            How about your resume?{' '}
                            <Link href="/pricing" className="text-blue-600 hover:underline">
                            Unlock Premium
                            </Link>{' '}
                            to save time and stand out with a resume tailored for your dream role!
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default DownloadableResume;
