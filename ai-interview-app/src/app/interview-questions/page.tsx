"use client";

import React, { useState, useEffect, useRef } from "react";
import { getAuth } from 'firebase/auth';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getQA, getCompanyName, getQuestionNumber } from "@/lib/questionData";
import { motion } from "framer-motion";
import { synthesizeSpeech } from '@/lib/textToSpeech';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/20/solid';
import Loading from "@/components/Loading";
import { fetchUserPremium } from "@/lib/userData";
import { useRouter } from 'next/navigation'; // or 'react-router-dom'
import { analytics, logEvent } from '@/firebase';
import Link from "next/link";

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
  const [userPremium, setUserPremium] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const intervalRefQuestion = useRef<NodeJS.Timeout | null>(null);
  const intervalRefAnswer = useRef<NodeJS.Timeout | null>(null);

  const router = useRouter(); // or use useHistory from react-router-dom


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
    const setPremium = async () => {
        if(user) {
            setUserPremium(await fetchUserPremium(user.uid));
        }
    }
    setPremium();
   }, [user]);


  useEffect(() => {
    if (index !== null) {
      setCurrentQA(questions[index]);
    }
  }, [index]);

  useEffect(() => {
    const fetchUrl = async () => {
      const url = await getSpeech(currentQA.question);
      setAudioUrl(url);
      await revealQuestion();
    }
    if (currentQA.answer !== "") {
      fetchUrl();
    }
  }, [currentQA]);

  const getSpeech = async (textToSpeak: string) => {
    try {
        const response = await fetch('/api/generate-speech', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: textToSpeak }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to generate speech');
        }

        const audioBlob = await response.blob();
        const url = URL.createObjectURL(audioBlob);
        return url;
    } catch (error: unknown) {
        console.error("Error in getAudioUrl:", error);
        return null;
    }
  }
    


  const startInterview = async () => {
    if (analytics) {
      logEvent(analytics, 'show_questions');
    }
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
    if (analytics) {
      logEvent(analytics, 'show_answer');
    }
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
    <div className="bg-gradient-to-br from-blue-100 to-purple-100 flex flex-col items-center justify-start min-h-screen text-gray-800 p-6">
      {index == null ? (
        <div className="mt-6 mb-8 flex flex-col gap-4">
          <p className="font-bold text-xl">{companyName} Interview</p>
        </div>
      ):(<div className="mt-6 mb-8 flex flex-col gap-4">
          <p className="font-bold text-xl">Question {index + 1} / {questions.length}</p>
        </div>
      )}
      <div className="bg-white w-full max-w-3xl p-6 rounded-lg shadow text-left">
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
            <div className="mt-10 mb-8 flex flex-col items-center">
              <audio controls autoPlay src={audioUrl} />
            </div>
        )}
        {showAnswer && (
          <motion.p
            className="text-lg text-gray-800 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              filter: `${userPremium ? 'blur(0px)' : 'blur(5px)'}`,
            }}
          >
            {typedAnswer}
          </motion.p>
        )}
        
      </div>
      {(!userPremium && showAnswer && index !== null) ? 
        (
          <p className="text-gray-700 mt-4">
            See clear answers and practice without limits!{' '}
            <Link href="/pricing" className="text-blue-600 hover:underline">
              Upgrade to Premium
            </Link>{' '}
            today.
          </p>
        ):(
          null
        )
      }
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
          {!showAnswer ? (
            <button
              onClick={revealAnswer}
              className={"px-4 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white"}
            >
              Show Sample Answer
            </button>
            ) : (
              userPremium ? (
                <button
                  onClick={revealAnswer}
                  disabled
                  className={"px-4 py-2 rounded-full bg-gray-500 hover:bg-gray-600 text-white"}
                >
                  Show Sample Answer
                </button>
              ) : (
                <button
                  onClick={() => router.push('/pricing')}
                  className={"px-4 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white"}
                >
                  Upgrade to Premium
                </button>
              )
            )
          }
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