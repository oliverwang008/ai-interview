'use client';

import React, { useEffect, useState } from 'react';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore, collection, addDoc, getDocs } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { app } from '../firebase'; // Adjust the path
import { onAuthStateChanged, signOut, User } from 'firebase/auth';

const storage = getStorage(app);
const db = getFirestore(app);
const auth = getAuth(app);

interface PdfDocument {
  id: string;
  name: string;
  url: string;
}

const PdfUploadDownload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [pdfDocuments, setPdfDocuments] = useState<PdfDocument[]>([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
      
      return () => unsubscribe();
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || !user) return;
    setLoading(true);

    try {
      const storageRef = ref(storage, `pdfs/${user.uid}/${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);

      await addDoc(collection(db, 'pdfs'), {
        userId: user.uid,
        name: file.name,
        url: downloadURL,
        timestamp: new Date(),
      });

      fetchPdfs(); // Refresh the list after upload
    } catch (error) {
      console.error('Error uploading PDF:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPdfs = async () => {
    if (!user) return;
    setLoading(true);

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
    } catch (error) {
      console.error('Error fetching PDFs:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (user) {
      fetchPdfs();
    }
  }, [user]);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="p-4">
      <input type="file" onChange={handleFileChange} accept="application/pdf" />
      <button onClick={handleUpload} disabled={!file || loading} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2">
        Upload PDF
      </button>

      <div className="mt-4">
        {pdfDocuments.length > 0 ? (
          <ul>
            {pdfDocuments.map((doc) => (
              <li key={doc.id} className="mb-2">
                <a href={doc.url} download={doc.name} className="text-blue-600 hover:underline">
                  {doc.name}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>No PDFs uploaded yet.</p>
        )}
      </div>
    </div>
  );
};

export default PdfUploadDownload;