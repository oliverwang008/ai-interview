'use client'
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getResumeContent, getResumeName } from '@/lib/resumeData';
import Loading from '@/components/Loading';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';


const DownloadableResume: React.FC = () => {
    const router = useRouter();
    const [resumeName, setResumeName] = useState('');
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [enhancedResume, setEnhancedResume] = useState('');
    const resumeRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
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

    const showResume = async () => {
        if(user) {
            const htmlContent = await getResumeContent(user.uid);
            const startIndex = 7
            const endIndex = htmlContent.length - 3;
            setEnhancedResume(htmlContent.slice(startIndex,endIndex));
            openDialog();
        }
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

    const downloadPdf = async () => {
        let html = '';
        if(user) {
            const htmlContent = await getResumeContent(user.uid);
            const startIndex = 7
            const endIndex = htmlContent.length - 3;
            html = htmlContent.slice(startIndex,endIndex);
        }
        const element: HTMLDivElement = document.createElement('div');
        element.innerHTML = html;
        document.body.appendChild(element); // Append to the DOM to render styles
    
        try {
          const canvas: HTMLCanvasElement = await html2canvas(element, {
            scale: window.devicePixelRatio, // Increase resolution for better quality
          });
          const imgData: string = canvas.toDataURL('image/png');
          const pdf: jsPDF = new jsPDF('p', 'mm', 'a4');
          const imgWidth: number = pdf.internal.pageSize.getWidth();
          const imgHeight: number = (canvas.height * imgWidth) / canvas.width;
          pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
          pdf.save('downloaded.pdf');
        } catch (error) {
          console.error('Error converting HTML to canvas:', error);
        } finally {
          if (document.body.contains(element)) { // Check if element is still in the DOM
            document.body.removeChild(element); // Clean up the temporary element
          }
        }
    };

    const openDialog = () => {
        setIsOpen(true);
      };
    
      const closeDialog = () => {
        setIsOpen(false);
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
        {isOpen && (
            <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center">
                <div className="bg-white rounded-md h-4/5 overflow-auto" style={{ padding: '2cm' }}>
                    <div className="absolute top-2 left-2">
                        <button
                            onClick={downloadPdf}
                            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Download
                        </button>
                    </div>
                    
                    <div className="absolute top-2 right-2">
                        <button
                            onClick={closeDialog}
                            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Close
                        </button>
                    </div>
                    <div ref={resumeRef} style={{ width: '21cm', height: '29.7cm' }} dangerouslySetInnerHTML={{ __html: enhancedResume }} />
                </div>
            </div>
        )}
        </div>
    );
};

export default DownloadableResume;
