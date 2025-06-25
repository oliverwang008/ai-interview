// src/app/layout.tsx
'use client';
import './globals.css';
import { ReactNode, useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import Link from 'next/link';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { getCompanyName } from '@/lib/questionData';
import LogoutDialog from '@/components/LogoutDialog';
import Footer from '@/components/Footer';

export default function RootLayout({ children }: { children: ReactNode }) {

  const [user, setUser] = useState<User | null>(null);
  const [hasInterview, setHasInterview] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter(); // Initialize router

  useEffect(() => {
    
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });

      return () => unsubscribe();
    }
  }, []);

  useEffect(() => {
    const retrieveInterview = async () => {
      if (user) {
        const companyName = await getCompanyName(user.uid);
        if (companyName) {
          setHasInterview(true);
        }
      }
    }
    retrieveInterview();
  }, [user]);

  const handleLogout = async () => {
    if (auth) {
      try {
        await signOut(auth);
        setIsDrawerOpen(false);
        router.push('/logout')
      } catch (error) {
        console.error('Logout error:', error);
      } finally {
        console.log('User logged out');
        setIsLogoutDialogOpen(false); // Close the dialog
      }
    }
  };

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <html lang="en">
      <head>
        <title>AIOffer.me</title>
        {/* <link rel="icon" href="/duck-icon.ico" /> */}
        <meta name="description" content="Your Personalized AI-Powered Interview Preparation Tool" />
        <meta name="keywords" content="AI Interview, AI Mock Interview, Mock Interview, Interview Preparation, AI Interview Questions" />
        <meta name="app-version" content="0.0.0" />
      </head>
      <body className="bg-gray-100">
        <nav className="bg-black p-3 text-white">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/">
              <div className="flex items-center">
                {/* <img src="/duck-icon.png" alt="WritingDuck.ai Logo" className="h-6 w-7 mr-2" /> */}
                <span className="font-bold text-xl">AIOffer.me</span>
              </div>
            </Link>
            <div className="hidden lg:flex space-x-8"> {/* Increased space here */}
              {user 
                    ? (<Link href="/interview-ready" className={pathname === "/interview-information" || pathname === "/interview-ready" ? "text-yellow-300" : "text-white"}><b>{hasInterview ? "AI Mock Interview" : "AI Mock Interview"}</b></Link>)
                    : (<Link href="/login" className="text-white"><b>AI Mock Interview</b></Link>)}
              {user 
                    ? (<Link href="/ai-resume" className={pathname === "/resume-information" || pathname === "/resume-builder" || pathname === "/ai-resume" ? "text-yellow-300" : "text-white"}><b>Enhance Resume</b></Link>)
                    : (<Link href="/login" className="text-white"><b>Enhance Resume</b></Link>)}
              <Link href="/pricing" className={pathname === "/pricing" ? "text-yellow-300" : "text-white"}><b>Pricing</b></Link>
              {user && <Link href="/profile" className={pathname === "/profile" ? "text-yellow-300" : "text-white"}><b>Profile</b></Link>}
            </div>

            <div className="hidden lg:flex">
              {user ? (
                <button onClick={() => setIsLogoutDialogOpen(true)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">Logout</button>
              ) : (
                <button onClick={() => router.push('/login')} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Login</button>
              )}
            </div>

            <div className="lg:hidden"> {/* Show on small screens, hide on larger */}
              <button onClick={toggleDrawer} className="text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
        {user && (
          <div style={{ padding: '10px', backgroundColor: '#e0e0e0'}} className="text-black">
            {user.email && <div>Welcome, {user.email}, 🎯 Get AI-powered resume enhancement and interview prep to land your dream job! 💼✨</div>}
          </div>
        )}

        <Transition appear show={isDrawerOpen} as={Fragment}>
          <Dialog as="div" className="relative z-10" onClose={toggleDrawer}>
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-in-out duration-500 sm:duration-700"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in-out duration-500 sm:duration-700"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <Dialog.Panel className="fixed inset-y-0 right-0 w-64 bg-gray-900 p-6">
                <div className="flex justify-end">
                  <button onClick={toggleDrawer} className="text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-col mt-4 space-y-4">
                  {user 
                    ? (<Link href="/interview-ready" onClick={toggleDrawer} className={pathname === "/interview-information" || pathname === "/interview-ready" ? "text-yellow-300" : "text-white"}><b>{hasInterview ? "AI Mock Interview" : "AI Mock Interview"}</b></Link>)
                    : (<Link href="/login" onClick={toggleDrawer} className="text-white"><b>AI Mock Interview</b></Link>)}
                  {user 
                    ? (<Link href="/ai-resume" onClick={toggleDrawer} className={pathname === "/ai-resume" || pathname === "/resume-information" || pathname === "/resume-builder" ? "text-yellow-300" : "text-white"}><b>Enhance Resume</b></Link>)
                    : (<Link href="/login" onClick={toggleDrawer} className="text-white"><b>Enhance Resume</b></Link>)}
                  <Link href="/pricing" onClick={toggleDrawer} className={pathname === "/pricing" ? "text-yellow-300" : "text-white"}><b>Pricing</b></Link>
                  {user && <Link href="/profile" onClick={toggleDrawer} className={pathname === "/profile" ? "text-yellow-300" : 'text-white'}><b>Profile</b></Link>}
                  <div>
                    {user ? (
                      <button onClick={() => {toggleDrawer(); setIsLogoutDialogOpen(true)}} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">Logout</button>
                    ) : (
                      <button onClick={() => {toggleDrawer(); router.push('/login');}} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Login</button>
                    )}
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </Dialog>
        </Transition>
        <main className="mx-auto bg-gray-100">{children}</main>
        <LogoutDialog
          isOpen={isLogoutDialogOpen}
          onClose={() => setIsLogoutDialogOpen(false)}
          onConfirm={handleLogout}
        />
        <Footer/>
      </body>
    </html>
  );
}