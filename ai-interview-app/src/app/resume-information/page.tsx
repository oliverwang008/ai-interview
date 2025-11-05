'use client';

import React, { useState, useEffect } from 'react';
import { collection, addDoc, setDoc, doc, getFirestore, getDocs, where, query, updateDoc, deleteDoc } from 'firebase/firestore';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { deleteObject, getDownloadURL, getStorage, listAll, ref, uploadBytesResumable } from 'firebase/storage';
import { useRouter } from 'next/navigation';
import FileUploadButton from '@/components/FileUploadButton';
import Loading from '@/components/Loading';
import { analytics, logEvent } from '@/firebase';
import PrivacyPolicy from '@/components/PrivacyPolicy';
import { extractTextFromPDF } from '@/lib/pdfToText';
import { generateCoverLetter, reformatResume } from '@/lib/openai';
import { fetchUserExpiry, fetchUserPremium } from '@/lib/userData';

interface PdfDocument {
    id: string;
    name: string;
    url: string;
}

const auth = getAuth();
const storage = getStorage();
const db = getFirestore();

const ResumeInformation: React.FC = () => {
    const [jobTitle, setJobTitle] = useState('');
    const [isClient, setIsClient] = useState(false);
    const [companyName, setCompanyName] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [outputOption, setOutputOption] = useState('');
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [userPremium, setUserPremium] = useState(false);
    const [userExpiry, setUserExpiry] = useState(Date.now() - 60000);
    const [resumeUrl, setResumeUrl] = useState<string | null>(null);
    const router = useRouter();
    const [pdfDocuments, setPdfDocuments] = useState<PdfDocument[]>([]);
    const [fileLoading, setFileLoading] = useState(false);
    const [agreePrivacy, setAgreePrivacy] = useState(false);
    const [companyError, setCompanyError] = useState('');
    const [jobTitleError, setJobTitleError] = useState('');
    const [jobDescError, setJobDescError] = useState('');
    const [resumeError, setResumeError] = useState('');
    const [privacyError, setPrivacyError] = useState('');
    const [outputError, setOutputError] = useState('');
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
                if (await fetchUserExpiry(user.uid)) {
                    setUserExpiry(await fetchUserExpiry(user.uid));
                }
            }
        }
        setPremium();
    }, [user]);

    const handleSubmit = async () => {
        if (analytics) {
            logEvent(analytics, 'generate_resume');
        }
        try {
            if (!companyName || !pdfDocuments.length || !jobDescription || !agreePrivacy || !outputOption || !jobTitle) {
                if (!companyName) {
                    setCompanyError('Please provide company name');
                } else {
                    setCompanyError('');
                }
                if (!jobTitle) {
                    setJobTitleError('Please provide job title');
                } else {
                    setJobTitleError('');
                }
                if (pdfDocuments.length <= 0) {
                    setResumeError('Please upload your resume for enhancement');
                } else {
                    setResumeError('');
                }
                if (!jobDescription) {
                    setJobDescError('Please provide job description');
                } else {
                    setJobDescError('');
                }
                if (!agreePrivacy) {
                    setPrivacyError('Please check the privacy policy to proceed');
                } else {
                    setPrivacyError('');
                }
                if (!outputOption) {
                    setOutputError('Please select an output option');
                } else {
                    setOutputError('');
                }
                return;
            } else {
                let generatedCoverLetter = '';
                let resumeContentValue = '';
                setLoading(true);
                if (resumeUrl) {
                    resumeContentValue = resumeContentValue = await extractTextFromPDF(resumeUrl);;
                }
                generatedCoverLetter = await generateCoverLetter(resumeContentValue, companyName, jobTitle, jobDescription);
                if (user && (resumeUrl || jobDescription)) {
                    await setDoc(doc(db, "coverLetter", user.uid), {
                        "jobTitle": jobTitle,
                        "companyName": companyName,
                        "jobDescription": jobDescription,
                        "coverLetter": generatedCoverLetter,
                        "timestamp": new Date(),
                    });
                }
                if (outputOption === 'Yes') {
                    let generatedResume = '';
                    generatedResume = await reformatResume(resumeContentValue, companyName, jobTitle, jobDescription);
                    
                    if (user && (resumeUrl || jobDescription)) {
                        await setDoc(doc(db, "resume", user.uid), {
                            "jobTitle": jobTitle,
                            "companyName": companyName,
                            "jobDescription": jobDescription,
                            "resume": generatedResume,
                            "timestamp": new Date(),
                        });
                    }
                    
                }
                

            }
            router.push('/resume-builder')
            
        } catch (error) {
            console.error('Error submit:', error);
        } finally {
            //setLoading(false);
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
            // Only fetch documents where userId == current user.uid
            const q = query(collection(db, 'pdfs'), where('userId', '==', user.uid));
            const querySnapshot = await getDocs(q);

            const documents: PdfDocument[] = querySnapshot.docs.map((doc) => {
            const data = doc.data();
            return {
                id: doc.id,
                name: data.name,
                url: data.url,
            };
            });

            setPdfDocuments(documents);
            setResumeError('');
        } catch (error) {
            console.error('Error fetching PDFs:', error);
        } finally {
            setFileLoading(false);
        }
    };

    const handleDeletePdf = async (docId: string, fileName: string) => {
        try {
            if (!user) return;
            setFileLoading(true);

            // 1. Delete from Firestore
            await deleteDoc(doc(db, 'pdfs', docId));

            // 2. Delete from Storage
            const fileRef = ref(storage, `pdfs/${user.uid}/${fileName}`);
            await deleteObject(fileRef);

            // 3. Refresh list
            fetchPdfs();
            setResumeUrl(null);
        } catch (error) {
            console.error('Error deleting PDF:', error);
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
        return <Loading message="Working on your documents... this might take a minute or two, please do not refresh or close your browser" />;
    }

    const handleCloseDialog = () => {
        setIsDialogOpen(false);
    };

    const showPrivacyPolicy = async () => {
        setIsDialogOpen(true);
    };

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Tell Us About The Job You&apos;re Applying For</h2>
            <div className="pb-3">
                <label className="block text-m font-medium text-gray-700">Company Name{<span style={{ color: 'red' }}> *</span>}</label>
                <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-1 block w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-indigo-500"
                    style={{ borderColor: '#D3D3D3', backgroundColor: 'white' }}
                    required
                />
                {companyError && (<p className="text-red-500">{companyError}</p>)}
            </div>
            <div className="pb-3">
                <label className="block text-m font-medium text-gray-700">Job Title{<span style={{ color: 'red' }}> *</span>}</label>
                <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="mt-1 block w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-indigo-500"
                    style={{ borderColor: '#D3D3D3', backgroundColor: 'white' }}
                    required
                />
                {jobTitleError && (<p className="text-red-500">{jobTitleError}</p>)}
            </div>
            <div className="mb-3">
                <label className="block text-m font-medium text-gray-700">Job Description{<span style={{ color: 'red' }}> *</span>}</label>
                <textarea
                    spellCheck="false"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Input or paste the job description here"
                    className="w-full h-64 border p-2 rounded"
                    style={{ borderColor: '#D3D3D3', backgroundColor: 'white' }}
                />
            </div>
            {jobDescError && (<p className="text-red-500">{jobDescError}</p>)}
            {fileLoading ? (
                <p>Loading...</p>
            ) : (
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
                        <div>No resume uploaded yet.</div>
                    )}
                    {pdfDocuments.length > 0 ? (
                        <button
                        onClick={() => handleDeletePdf(pdfDocuments[0].id, pdfDocuments[0].name)}
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                        >
                        Delete
                        </button>
                    ) : (
                        <FileUploadButton handleUpload={handleUpload} />
                    )}
                </div>
            )}
            {resumeError && (<p className="text-red-500">{resumeError}</p>)}
            <div className="pb-3 mt-3">
                <label className="block text-m font-medium text-gray-700">Output Options</label>
                <select
                    value={outputOption}
                    onChange={(e) => setOutputOption(e.target.value)} // Set string value directly
                    className="mt-1 block w-full rounded-md border p-2 focus:border-indigo-500 focus:ring-indigo-500"
                    style={{ borderColor: '#D3D3D3', backgroundColor: 'white' }}
                    >
                    <option value=''>Select Output</option>
                    {userPremium && (userExpiry > Date.now()) ? (
                        <>
                        <option value='Yes'>Cover Letter and Resume</option>
                        </>
                    ) : (
                        <>
                        <option value='No'>Cover Letter Only (Free)</option>
                        <option value='Yes' disabled>Cover Letter and Resume (Premium Only)</option>
                        </>
                    )}
                </select>
            </div>
            {outputError && (<p className="text-red-500">{outputError}</p>)}
            <div className="flex items-center mb-5 mt-5">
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
            {fileLoading ? (
                    <div>
                        <button
                            disabled
                            className="w-full bg-gray-500 text-white font-bold py-2 px-4 rounded mt-5"
                        >
                            Generate Enhanced Resume
                        </button>
                    </div>

                ) : (
                <div>
                    <button
                        onClick={handleSubmit}
                        disabled = {fileLoading}
                        className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-5"
                    >
                        Generate Enhanced Resume
                    </button>
                </div>
                )  
            }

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

export default ResumeInformation;