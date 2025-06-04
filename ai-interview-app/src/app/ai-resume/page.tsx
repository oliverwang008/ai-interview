'use client'

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from '@firebase/auth';
import { auth } from '@/firebase';
import Head from 'next/head';
import { analytics, logEvent } from '@/firebase';

const slogans = [
  'Tailor 📄 with AI',
  'Stand Out Instantly',
  'Apply Smarter'
];

const ResumeEnhancementLandingPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [currentLineIndex, setCurrentLineIndex] = useState(-1);

  useEffect(() => {
    if (auth) {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
    });
    
    return () => unsubscribe();
    }
  }, []);

  const enhanceResume = () => {
    if (analytics) {
      logEvent(analytics, 'load_ai_resume');
    }
    if (user) {
      router.push('/resume-information');
    } else {
      router.push('/login');
    }
  };

  useEffect(() => {
    if (currentLineIndex < slogans.length - 1) {
      const timeout = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex]);

  return (
    <>
    <Head>
      <title>AI Resume Builder | Tailor Your Resume Instantly</title>
      <meta name="description" content="Use our AI Resume Builder to instantly tailor your resume to any job description. Stand out. Save time. Apply smarter." />
      <meta name="robots" content="index, follow" />
    </Head>
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12 bg-gradient-to-r from-purple-100 to-blue-100">
      <h1 className="sr-only">AI Resume Builder</h1>
      
      {/* Fixed-position slogan block with extra spacing */}
      <section className="relative w-full text-center h-[230px] mb-6">
        {slogans.map((line, index) =>
          index <= currentLineIndex ? (
            <h2
              key={index}
              className="absolute inset-x-0 px-4 mx-auto text-center whitespace-nowrap text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-gray-800 opacity-0 animate-fade-in-up"
              style={{
                top: `${index * 80}px`,
                animationDelay: '0s',
                animationFillMode: 'forwards',
                maxWidth: '90%',
                overflow: 'hidden',
              }}
            >
              {line}
            </h2>
          ) : null
        )}
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6">
        <p className="text-lg text-gray-700 max-w-xl mx-auto">
          Save Time with AI-Powered Resume Customization
        </p>
        
        <button
          onClick={enhanceResume}
          className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition duration-300"
        >
          Start Enhancing Now
        </button>
      </section>

      {/* How It Works Section */}
      <section className="max-w-5xl w-full mt-18">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="space-y-3">
            <div className="text-5xl">📄</div>
            <h3 className="text-xl font-semibold text-gray-800">Upload Resume</h3>
            <p className="text-gray-600">Start with your current resume — no need to rewrite.</p>
          </div>
          <div className="space-y-3">
            <div className="text-5xl">📝</div>
            <h3 className="text-xl font-semibold text-gray-800">Add Job Descriptions</h3>
            <p className="text-gray-600">Paste job ads, and our AI matches your resume to them.</p>
          </div>
          <div className="space-y-3">
            <div className="text-5xl">⚡</div>
            <h3 className="text-xl font-semibold text-gray-800">Get Tailored Resumes</h3>
            <p className="text-gray-600">Receive polished, customized resumes in seconds.</p>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default ResumeEnhancementLandingPage;