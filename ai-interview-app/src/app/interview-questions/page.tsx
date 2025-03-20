"use client";

import React, { useState, useEffect } from "react";
import { getAuth } from 'firebase/auth';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getQA } from "@/lib/questionData";
import { motion } from "framer-motion";
import { synthesizeSpeech } from '@/lib/textToSpeech';
import Loading from "@/components/Loading";

interface QA {
  question: string;
  answer: string;
}

const auth = getAuth();


export default function QuestionsPage() {
  const [index, setIndex] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [typedQuestion, setTypedQuestion] = useState("");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [questions, setQuestions] = useState<QA[]>([{question:"this is a test question, please press next to continue", answer: ""}]);
  const [currentQA, setCurrentQA] = useState<QA>({question:"", answer: ""});
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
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


  useEffect(() => {
    console.log("Index updated:", index);
    let realIndex = () => {
      if (index == 0) {
        return 0;
      } else {
        return index - 1;
      }
    }
    setCurrentQA(questions[realIndex()]);
  }, [index]);

  useEffect(() => {
    const fetchUrl = async () => {
      setLoading(true);
      const url = await synthesizeSpeech(currentQA.question);
      setAudioUrl(url);
      
    }
    fetchUrl();
    setLoading(false);
  }, [currentQA]);

  const showNextQuestion = async () => {
    setLoading(true);
    setTypedQuestion("");
    setTypedAnswer("");
    setShowQuestion(false);
    setShowAnswer(false);
    setIndex((index + 1) % (questions.length + 1));
    setLoading(false);
  };

  const revealQuestion = () => {
    setShowQuestion(true);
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
  }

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
      {currentQA.answer === "" ? (
        <div className="mt-6 flex gap-4">
          <p>Question will be displayed below</p>
        </div>
      ):(<div className="mt-6 flex gap-4">
          <p>Question {index}</p>
        </div>
      )}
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
      {currentQA.answer === "" ? (
        <div className="mt-6 flex gap-4">
            <button
            onClick={showNextQuestion}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            >
            Get Question
            </button>
        </div>
      ):(
        <div className="mt-6 flex gap-4">
          {!showQuestion && (
            <button
              onClick={revealQuestion}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
            >
              Show Question
            </button>
          )}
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
            Next Question
          </button>
          {audioUrl && (
            <div className="mt-4">
              <audio controls src={audioUrl} />
            </div>
          )}
        </div>
      )}
      
    </div>
  );
}