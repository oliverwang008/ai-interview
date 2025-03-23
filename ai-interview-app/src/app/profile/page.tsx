'use client'; // Mark this as a client component

import React, { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { app } from '../../firebase'; // Adjust path as needed
import { format } from 'date-fns';
import { fetchUserProfile } from '../../lib/userData';
import { auth } from '../../firebase';

interface UserProfile {
  email: string | null;
  credit: number | null;
  expiry: number | null;
}

const ProfilePage: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    email: null,
    credit: null,
    expiry: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth(app);
    const db = getFirestore(app);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid); // Assuming 'users' collection
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          setUserProfile({
            email: user.email,
            credit: userData.credit || null,
            expiry: userData.expiry || null,
          });
        } else {
          console.log('User document not found.');
        }
      } else {
        // User is signed out. Handle this as needed (e.g., redirect to login)
        console.log('User is signed out.');
      }
      setLoading(false);
    });

    return () => unsubscribe(); // Cleanup subscription
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      if(authUser) {
        const getUserProfile = async () => {
          const fetchedUserProfile = await fetchUserProfile(authUser.uid);
          if (fetchedUserProfile) {
            setUserProfile({
                email: fetchedUserProfile.email,
                credit: fetchedUserProfile.credit || null,
                expiry: fetchedUserProfile.expiry || null,
            });
          };
        }
        getUserProfile();
      }
    });

    return () => unsubscribe(); // Cleanup the listener
  }, []);

  const formatDate = (timestamp: number | null) => {
    if (!timestamp) return 'N/A';
    return format(new Date(timestamp), 'yyyy-MM-dd HH:mm:ss');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex justify-center items-center min-h-screen text-gray-600">
      <div className="mt-[-10rem] bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-4 text-center">User Profile</h2>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Email:</label>
          <input
            type="text"
            value={userProfile.email || 'N/A'}
            disabled
            className="w-full px-3 py-2 border rounded disabled:bg-gray-200"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Credit Left:</label>
          <input
            type="text"
            value={userProfile.credit !== null ? userProfile.credit.toString() : 'N/A'}
            disabled
            className="w-full px-3 py-2 border rounded disabled:bg-gray-200"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">Expiry Date:</label>
          <input
            type="text"
            value={formatDate(userProfile.expiry)}
            disabled
            className="w-full px-3 py-2 border rounded disabled:bg-gray-200"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;