import { doc, setDoc } from "firebase/firestore";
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
        // Parse the JSON string into an array of objects
        const jsonData: { question: string; answer: string }[] = JSON.parse(JSON.parse(jsonString));
    
        if (!Array.isArray(jsonData) || jsonData.length === 0) {
          console.error("❌ Parsed JSON is not a valid array.");
          return;
        }
    
        // Convert JSON into Firestore key-value format
        const formattedData: Record<string, string> = {};
        jsonData.forEach((item, index) => {
          formattedData[`question${index + 1}`] = item.question;
          formattedData[`answer${index + 1}`] = item.answer;
        });
    
        // Save data to Firestore under collection "questions"
        await setDoc(doc(db, "questions", userId), formattedData);
    
        console.log(`✅ Questions successfully saved for user: ${userId}`);
    } catch (error) {
        console.error("❌ Error processing or saving questions:", error);
    }
};