'use client';

import React, { useState } from "react";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { app } from '@/firebase';

const storage = getStorage(app);
const db = getFirestore(app);

export default function ResumeUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [questions, setQuestions] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const uploadResume = async () => {
    if (!file) return;
    setUploading(true);
    const storageRef = ref(storage, `resumes/${file.name}`);
    await uploadBytes(storageRef, file);
    const fileURL = await getDownloadURL(storageRef);

    // Store in Firestore
    const docRef = await addDoc(collection(db, "resumes"), {
      fileURL,
      timestamp: new Date(),
    });

    // Fetch AI-generated questions (Mock API Call for Now)
    const generatedQuestions = [
      "Tell me about yourself?",
      "What are your strengths?",
      "Why do you want this job?"
    ];

    setQuestions(generatedQuestions);
    setUploading(false);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <button
        onClick={uploadResume}
        disabled={uploading}
        className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
      >
        {uploading ? "Uploading..." : "Upload Resume"}
      </button>
      
      <div className="mt-4">
        <h2 className="text-lg font-semibold">Generated Questions</h2>
        <ul>
          {questions.map((q, idx) => (
            <li key={idx} className="mt-2">{q}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}