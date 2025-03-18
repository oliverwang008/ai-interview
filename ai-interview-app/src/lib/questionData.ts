import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from '@/firebase'; // Your Firebase initialization

/**
 * Saves questions and answers to Firestore under the "questions" collection.
 * @param {string} userId - The ID of the user (used as the Firestore document ID).
 * @param {Array<{ question: string; answer: string }>} jsonData - Array of questions and answers.
 */
export const saveQuestionsToFirestore = async (
  userId: string,
  jsonString: string
): Promise<void> => {
    if (!userId || !jsonString) {
        console.error("❌ Invalid input: userId or jsonString is missing.");
        return;
    }
    
    try {
    
        // Save data to Firestore under collection "questions"
        await setDoc(doc(db, "questions", userId), {"QA": jsonString});
    
        console.log(`✅ Questions successfully saved for user: ${userId}`);
    } catch (error) {
        console.error("❌ Error processing or saving questions:", error);
    }
};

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