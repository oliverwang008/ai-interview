"use client";

import React, { useState, useEffect, useRef } from "react";
import { getAuth } from 'firebase/auth';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getQA, getCompanyName, getQuestionNumber } from "@/lib/questionData";
import { motion } from "framer-motion";
import { synthesizeSpeech } from '@/lib/textToSpeech';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/20/solid';
import Loading from "@/components/Loading";

interface QA {
  question: string;
  answer: string;
}

const auth = getAuth();


export default function QuestionsPage() {
  const [index, setIndex] = useState<number| null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [typedQuestion, setTypedQuestion] = useState("Welcome! We're excited to have you here today. Are you ready to answer some questions?");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [questions, setQuestions] = useState<QA[]>([{question:"this is a test question, please press next to continue", answer: ""}]);
  const [currentQA, setCurrentQA] = useState<QA>({question:"", answer: ""});
  const [questionNumber, setQuestionNumber] = useState(2);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const intervalRefQuestion = useRef<NodeJS.Timeout | null>(null);
  const intervalRefAnswer = useRef<NodeJS.Timeout | null>(null);


    useEffect(() => {
        if (auth) {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        
        return () => unsubscribe();
        }
    }, []);

    useEffect(() => {
        if (!user) return;
        const fetchQA = async () => {
        try {
            setLoading(true);
            setAudioUrl(await synthesizeSpeech(typedQuestion));

            setCompanyName(await getCompanyName(user.uid));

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
    const setNumber = async () => {
        if(user) {
            setQuestionNumber(await getQuestionNumber(user.uid));
        }
    }
    setNumber();
   }, [user]);


  useEffect(() => {
    if (index !== null) {
      setCurrentQA(questions[index]);
    }
  }, [index]);

  useEffect(() => {
    const fetchUrl = async () => {
      const url = await synthesizeSpeech(currentQA.question);
      setAudioUrl(url);
      await revealQuestion();
    }
    if (currentQA.answer !== "") {
      fetchUrl();
    }
  }, [currentQA]);

  const startInterview = async () => {
    setLoading(true);
    setTypedQuestion("");
    setTypedAnswer("");
    setShowAnswer(false);
    setIndex(0);
    setLoading(false);
  };

  const showNextQuestion = () => {
    if (intervalRefQuestion.current) {
      clearInterval(intervalRefQuestion.current);
      intervalRefQuestion.current = null;
    }
    if (intervalRefAnswer.current) {
      clearInterval(intervalRefAnswer.current);
      intervalRefAnswer.current = null;
    }
    setLoading(true);
    setTypedQuestion("");
    setTypedAnswer("");
    setShowAnswer(false);
    if (index !== null) {
      setIndex(index + 1);
    }
    setLoading(false);
  };

  const showPreviousQuestion = () => {
    if (intervalRefQuestion.current) {
      clearInterval(intervalRefQuestion.current);
      intervalRefQuestion.current = null;
    }
    if (intervalRefAnswer.current) {
      clearInterval(intervalRefAnswer.current);
      intervalRefAnswer.current = null;
    }
    setLoading(true);
    setTypedQuestion("");
    setTypedAnswer("");
    setShowAnswer(false);
    if (index !== null) {
      setIndex(index - 1);
    }
    setLoading(false);
  };

  const revealQuestion = () => {
    if (intervalRefQuestion.current) {
      clearInterval(intervalRefQuestion.current as NodeJS.Timeout); // Type assertion
    }
    setTypedQuestion('');

    if (!currentQA?.question) return;

    let currentIndex = 0;
    intervalRefQuestion.current = setInterval(() => {
      if (currentIndex < currentQA.question.length) {
        setTypedQuestion(currentQA.question.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(intervalRefQuestion.current as NodeJS.Timeout); // Type assertion
        intervalRefQuestion.current = null;
      }
    }, 30);
  };

  const revealAnswer = () => {
    if (intervalRefAnswer.current) {
      clearInterval(intervalRefAnswer.current as NodeJS.Timeout); // Type assertion
    }

    setShowAnswer(true);
    setTypedAnswer('');

    if (!currentQA?.answer) return;

    let currentIndex = 0;
    intervalRefAnswer.current = setInterval(() => {
      if (currentIndex < currentQA.answer.length) {
        setTypedAnswer(currentQA.answer.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(intervalRefAnswer.current as NodeJS.Timeout); // Type assertion
        intervalRefAnswer.current = null;
      }
    }, 30);
  };

  if (loading || questions.length < 2) {
    return <Loading message="Loading Questions..." />;
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-screen text-gray-800 p-6">
      {index == null ? (
        <div className="mt-6 mb-8 flex flex-col gap-4">
          <p className="font-bold text-xl">{companyName} Interview</p>
        </div>
      ):(<div className="mt-6 mb-8 flex flex-col gap-4">
          <p className="font-bold text-xl">Question {index + 1}</p>
        </div>
      )}
      <div className="w-full max-w-3xl p-6 rounded-lg shadow text-left">
        {/* Animated Question */}
        <motion.h2
          key={index}
          className="text-xl font-semibold mb-4 text-gray-500"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {typedQuestion}
        </motion.h2>
        {audioUrl && (
            <div className="mt-4 flex flex-col items-center">
              <audio controls autoPlay src={audioUrl} />
            </div>
        )}
        {showAnswer && (
          <motion.p
            className="text-lg text-gray-800 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {typedAnswer}
          </motion.p>
        )}
        
      </div>
      {index == null ? (
        <div className="mt-6 flex gap-4">
            <button
            onClick={startInterview}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            >
            Get Question
            </button>
        </div>
      ):(
        <div className="mt-6 flex gap-4">
          <button
            onClick={showPreviousQuestion}
            disabled={index < 1}
              className={`px-4 py-2 rounded-full transition ${
                index < 1 ? 'bg-gray-300 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600 text-white'
              }`}
          >
            <ArrowLeftIcon className="h-6 w-6" />
          </button>
          {!showAnswer && (
            <button
              onClick={revealAnswer}
              className={"px-4 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white"}
            >
              Show Sample Answer
            </button>
          )}
          <button
            onClick={showNextQuestion}
            disabled={index > questionNumber-2}
            className={`px-4 py-2 rounded-full transition ${
              index > questionNumber-2 ? 'bg-gray-300 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600 text-white'
            }`}
          >
            <ArrowRightIcon className="h-6 w-6" />
          </button>
        </div>
      )}
      
    </div>
  );
}