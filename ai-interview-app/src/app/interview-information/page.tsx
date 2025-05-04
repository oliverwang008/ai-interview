'use client';

import React, { useState, useEffect } from 'react';
import { collection, addDoc, setDoc, doc, getFirestore, getDocs, where, query, updateDoc } from 'firebase/firestore';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { deleteObject, getDownloadURL, getStorage, listAll, ref, uploadBytesResumable } from 'firebase/storage';
import { extractTextFromPDF } from '@/lib/pdfToText'; // Adjust path
import { useRouter } from 'next/navigation';
import Select from 'react-select';
import FileUploadButton from '@/components/FileUploadButton';
import Loading from '@/components/Loading';
import { fetchUserPremium } from '@/lib/userData';
import { analytics, logEvent } from '@/firebase';
import PrivacyPolicy from '@/components/PrivacyPolicy';

interface IndustryOption {
    value: string;
    label: string;
}

interface PdfDocument {
    id: string;
    name: string;
    url: string;
}

const auth = getAuth();
const storage = getStorage();
const db = getFirestore();

const industries: IndustryOption[] = [
  { value: 'technology', label: 'Technology' },
  { value: 'finance', label: 'Finance' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'education', label: 'Education' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'retail', label: 'Retail' },
  { value: 'hospitality', label: 'Hospitality' },
  { value: 'construction', label: 'Construction' },
  { value: 'agriculture', label: 'Agriculture' },
  { value: 'energy', label: 'Energy' },
  // Add more industries as needed
];

const InterviewInformation: React.FC = () => {
    const [selectedIndustry, setSelectedIndustry] = useState<IndustryOption | null>(null);
    const [isClient, setIsClient] = useState(false);
    const [companyName, setCompanyName] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [userPremium, setUserPremium] = useState(false);
    const [resumeUrl, setResumeUrl] = useState<string | null>(null);
    const [questionNumber, setQuestionNumber] = useState("");
    const router = useRouter();
    const [pdfDocuments, setPdfDocuments] = useState<PdfDocument[]>([]);
    const [fileLoading, setFileLoading] = useState(false);
    const [agreePrivacy, setAgreePrivacy] = useState(false);
    const [companyError, setCompanyError] = useState('');
    const [resumeError, setResumeError] = useState('');
    const [questionError, setQuestionError] = useState('');
    const [privacyError, setPrivacyError] = useState('');
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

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
            }
        }
        setPremium();
    }, [user]);


    async function getInterviewQuestions(
        resumeContent: string,
        companyName: string,
        industry: string,
        jobDescription: string,
        questionNumber: string
    ): Promise<string> {
        try {
            const response = await fetch('/api/generate-interview', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    resumeContent,
                    companyName,
                    industry,
                    jobDescription,
                    questionNumber,
                }),
            });
        
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        
            const data = await response.json(); // Parse the JSON response
        
            if (typeof data === 'string') {
                return data; // Return the string
            }
            else{
                throw new Error("Unexpected response type. Expected a string.");
            }
        
        } catch (error: unknown) {
            console.error('Error generating interview questions:', error);
            throw error; // Re-throw the error to be handled by the caller
        }
    }

    const handleSubmit = async () => {
        if (analytics) {
            logEvent(analytics, 'generate_interview');
        }
        setLoading(true);
        let generatedQuestions = '';
        let industryValue = '';
        let resumeContentValue = '';
        try {
            if (!companyName || ((pdfDocuments.length <= 0 && !jobDescription) || questionNumber == "" || !agreePrivacy)) {
                if (!companyName) {
                    setCompanyError('Please provide company name');
                }
                if (pdfDocuments.length <= 0 && !jobDescription) {
                    setResumeError('Please either input the job description or upload your resume');
                }
                if (questionNumber == "") {
                    setQuestionError('Please choose the number of questions for your interview');
                } if (!agreePrivacy) {
                    setPrivacyError('Please check the privacy policy to proceed');
                }
                return;
            } else {
                if (selectedIndustry) {
                    industryValue = selectedIndustry.value;
                }
                if (resumeUrl) {
                    resumeContentValue = await extractTextFromPDF(resumeUrl);
                }
                generatedQuestions = await getInterviewQuestions(resumeContentValue, companyName, industryValue, jobDescription, questionNumber);
            }
            if (user && (resumeUrl || jobDescription)) {
                await setDoc(doc(db, "questions", user.uid), {
                    "industry": selectedIndustry? selectedIndustry.value : '',
                    "companyName": companyName,
                    "questionNumber": questionNumber,
                    "jobDescription": jobDescription,
                    "QA": generatedQuestions,
                    "timestamp": new Date(),
                });
            }
            router.push('/interview-ready')
        } catch (error) {
            console.error('Error submit:', error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleUpload = async (selectedFile : File) => {
        if (analytics) {
            logEvent(analytics, 'upload_resume');
        }
        if (!selectedFile || !user) return;
        setFileLoading(true);

        try {
            const userFolderRef = ref(storage, `pdfs/${user.uid}/`);
    
            // 1. List existing files
            const fileList = await listAll(userFolderRef);
    
            // 2. Delete existing files
            await Promise.all(fileList.items.map((itemRef) => deleteObject(itemRef)));
    
            // 3. Upload the new file
            const storageRef = ref(storage, `pdfs/${user.uid}/${selectedFile.name}`);
            const snapshot = await uploadBytesResumable(storageRef, selectedFile);
            const downloadURL = await getDownloadURL(snapshot.ref);
    
            // 4. Update Firestore
            const q = query(collection(db, 'pdfs'), where('userId', '==', user.uid));
            const querySnapshot = await getDocs(q);
    
            if (!querySnapshot.empty) {
                // Update the existing document with the new URL and name
                const doc = querySnapshot.docs[0];
                await updateDoc(doc.ref, {
                    name: selectedFile.name,
                    url: downloadURL,
                    timestamp: new Date(),
                });
            } else {
                // Add a new document if it doesn't exist
                await addDoc(collection(db, 'pdfs'), {
                    userId: user.uid,
                    name: selectedFile.name,
                    url: downloadURL,
                    timestamp: new Date(),
                });
            }
    
            fetchPdfs(); // Refresh the list after upload
        } catch (error) {
            console.error('Error uploading PDF:', error);
        } finally {
            setFileLoading(false);
        }
    };

    const fetchPdfs = async () => {
        if (!user) return;
        setFileLoading(true);

        try {
            const querySnapshot = await getDocs(collection(db, 'pdfs'));
            const documents: PdfDocument[] = [];
            querySnapshot.forEach((doc) => {
            const data = doc.data();
            if (data.userId === user.uid) {
                documents.push({ id: doc.id, name: data.name, url: data.url });
            }
            });
            setPdfDocuments(documents);
            setResumeError('');
        } catch (error) {
            console.error('Error fetching PDFs:', error);
        } finally {
            setFileLoading(false);
        }
    };

    React.useEffect(() => {
    if (user) {
        fetchPdfs();
    }
    }, [user]);

    useEffect(() => {
        if (!user) return;
        const fetchResumeUrl = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, 'pdfs'));
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    if (data.userId === user.uid) {
                    setResumeUrl(data.url);
                    }
                });
            } catch (error) {
            console.error('Error fetching PDFs:', error);
            } finally {
            setLoading(false);
            }
        };
    
        fetchResumeUrl();
    }, [user]);

    useEffect(() => {
        if(pdfDocuments.length > 0) {
            setResumeUrl(pdfDocuments[0].url);
        }
    }, [pdfDocuments]);

    if (!isClient) {
        return <Loading message="Loading Page..." />;
    }

    if (loading) {
        return <Loading message="Generating Questions... this might take a minute or two, please do not refresh or close your browser" />;
    }

    const handleCloseDialog = () => {
        setIsDialogOpen(false);
    };

    const showPrivacyPolicy = async () => {
        setIsDialogOpen(true);
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Tell Us About Your Interview</h2>
            <div className="pb-3">
                <label className="block text-m font-medium text-gray-700">Company Name</label>
                <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-1 block w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-indigo-500"
                    style={{ borderColor: '#D3D3D3', backgroundColor: 'white' }}
                />
                {companyError && (<p className="text-red-500">{companyError}</p>)}
            </div>
            <div className="pb-3">
                <label className="block text-m font-medium text-gray-700">Industry (Optional)</label>
                <Select
                    value={selectedIndustry}
                    onChange={(option) => setSelectedIndustry(option)}
                    options={industries}
                    isSearchable
                    placeholder="Select Industry"
                />
            </div>
            <div className="mb-3">
                <label className="block text-m font-medium text-gray-700">Job Description (Optional if resume is provided)</label>
                <textarea
                    spellCheck="false"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Input the job description here"
                    className="w-full h-64 border p-2 rounded"
                    style={{ borderColor: '#D3D3D3', backgroundColor: 'white' }}
                />
            </div>
            {resumeError && (<p className="text-red-500">{resumeError}</p>)}
            {fileLoading ? (
                <p>Loading File...</p>
            ) : (
                <div>
                    <div className="flex justify-between items-center">
                        {pdfDocuments.length > 0 ? (
                            <div>
                            {pdfDocuments.map((doc) => (
                                <a href={doc.url} download={doc.name} className="text-blue-600 hover:underline" key={doc.name}>
                                {doc.name}
                                </a>
                            ))}
                            </div>
                        ) : (
                            <div>No PDFs uploaded yet.</div>
                        )}
                        <FileUploadButton handleUpload={handleUpload} />
                    </div>
                </div>
            )}
            <div className="pb-3 mt-3">
                <label className="block text-m font-medium text-gray-700">Number of Questions</label>
                <select
                    value={questionNumber}
                    onChange={(e) => setQuestionNumber(e.target.value)} // Set string value directly
                    className="mt-1 block w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-indigo-500"
                    style={{ borderColor: '#D3D3D3', backgroundColor: 'white' }}
                    >
                    <option value="">Select Questions</option>
                    <option value="2">2 Questions</option>
                    {userPremium ? (
                        <>
                        <option value="7">7 Questions</option>
                        <option value="10">10 Questions</option>
                        <option value="15">15 Questions</option>
                        </>
                    ) : (
                        <>
                        <option value="7" disabled>7 Questions (Premium Only)</option>
                        <option value="10" disabled>10 Questions (Premium Only)</option>
                        <option value="15" disabled>15 Questions (Premium Only)</option>
                        </>
                    )}
                </select>
            </div>
            {questionError && (<p className="text-red-500">{questionError}</p>)}
            <div className="flex items-center mb-4">
                <input
                type="checkbox"
                id="agreePrivacy"
                checked={agreePrivacy}
                onChange={(e) => setAgreePrivacy(e.target.checked)}
                className="mr-2"
                />
                <label htmlFor="agreePrivacy" className="text-sm text-gray-600">
                I acknowledge that I have read and understood the <span
                                                                    onClick={showPrivacyPolicy}
                                                                    className="text-blue-600 hover:underline cursor-pointer"
                                                                    role="button" // Add role="button" for accessibility
                                                                    tabIndex={0} // Add tabIndex for keyboard navigation
                                                                    >
                                                                    Privacy Policy
                                                                    </span>
                </label>
            </div>
            {privacyError && (<p className="text-red-500">{privacyError}</p>)}
            {user && (
                fileLoading ? (
                    <div>
                        <button
                            onClick={handleSubmit}
                            disabled
                            className="w-full bg-gray-500 text-white font-bold py-2 px-4 rounded mt-5"
                        >
                            Generate Interview Questions
                        </button>
                    </div>

                ) : (
                <div>
                    <button
                        onClick={handleSubmit}
                        disabled = {fileLoading}
                        className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-5"
                    >
                        Generate Interview Questions
                    </button>
                </div>
                )

                
            )}
            {isDialogOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                <div className="bg-white p-6 rounded-md shadow-lg w-[500px]">
                    <div className="overflow-y-auto max-h-[80vh]">
                    <PrivacyPolicy />
                    <br/>
                    <div className="flex justify-between items-center">
                        <button onClick={handleCloseDialog} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2">
                            Close
                        </button>
                    </div>
                    </div>
                </div>
                </div>
            )}
        </div>
    );
};

export default InterviewInformation;