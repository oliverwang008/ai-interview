'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { analytics, auth, logEvent } from '@/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { getCompanyName } from '@/lib/questionData';
import Loading from '@/components/Loading';
import { fetchUserExpiry, fetchUserPremium } from '@/lib/userData';
import Link from 'next/link';

const InterviewReady: React.FC = () => {
  const router = useRouter();
  const [companyName, setCompanyName] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [userPremium, setUserPremium] = useState(false);
  const [userExpiry, setUserExpiry] = useState(Date.now() - 60000);
  const [interviewError, setInterviewError] = useState(false);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const fetchInterviewAndPremium = async () => {
      try {
        setLoading(true);
        const [name, premium, expiry] = await Promise.all([
          getCompanyName(user.uid),
          fetchUserPremium(user.uid),
          fetchUserExpiry(user.uid),
        ]);

        if (name) setCompanyName(name);
        setUserPremium(!!premium);
        if (expiry) setUserExpiry(expiry);
      } catch (error) {
        console.error('Error fetching interview data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInterviewAndPremium();
  }, [user]);

  useEffect(() => {
    // If we know there's no interview configured, send the user to setup page
    if (companyName === null) {
      router.push('/interview-information');
    }
  }, [companyName, router]);

  if (loading || !user) {
    return <Loading message="Loading..." />;
  }

  const anotherInterview = () => {
    if (analytics) {
      logEvent(analytics, 'another_interview');
    }

    if (userPremium && userExpiry > Date.now()) {
      router.push('/interview-information');
    } else {
      setInterviewError(true);
    }
  };

  return (
  <div className="min-h-[85vh] bg-gradient-to-b from-indigo-50 via-sky-50 to-white flex items-center justify-center px-6 py-12">
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-100 px-8 py-12 md:px-12 md:py-14 text-center">

      {/* Badge */}
      <p className="inline-flex items-center text-sm font-medium text-indigo-700 bg-indigo-50 px-4 py-1.5 rounded-full mb-8">
        🎙️ AI mock interview
      </p>

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-6 leading-snug">
        Welcome to your {companyName || 'next'} interview.
      </h1>

      {/* Subtitle */}
      <p className="text-base md:text-lg text-slate-600 mb-12 leading-relaxed">
        Your AI interviewer is ready. Take a deep breath, click start, and
        practice your answers in a realistic, low-pressure interview session.
      </p>

      {/* Primary CTA */}
      <div className="flex flex-col gap-6 items-center">
        <button
          onClick={() => router.push('/interview-questions')}
          className="w-full sm:w-72 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-6 rounded-full text-base transition duration-300 shadow-sm
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
        >
          Start Interview Now
        </button>

        {/* Secondary CTA */}
        <button
          onClick={anotherInterview}
          className={`w-full sm:w-72 font-semibold py-3.5 px-6 rounded-full text-base transition duration-300 ${
            interviewError
              ? 'bg-slate-400 text-white'
              : 'bg-white text-indigo-700 border border-indigo-200 hover:bg-gray-50'
          }`}
        >
          Prepare Another Interview
        </button>
      </div>

      {/* Upsell */}
      {interviewError && (
        <p className="mt-8 text-sm md:text-base text-slate-600 leading-relaxed">
          You’ve reached your current interview limit.
          <br />
          <Link href="/pricing" className="text-indigo-600 font-medium hover:underline">
            Unlock Premium
          </Link>{' '}
          to create unlimited AI interviews.
        </p>
      )}
    </div>
  </div>
);
};

export default InterviewReady;