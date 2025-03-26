import { doc, getDoc } from "firebase/firestore";
import { db } from '@/firebase'; // Your Firebase initialization

export async function getCompanyName(uid: string) {
  const questionDocRef = doc(db, 'questions', uid);
  const questionDocSnap = await getDoc(questionDocRef);
  if (questionDocSnap.exists()) {
    return questionDocSnap.data().companyName;
  } else {
    console.log('companyName not found.');
    return null;
  }
}

export async function getQuestionNumber(uid: string) {
  const questionDocRef = doc(db, 'questions', uid);
  const questionDocSnap = await getDoc(questionDocRef);
  if (questionDocSnap.exists()) {
    return questionDocSnap.data().questionNumber;
  } else {
    console.log('companyName not found.');
    return 2;
  }
}

export async function getQA(uid: string) {
  const questionDocRef = doc(db, 'questions', uid);
  const questionDocSnap = await getDoc(questionDocRef);
  if (questionDocSnap.exists()) {
    
    return questionDocSnap.data().QA;
  } else {
    console.log('Question document not found.');
    return null;
  }
}