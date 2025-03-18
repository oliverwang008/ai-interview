"use client";

import React, { useState, useEffect } from "react";
import { getAuth } from 'firebase/auth';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getQA } from "@/lib/questionData";
import { motion } from "framer-motion";
import Loading from "@/components/Loading";

interface QA {
  question: string;
  answer: string;
}

const auth = getAuth();


export default function QuestionsPage() {
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [typedQuestion, setTypedQuestion] = useState("");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [questions, setQuestions] = useState<QA[]>([{question:"", answer: ""}]);
  const [currentQA, setCurrentQA] = useState<QA>({question:"", answer: ""});
  const [loading, setLoading] = useState(false);


    useEffect(() => {
        
        if (auth) {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        if(user){
            
        }
        
        return () => unsubscribe();
        }
    }, []);

    useEffect(() => {
        if (!user) return;
        const fetchQA = async () => {
        try {
            setLoading(true);
            const QAString = await getQA(user.uid);
            const jsonData: { question: string; answer: string }[] = JSON.parse(QAString);
    
            if (!Array.isArray(jsonData) || jsonData.length === 0) {
                console.error("❌ Parsed JSON is not a valid array.");
                return;
            }

            const loadedQuestions: React.SetStateAction<QA[]> = [];
        
            // Convert JSON into questions
            jsonData.forEach((item) => {
                loadedQuestions.push({question: item.question, answer: item.answer});
            });
            setQuestions(loadedQuestions);
        } catch (error) {
            console.error('Error fetching QAs:', error);
        } finally {
            setLoading(false);
        }
    };
    fetchQA();
  }, [user]);


  // Typing animation effect
  useEffect(() => {
    console.log(index);
    setTypedQuestion("");
    setTypedAnswer("");
    setShowAnswer(false);

    const questionInterval = setInterval(() => {
    setTypedQuestion((prev) => {
        if (prev.length < currentQA.question.length) {
        return currentQA.question.slice(0, prev.length + 1);
        } else {
        clearInterval(questionInterval);
        return prev;
        }
    });
    }, 30);

    return () => clearInterval(questionInterval);
  }, [index]);

  const showNextQuestion = () => {
    setIndex((prev) => (prev + 1) % questions.length);
    setCurrentQA(questions[index]);
    console.log(index);
     // Loop through questions
  };

  const revealAnswer = () => {
    setShowAnswer(true);

    const answerInterval = setInterval(() => {
      setTypedAnswer((prev) => {
        if (prev.length < currentQA.answer.length) {
          return currentQA.answer.slice(0, prev.length + 1);
        } else {
          clearInterval(answerInterval);
          return prev;
        }
      });
    }, 30);
  };

  if (loading || questions.length < 2) {
    return <Loading message="Preparing your interview" />;
  }

  return (
    <div className="flex flex-col items-left justify-top min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-2xl bg-gray-800 p-6 rounded-lg shadow-lg text-left">
        {/* Animated Question */}
        <motion.h2
          key={index}
          className="text-xl font-semibold mb-4 text-green-400"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {typedQuestion}
        </motion.h2>

        {/* Animated Answer */}
        {showAnswer && (
          <motion.p
            className="text-lg text-gray-300 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {typedAnswer}
          </motion.p>
        )}

        
      </div>
      {currentQA.question === "" ? (
        <div className="mt-6 flex gap-4">
            <button
            onClick={showNextQuestion}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            >
            Show Question
            </button>
        </div>
      ):(
        <div className="mt-6 flex gap-4">
          {!showAnswer && (
            <button
              onClick={revealAnswer}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
            >
              Show Sample Answer
            </button>
          )}
          <button
            onClick={showNextQuestion}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
          >
            Show Next Question
          </button>
        </div>
      )}
      
    </div>
  );
}