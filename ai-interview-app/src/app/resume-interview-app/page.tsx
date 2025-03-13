'use client';

import React, { useState } from 'react';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { app } from '@/firebase'; // Adjust path
import { generateInterviewQuestions, generateSampleAnswers } from '@/lib/openai'; // Adjust path
import Loading from '@/components/Loading';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';

const storage = getStorage(app);
const db = getFirestore(app);
const auth = getAuth(app);

interface QuestionAnswerPair {
  question: string;
  audioUrl: string;
  answer: string;
}

const ResumeInterviewApp: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [questions, setQuestions] = useState<QuestionAnswerPair[]>([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || !user) return;
    setLoading(true);

    try {
      const storageRef = ref(storage, `resumes/${user.uid}/${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);

      const generatedQuestions = await generateInterviewQuestions(downloadURL);
      const questionArray: QuestionAnswerPair[] = [];

      for (const question of generatedQuestions) {
        // Here, replace with logic to generate audio and get its URL.
        // For simplicity, using a placeholder audio URL.
        const audioUrl = 'placeholder_audio_url.mp3';

        const sampleAnswer = await generateSampleAnswers(question, downloadURL);

        questionArray.push({ question, audioUrl, answer: sampleAnswer });
      }

      setQuestions(questionArray);

      // Store in Firestore
      await addDoc(collection(db, 'interviews'), {
        userId: user.uid,
        resumeUrl: downloadURL,
        questions: questionArray.map((q) => ({
          question: q.question,
          audioUrl: q.audioUrl,
          answer: q.answer
        })),
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading message="Generating Questions..." />;
  }

  return (
    <div className="p-4">
      <input type="file" onChange={handleFileChange} accept="application/pdf" />
      <button onClick={handleUpload} disabled={!file || loading} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2">
        Generate Questions
      </button>

      {questions.length > 0 && (
        <div className="mt-4">
          {questions.map((qa, index) => (
            <div key={index} className="mb-4 p-4 border rounded">
              <p className="font-bold">{qa.question}</p>
              <audio controls src={qa.audioUrl} />
              <p className="mt-2">Sample Answer: {qa.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResumeInterviewApp;