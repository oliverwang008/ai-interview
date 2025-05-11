// firebase.ts
import { db } from '../firebase'; // Your Firebase initialization
import {  doc, getDoc, updateDoc, collection, query, where, getDocs, setDoc  } from 'firebase/firestore';

export async function getUserData(uid: string) {
  const userDocRef = doc(db, 'users', uid);
  const userDocSnap = await getDoc(userDocRef);
  if (userDocSnap.exists()) {
    
    return userDocSnap.data();
  } else {
    console.log('User document not found.');
    return null;
  }
}

export async function getUserByEmail(email: string) {
  try {
    const usersCollection = collection(db, 'users');
    const q = query(usersCollection, where('email', '==', email));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      // Assuming email is unique, return the first result
      const userDoc = querySnapshot.docs[0];
      return userDoc;
    } else {
      console.log('No user found with the provided email.');
      return null;
    }
  } catch (error) {
    console.error('Error fetching user by email:', error);
    throw error;
  }
}

export async function createUser(uid: string, email: string) {
  try {
    const userDocRef = doc(db, 'users', uid);
    await setDoc(userDocRef, {
      email: email,
      credit: 1,
      premium: false,
    });
    console.log(`User with UID ${uid} created`);
    return { uid, email }; // Return the created user data
  } catch (error) {
    console.error('Error creating user with credit and premium:', error);
    throw error;
  }
}

export async function updateUser(uid: string, credit: number) {
  try {
    const userDocRef = doc(db, 'users', uid);

    const currentTime = Date.now();
    let expiryTime = 0;
    if (credit == 200) {
      expiryTime = currentTime + (7 * 24 * 60 * 60 * 1000);
    } else {
      expiryTime = currentTime + (30 * 24 * 60 * 60 * 1000);
    }
    await updateDoc(userDocRef, {
      credit: credit,
      premium: true,
      expiry: expiryTime
    });

    console.log('Username updated successfully!');
  } catch (error) {
    console.error('Error updating data:', error);
    throw error; // Re-throw the error for handling in the calling function
  }
}

export async function fetchUserCredit(uid: string) {
    const userData = await getUserData(uid);
    if (userData) {
        const credit = userData.credit;
        return credit;
    } else {
        return null
    }
}

export async function deductCredit(uid: string) {
  try {
    const userCredit = await fetchUserCredit(uid);
    const userDocRef = doc(db, 'users', uid);

    if (userCredit > 0) {
      await updateDoc(userDocRef, {
        credit: userCredit - 1,
      });
    }
    console.log('Username updated successfully!');
  } catch (error) {
    console.error('Error updating username:', error);
    throw error; // Re-throw the error for handling in the calling function
  }
}

export async function fetchUserProfile(uid: string) {
  const userData = await getUserData(uid);
  if (userData) {
      return {
        email: userData.email,
        credit: userData.credit || null,
        expiry: userData.expiry || null,
      };
  } else {
      return null;
  }
}

export async function fetchUserPremium(uid: string) {
  const userData = await getUserData(uid);
  if (userData) {
      const premium = userData.premium;
      return premium;
  } else {
      return false;
  }
}

export async function fetchUserExpiry(uid: string) {
  const userData = await getUserData(uid);
  if (userData) {
      const expiry = userData.expiry || null;
      return expiry;
  } else {
      return false;
  }
}