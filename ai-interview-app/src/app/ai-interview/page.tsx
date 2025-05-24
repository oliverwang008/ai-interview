'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaRobot, FaCheckCircle, FaUsers, FaLightbulb } from 'react-icons/fa'; // Example icons
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import { analytics, logEvent } from '@/firebase';

const InterviewHomePage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (analytics) {
      logEvent(analytics, 'homepage_view_interview');
    }
  }, []);

  useEffect(() => {
    if (auth) {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
    });
    
    return () => unsubscribe();
    }
  }, []);

  const tryIt = () => {
    if (analytics) {
      logEvent(analytics, 'tryit_interview');
    }
    if (user) {
      router.push('/interview-ready');
    } else {
      router.push('/login');
    }
  }

  return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen flex flex-col">
      <header className="p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800" hidden>AI Interview Practice</h1>
      </header>

      <main className="flex-grow flex items-center justify-center p-8">
        <div className="max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
            Ace Your Interviews with AI-Powered Mock Practice
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            AIOffer.me provides personalized mock interviews based on your resume and job descriptions, helping you prepare like never before.
          </p>
          <button
            onClick={tryIt} // Replace with your function page route
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
          >
            Start AI Interview
          </button>
        </div>
      </main>

      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <FaRobot className="text-4xl text-blue-600 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Your Exclusive AI Interviewer</h3>
              <p className="text-gray-600">Our AI interviewer analyzes your resume and job description to generate relevant interview questions.</p>
            </div>
            <div className="text-center">
              <FaCheckCircle className="text-4xl text-green-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Strategic Sample Answers</h3>
              <p className="text-gray-600">Discover strategic sample answers that demonstrate effective interview techniques.</p>
            </div>
            <div className="text-center">
              <FaUsers className="text-4xl text-purple-500 mb-4 mx-auto" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Real-Feel Interview Practice</h3>
              <p className="text-gray-600">Experience the closest thing to a real interview, conveniently from any device.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-purple-100 to-blue-100 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-semibold text-gray-800 mb-6">Unlock Your Interview Potential</h2>
              <p className="text-lg text-gray-700 mb-8">
                With AIOffer.me, you will gain the confidence and skills needed to excel in your next interview. Start practicing today!
              </p>
              <button
                onClick={() => router.push('/pricing')} // Replace with your pricing page route
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full text-lg transition duration-300"
              >
                View Pricing
              </button>
            </div>
            <div className="flex justify-center">
              <FaLightbulb className="text-8xl text-blue-500" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InterviewHomePage;