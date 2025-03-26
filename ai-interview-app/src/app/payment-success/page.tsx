'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getUserByEmail, updateUser } from '@/lib/userData';

const PaymentSuccessContent: React.FC = () => {
    const [result, setResult] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');

    useEffect(() => {
        const processUserData = async () => {
            setIsProcessing(true);
            try {
                const response = await fetch('https://payment-111262394952.us-west2.run.app/get-checkout-session', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ sessionId: sessionId }),
                });

                console.log(sessionId);
    
                if (!response.ok) {
                    console.error('HTTP error:', response.status, response.statusText);
                    const errorText = await response.text();
                    console.error('Error response:', errorText);
                    setResult('error');
                }
    
                const responseBody = await response.json();

                if (responseBody.email && responseBody.lookup_key) {
                    getUserByEmail(responseBody.email).then(async (existingUser) => {
                        if (existingUser && responseBody.lookup_key == 'aioffer-me-one-week-usd') {
                            await updateUser(existingUser.id, 200);
                            setResult('success');       
                        } else if (existingUser && responseBody.lookup_key == 'aioffer-me-one-month-usd') {
                            await updateUser(existingUser.id, 500); 
                            setResult('success');      
                        }
                    });
                }
            } catch (error) {
                console.error('Error processing payment:', error);
                setResult('error');
                
            } finally {
                setIsProcessing(false);
            }
        }
        processUserData();
    }, []);

  return (
    (isProcessing || result == '') ? (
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
        result == 'success' ? (

        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="mt-[-10rem]">
            <div className="bg-white p-12 rounded-2xl shadow-2xl w-full max-w-lg text-center">
            <div className="flex items-center justify-center mb-8">
                <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-20 w-20 text-green-600 animate-pulse"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                />
                </svg>
            </div>
            <h2 className="text-3xl font-extrabold text-green-700 mb-4 tracking-tight">
                Payment Successful!
            </h2>
            
            <div className="mt-8">
                <button
                onClick={() => window.location.href = "/"} //redirect to home page.
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-colors duration-300"
                >
                Go to Home
                </button>
            </div>
            </div>
            </div>
        </div>
        ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
                <p style={{ color: 'gray'}}>Error, please contact support@olitech.org</p>
            </div>
        )
    )
  );
};

const PaymentSuccess = () => {
    return (
        <Suspense>
            <PaymentSuccessContent />
        </Suspense>
    );
}

export default PaymentSuccess;