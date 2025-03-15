'use client';

import React, { useState } from 'react';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getAuth } from 'firebase/auth';
import { app } from '@/firebase';
import { summarizeDocument } from '@/lib/openai';
import Loading from '@/components/Loading';
import { onAuthStateChanged, User } from 'firebase/auth';

const storage = getStorage(app);
const auth = getAuth(app);

const PdfSummaryApp: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    console.log('no file');
    if (!file || !user) {
      return;
    }
    setLoading(true);
    setSummary('');

    try {
      const storageRef = ref(storage, `pdfs/${user.uid}/${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);

      const summaryText = await summarizeDocument(downloadURL);
      setSummary(summaryText);
    } catch (error) {
      console.error('Error:', error);
      setSummary('An error occurred while processing the PDF.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading message="Summarizing PDF..." />;
  }

  return (
    <div className="p-4">
      <input type="file" onChange={handleFileChange} accept="application/pdf" />
      <button onClick={handleUpload} disabled={!file || loading} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2">
        Summarize
      </button>

      {summary && (
        <div className="mt-4 p-4 border rounded">
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
};

export default PdfSummaryApp;