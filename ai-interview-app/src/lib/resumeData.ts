import { doc, getDoc } from "firebase/firestore";
import { db } from '@/firebase'; // Your Firebase initialization

export async function getResumeName(uid: string) {
  const resumeDocRef = doc(db, 'resume', uid);
  const resumeDocSnap = await getDoc(resumeDocRef);
  if (resumeDocSnap.exists()) {
    return resumeDocSnap.data().companyName;
  } else {
    console.log('resumeName not found.');
    return null;
  }
}

export async function getResumeContent(uid: string) {
  const resumeDocRef = doc(db, 'resume', uid);
  const resumeDocSnap = await getDoc(resumeDocRef);
  if (resumeDocSnap.exists()) {
    
    return resumeDocSnap.data().resume;
  } else {
    console.log('Resume document not found.');
    return null;
  }
}

export async function getCoverLetterName(uid: string) {
  const coverLetterDocRef = doc(db, 'coverLetter', uid);
  const coverLetterDocSnap = await getDoc(coverLetterDocRef);
  if (coverLetterDocSnap.exists()) {
    return coverLetterDocSnap.data().companyName;
  } else {
    console.log('coverLetterName not found.');
    return null;
  }
}

export async function getCoverLetterContent(uid: string) {
  const coverLetterDocRef = doc(db, 'coverLetter', uid);
  const coverLetterDocSnap = await getDoc(coverLetterDocRef);
  if (coverLetterDocSnap.exists()) {
    
    return coverLetterDocSnap.data().coverLetter;
  } else {
    console.log('coverLetter document not found.');
    return null;
  }
}