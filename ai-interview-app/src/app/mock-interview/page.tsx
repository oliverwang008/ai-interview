'use client';

import React, { useState, useEffect } from 'react';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
//import { app } from '@/firebase';
import { generateInterviewQuestions } from '@/lib/openai'; // Adjust path
import { onAuthStateChanged, User } from 'firebase/auth';
import { saveQuestionsToFirestore } from '@/lib/questionData';
import { useRouter } from 'next/navigation';
import Loading from '@/components/Loading'; // Create this component

const auth = getAuth();
const db = getFirestore();


const ResumeQuestions: React.FC = () => {
  const [questionStatus, setQuestionStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const router = useRouter();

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

  const handleGenerateQuestions = async () => {
    if (!resumeUrl) return;
    setLoading(true);
    setQuestionStatus('');

    try {
      console.log(resumeUrl);
      const generatedQuestions = await generateInterviewQuestions(resumeUrl);
      setQuestionStatus("questions are ready")//'Questions are ready');
      if (user) {
        saveQuestionsToFirestore(user.uid, generatedQuestions);
      }
      
    } catch (error) {
      console.error('Error generating questions:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading message="Generating Questions... this might take a minute or two" />;
  }

  return (
    <div className="p-4">
      {user ? (
        <div>
          {questionStatus == "" ? (
          <button
            onClick={handleGenerateQuestions}
            disabled={!resumeUrl}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2"
          >
            Generate Interview Questions
          </button>
          ) : (
            <div>
              <p>{questionStatus}</p>
              <button
                onClick={() => router.push('/interview-questions')}
                disabled={!resumeUrl}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2"
              >
                Start Interview
              </button>
            </div>
          )}
        </div>
      ) : (
        <p>Please log in to generate questions.</p>
      )}
    </div>
  );
};

export default ResumeQuestions;
