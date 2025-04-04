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