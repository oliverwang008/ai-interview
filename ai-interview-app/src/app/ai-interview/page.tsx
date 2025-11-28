"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaRobot,
  FaCheckCircle,
  FaUsers,
  FaChevronDown,
} from "react-icons/fa";
import { onAuthStateChanged, User } from "@firebase/auth";
import { auth, analytics, logEvent } from "@/firebase";
import Head from "next/head";
import { synthesizeSpeech } from "@/lib/textToSpeech";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/20/solid";

const DEMO_QUESTION =
  "Tell me about a time you had to quickly learn a new tool or process to complete a project. What steps did you take to ensure a successful outcome?";

const DEMO_ANSWER =
  "In my previous role, our team adopted a new reporting tool right before a client deadline. I quickly reviewed the official quick-start guide, recreated our dashboards in a test environment, and validated the data with a colleague to ensure accuracy. I documented the new workflow for the team and delivered the final report ahead of schedule. The client appreciated the improved clarity and accuracy.";

const InterviewHomePage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  useEffect(() => {
    const loadAudio = async () => {
      try {
        const url = await synthesizeSpeech(DEMO_QUESTION);
        setAudioUrl(url);
      } catch (e) {
        console.error("Audio error:", e);
      }
    };
    loadAudio();
  }, []);

  const startInterview = () => {
    if (analytics) logEvent(analytics, "tryit_interview");
    router.push(user ? "/interview-ready" : "/login");
  };

  const goToInterview = () => {
    router.push("/interview-ready");
  };

  return (
    <>
      <Head>
        <title>AI Mock Interview Practice | AIOffer.me</title>
        <meta
          name="description"
          content="Prepare for job interviews with AI-powered mock interview practice. Get realistic questions, structured sample answers, and tailored interview coaching."
        />
        <link rel="canonical" href="https://aioffer.me/ai-interview" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-sky-50 to-white flex flex-col">
        {/* HERO */}
        <section className="w-full py-20 px-6 border-b border-gray-200">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
            
            {/* LEFT */}
            <div className="space-y-6">
              <p className="text-sm font-semibold text-blue-600 uppercase">
                AI Mock Interview Simulator
              </p>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                Ace Your Next Interview with Questions Designed Just for You
              </h1>

              <p className="text-lg text-gray-700">
                AIOffer.me analyzes your resume and job description to generate
                realistic mock interview questions and structured example answers.
              </p>

              <button
                onClick={startInterview}
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
              >
                Start AI Mock Interview
              </button>

              <p className="text-xs text-gray-500">
                Free to start · Realistic interview simulation · Suitable for any role
              </p>
            </div>

            {/* RIGHT DEMO CARD */}
            <div className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm p-6 space-y-5">
              <div className="text-center text-xs font-semibold text-gray-500">
                Question 1 / 12
              </div>

              {/* Question */}
              <p className="text-sm font-semibold text-gray-900 leading-relaxed whitespace-pre-wrap">
                {DEMO_QUESTION}
              </p>

              {/* Audio */}
              {audioUrl && (
                <div className="flex justify-center">
                  <audio controls className="w-full max-w-xs" src={audioUrl} />
                </div>
              )}

              {/* Answer */}
              {showAnswer && (
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {DEMO_ANSWER}
                </p>
              )}

              {/* Controls */}
              <div className="flex items-center justify-center gap-6 pt-6">

                {/* Prev */}
                <button
                  onClick={goToInterview}
                  className="flex items-center justify-center h-11 w-11 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-sm transition"
                >
                  <ArrowLeftIcon className="h-5 w-5" />
                </button>

                {/* Show / Hide Sample Answer */}
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className={`px-6 md:px-8 py-2.5 rounded-full text-sm font-semibold shadow-sm transition ${
                    showAnswer
                      ? "bg-gray-500 text-white hover:bg-gray-600"
                      : "bg-slate-800 text-white hover:bg-slate-900"
                  }`}
                >
                  {showAnswer ? "Hide Sample Answer" : "Show Sample Answer"}
                </button>

                {/* Next */}
                <button
                  onClick={goToInterview}
                  className="flex items-center justify-center h-11 w-11 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-sm transition"
                >
                  <ArrowRightIcon className="h-5 w-5" />
                </button>

              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (unchanged) */}
        <section className="bg-white py-20 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-900">
              How AIOffer.me Prepares You for Real Interviews
            </h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center space-y-3">
                <FaRobot className="text-4xl text-blue-600 mx-auto" />
                <h3 className="font-semibold text-gray-900">AI-Generated Questions</h3>
                <p className="text-gray-600 text-sm">
                  Realistic recruiter-style prompts based on your resume and job role.
                </p>
              </div>

              <div className="text-center space-y-3">
                <FaCheckCircle className="text-4xl text-green-500 mx-auto" />
                <h3 className="font-semibold text-gray-900">Structured STAR Answers</h3>
                <p className="text-gray-600 text-sm">
                  Example answers designed around the STAR method to help you learn.
                </p>
              </div>

              <div className="text-center space-y-3">
                <FaUsers className="text-4xl text-purple-500 mx-auto" />
                <h3 className="font-semibold text-gray-900">Role-Specific Prep</h3>
                <p className="text-gray-600 text-sm">
                  Tailored content for engineering, marketing, finance, product, and more.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEO CONTENT (unchanged) */}
        <section className="py-20 px-6 bg-gradient-to-b from-indigo-50 via-sky-50 to-white border-b border-gray-200">
          <div className="max-w-5xl mx-auto space-y-12 text-gray-800">
            <h2 className="text-3xl font-bold text-center text-gray-900">
              Why AI Mock Interviews Help You Learn Faster
            </h2>

            <p className="text-lg leading-relaxed text-gray-700">
              Traditional interview prep relies on generic lists of questions that don&apos;t
              reflect modern hiring. AIOffer.me personalizes your interview prep so you
              can respond confidently during behavioral and role-specific interviews.
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Realistic, Role-Based Preparation
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Whether you&apos;re preparing for software engineering, product management,
                  data analysis, finance, or marketing roles, AIOffer.me generates
                  questions tailored to your experience.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Learn the STAR Method Automatically
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  The STAR method (Situation, Task, Action, Result) is the gold standard
                  for behavioral interviews. AIOffer.me&apos;s answers show you how to structure
                  clear, strong responses that highlight your achievements.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  More Effective Than Generic Question Lists
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Instead of just giving you a list, AIOffer.me shows polished example
                  answers so you can learn delivery, clarity, and storytelling.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Confidence Through Familiarity
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Seeing realistic patterns reduces interview anxiety and helps you answer
                  confidently every time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ (unchanged) */}
        <section className="bg-white py-20">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6 max-w-3xl mx-auto">
              {[
                {
                  q: "Are the questions actually personalized?",
                  a: "Yes. They are generated using your resume and job description so each question reflects your background.",
                },
                {
                  q: "Does this work for technical roles?",
                  a: "Absolutely—engineering, data science, IT, DevOps, cybersecurity, and more.",
                },
                {
                  q: "Is the audio optional?",
                  a: "Yes. You can play or ignore the audio — it's simply there to simulate a real interviewer.",
                },
                {
                  q: "Do I need an account to try it?",
                  a: "You can preview interviews without logging in. Creating an account unlocks resume-based tailoring.",
                },
              ].map((item, idx) => (
                <details key={idx} className="group border-b pb-4">
                  <summary className="flex justify-between items-center cursor-pointer text-lg font-medium text-gray-900">
                    {item.q}
                    <FaChevronDown className="text-blue-600 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-gray-600 mt-3">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default InterviewHomePage;