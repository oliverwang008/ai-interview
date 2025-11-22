// src/app/layout.tsx
'use client';
import './globals.css';
import { ReactNode, useState, useEffect, Fragment } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import Link from 'next/link';
import { Dialog, Transition } from '@headlessui/react';
import { usePathname, useRouter } from 'next/navigation';
import LogoutDialog from '@/components/LogoutDialog';
import Footer from '@/components/Footer';

export default function RootLayout({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  //const [hasInterview, setHasInterview] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (auth) {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });

      return () => unsubscribe();
    }
  }, []);

  const handleLogout = async () => {
    if (auth) {
      try {
        await signOut(auth);
        setIsDrawerOpen(false);
        router.push('/logout');
      } catch (error) {
        console.error('Logout error:', error);
      } finally {
        console.log('User logged out');
        setIsLogoutDialogOpen(false);
      }
    }
  };

  const toggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  const linkBase =
    'text-sm font-medium transition-colors whitespace-nowrap';
  const active = 'text-blue-600';
  const inactive = 'text-gray-700 hover:text-blue-600';

  const isInterviewPath =
    pathname === '/interview-information' ||
    pathname === '/interview-ready' ||
    pathname === '/ai-interview';

  const isResumePath =
    pathname === '/ai-resume' ||
    pathname === '/resume-information' ||
    pathname === '/resume-builder' ||
    pathname === '/resume-home';

  const isPricingPath = pathname === '/pricing';
  const isProfilePath = pathname === '/profile';
  const isBlogPath = pathname?.startsWith('/blog');

  return (
    <html lang="en">
      <head>
        <title>AIOffer.me</title>
        <meta
          name="description"
          content="Your Personalized AI-Powered Interview Preparation Tool"
        />
        <meta
          name="keywords"
          content="AI Interview, AI Mock Interview, Mock Interview, Interview Preparation, AI Interview Questions"
        />
        <meta name="app-version" content="0.0.0" />
      </head>
      <body className="bg-white">
        {/* Top navigation */}
        <nav className="w-full border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              {/* <img src="/duck-icon.png" alt="AIOffer.me logo" className="h-6 w-7" /> */}
              <span className="font-bold text-xl text-gray-900">
                AIOffer.me
              </span>
            </Link>

            {/* Center links (desktop) */}
            <div className="hidden lg:flex items-center gap-6">
              {user ? (
                <Link
                  href="/interview-ready"
                  className={`${linkBase} ${
                    isInterviewPath ? active : inactive
                  }`}
                >
                  AI Mock Interview
                </Link>
              ) : (
                <Link
                  href="/login"
                  className={`${linkBase} ${inactive}`}
                >
                  AI Mock Interview
                </Link>
              )}

              {user ? (
                <Link
                  href="/ai-resume"
                  className={`${linkBase} ${
                    isResumePath ? active : inactive
                  }`}
                >
                  Enhance Resume
                </Link>
              ) : (
                <Link
                  href="/login"
                  className={`${linkBase} ${inactive}`}
                >
                  Enhance Resume
                </Link>
              )}

              <Link
                href="/pricing"
                className={`${linkBase} ${
                  isPricingPath ? active : inactive
                }`}
              >
                Pricing
              </Link>

              <Link
                href="/blog"
                className={`${linkBase} ${
                  isBlogPath ? active : inactive
                }`}
              >
                Blog
              </Link>

              {user && (
                <Link
                  href="/profile"
                  className={`${linkBase} ${
                    isProfilePath ? active : inactive
                  }`}
                >
                  Profile
                </Link>
              )}
            </div>

            {/* Right: auth area (desktop) */}
            <div className="hidden lg:flex items-center gap-4">
              {user && user.email && (
                <span className="hidden md:inline text-xs text-gray-500 max-w-[180px] truncate">
                  Hi, {user.email}
                </span>
              )}

              {!user ? (
                <>
                  <button
                    onClick={() => router.push('/login')}
                    className="text-sm text-gray-700 hover:text-gray-900"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => router.push('/ai-interview')}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded-full shadow-sm"
                  >
                    Get Started
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsLogoutDialogOpen(true)}
                  className="text-xs font-medium text-gray-500 hover:text-red-600"
                >
                  Logout
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleDrawer}
                className="text-gray-800 focus:outline-none"
                aria-label="Open navigation menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile drawer */}
        <Transition appear show={isDrawerOpen} as={Fragment}>
          <Dialog
            as="div"
            className="relative z-40 lg:hidden"
            onClose={toggleDrawer}
          >
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-in-out duration-300"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in-out duration-300"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <Dialog.Panel className="fixed inset-y-0 right-0 w-64 bg-white shadow-xl border-l border-gray-200 p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-lg text-gray-900">
                    AIOffer.me
                  </span>
                  <button
                    onClick={toggleDrawer}
                    className="text-gray-600"
                    aria-label="Close navigation menu"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                <div className="flex flex-col mt-4 space-y-4 text-sm">
                  {user ? (
                    <Link
                      href="/interview-ready"
                      onClick={toggleDrawer}
                      className={`${linkBase} ${
                        isInterviewPath ? active : inactive
                      }`}
                    >
                      AI Mock Interview
                    </Link>
                  ) : (
                    <Link
                      href="/login"
                      onClick={toggleDrawer}
                      className={`${linkBase} ${inactive}`}
                    >
                      AI Mock Interview
                    </Link>
                  )}

                  {user ? (
                    <Link
                      href="/ai-resume"
                      onClick={toggleDrawer}
                      className={`${linkBase} ${
                        isResumePath ? active : inactive
                      }`}
                    >
                      Enhance Resume
                    </Link>
                  ) : (
                    <Link
                      href="/login"
                      onClick={toggleDrawer}
                      className={`${linkBase} ${inactive}`}
                    >
                      Enhance Resume
                    </Link>
                  )}

                  <Link
                    href="/pricing"
                    onClick={toggleDrawer}
                    className={`${linkBase} ${
                      isPricingPath ? active : inactive
                    }`}
                  >
                    Pricing
                  </Link>

                  <Link
                    href="/blog"
                    onClick={toggleDrawer}
                    className={`${linkBase} ${
                      isBlogPath ? active : inactive
                    }`}
                  >
                    Blog
                  </Link>

                  {user && (
                    <Link
                      href="/profile"
                      onClick={toggleDrawer}
                      className={`${linkBase} ${
                        isProfilePath ? active : inactive
                      }`}
                    >
                      Profile
                    </Link>
                  )}

                  <div className="pt-2 border-t border-gray-100">
                    {!user ? (
                      <>
                        <button
                          onClick={() => {
                            toggleDrawer();
                            router.push('/login');
                          }}
                          className="w-full text-left text-gray-700 hover:text-gray-900 mb-2"
                        >
                          Login
                        </button>
                        <button
                          onClick={() => {
                            toggleDrawer();
                            router.push('/ai-interview');
                          }}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full text-sm"
                        >
                          Get Started
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          toggleDrawer();
                          setIsLogoutDialogOpen(true);
                        }}
                        className="w-full text-left text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        Logout
                      </button>
                    )}
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </Dialog>
        </Transition>

        {/* Page content */}
        <main className="mx-auto bg-gray-50 min-h-screen">{children}</main>

        <LogoutDialog
          isOpen={isLogoutDialogOpen}
          onClose={() => setIsLogoutDialogOpen(false)}
          onConfirm={handleLogout}
        />
        <Footer />
      </body>
    </html>
  );
}