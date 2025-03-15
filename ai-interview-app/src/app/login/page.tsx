'use client';
import { useState, useEffect, Suspense } from 'react';
import { getAuth, signInWithPopup, GoogleAuthProvider, sendSignInLinkToEmail, signInWithEmailLink, isSignInWithEmailLink, onAuthStateChanged } from 'firebase/auth';
import { app } from '../../firebase'; // Import your Firebase app initialization
import { getUserByEmail, createUser } from '@/lib/userData';
import { useRouter } from 'next/navigation'; // Import useRouter
import { useSearchParams } from 'next/navigation';
import { FaCoins } from 'react-icons/fa';

const LoginContent = () => {
  const [email, setEmail] = useState('');
  const [emailLinkSent, setEmailLinkSent] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [promptShown, setPromptShown] = useState(false);
  const auth = getAuth(app); //initialize auth object
  const router = useRouter(); // Initialize router
  const apiKey = useSearchParams().get('apiKey');

  useEffect(() => {
    if (isSignInWithEmailLink(auth, window.location.href)) {
        if (!promptShown) {
            let storedEmail = window.localStorage.getItem('emailForSignIn');
            if (!storedEmail) {
              storedEmail = window.prompt('Please provide your email for confirmation');
            }
            if (storedEmail) {
            signInWithEmailLink(auth, storedEmail, window.location.href) // 1. Initiate sign-in
                .then(() => {
                // Sign-in successful, now use onAuthStateChanged
                const unsubscribe = onAuthStateChanged(auth, (user) => {
                    if (user) {
                        getUserByEmail(storedEmail).then((existingUser) => {
                            if (!existingUser) {
                            createUser(user.uid, storedEmail)
                                .then(() => {
                                window.localStorage.removeItem('emailForSignIn');
                                console.log('emailForSignIn removed from localStorage');
                                })
                                .catch((error) => {
                                console.error('Error creating user:', error);
                                });
                            } else {
                            window.localStorage.removeItem('emailForSignIn');
                            console.log('emailForSignIn removed from localStorage');
                            }
                        });
                    unsubscribe();
                    router.push('/ai-ielts-writing-task-2'); // Redirect to ielts task 1 after successful login
                    }
                });
                })
                .catch((error) => {
                  console.error('Error signing in with email link:', error);
                  window.alert('Sorry, the provided email does not match, please try again');
                  router.push('/login');
                });
            setPromptShown(true);
            
            }
        }
    }
  }, [auth, promptShown, router]);

  const googleSignIn = async () => {
    setIsGoogleLoading(true);
    const provider = new GoogleAuthProvider();
    if (auth) {
      try {
        const result = await signInWithPopup(auth, provider);
        if (result.user.email) {
            getUserByEmail(result.user.email).then((existingUser) => {
                if (!existingUser && result.user.email) {
                    createUser(result.user.uid, result.user.email)
                }
            });
        }
        setIsGoogleLoading(false);
        router.push('/ai-ielts-writing-task-2');// Redirect after successful google login
      } catch (error) {
        console.error('Email link sign-in error:', error);
      }
    } else {
      console.error('Firebase auth is not initialized.');
    } 
    setIsGoogleLoading(false);
  };

  const emailLinkLogin = async () => {
    if (!isValidEmail(email)) {
      setErrorMsg('Please enter a valid email address');
      return;
    }


    const actionCodeSettings = {
      url: typeof window !== 'undefined' ? window.location.href : '',
      handleCodeInApp: true,
      linkDomain: 'writingduck-nextjs.web.app' //'localhost:3000', // or your domain
    };

    sendSignInLinkToEmail(auth, email, actionCodeSettings)
      .then(() => {
        window.localStorage.setItem('emailForSignIn', email);
        setEmailLinkSent(true);
        setErrorMsg(null);
      })
      .catch((error) => {
        console.error('Email link sign-in error:', error);
        setErrorMsg(error.message);
      });
  };

  function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  return (
    apiKey || isGoogleLoading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
        {(
            <div style={{ border: '4px solid #f3f3f3', borderTop: '4px solid #3498db', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 2s linear infinite' }}></div>
        )}
        <p style={{ marginTop: '16px', color: 'gray' }}>{"Redirecting, please don't close the window"}</p>

        <style jsx global>{`
            @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
            }
        `}</style>
        </div>
    ) : (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 ">
    <div className="mt-[-10rem]">
        <div style={{display:'flex', alignItems:'top', color: 'gray', marginBottom: '10px'}}>
              <FaCoins size={26} style={{ marginRight: '10px'}}/> Get 5 free credits on your first login
            </div>
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
            <div className="flex justify-center mb-4">
            <img src="/duck-icon.png" alt="WritingDuck.ai Logo" className="h-6 w-7 mr-2" />
            <span className="text-lg font-medium leading-6 text-gray-600"><b>Login</b></span>
            </div>

            {emailLinkSent ? (
            <div className="flex justify-center mb-4">
                <p className="text-blue-500 text-center">A sign-in link has been sent to your email.</p>
            </div>
            ) : (
            <div className="mt-2">
                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded mb-2 w-full text-gray-800"
                />
                <button
                onClick={emailLinkLogin}
                className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded w-full mb-4"
                >
                <div className="flex justify-center">
                <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
                </svg>
                Send Link to My Email
                </div>
                </button>
            </div>
            )}

            {emailLinkSent ? null : (
            <div className="flex justify-center mb-4">
                <button
                onClick={googleSignIn}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full mb-4"
                >
                <div className="flex justify-center">
                <img src="/google.png" alt="WritingDuck.ai Logo" className="h-6 w-6 mr-2" />
                Google Login
                </div>
                </button>
            </div>
            )}

            {errorMsg && <p className="text-red-500">{errorMsg}</p>}
        </div>
    </div>
    </div>  
    )
  );
};

const LoginPage = () => {
  return (
      <Suspense>
          <LoginContent />
      </Suspense>
  )
};

export default LoginPage;