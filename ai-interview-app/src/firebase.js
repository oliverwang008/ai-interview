// src/firebase.js
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, logEvent } from 'firebase/analytics';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDM4unGzP1NitHjp1MKLCSu7sUbKt-TC3U",
  authDomain: "aioffer-me.firebaseapp.com",
  projectId: "aioffer-me",
  storageBucket: "aioffer-me.firebasestorage.app",
  messagingSenderId: "111262394952",
  appId: "1:111262394952:web:0806b15d45d499c9be867d",
  measurementId: "G-5BZW5N9JYC"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

/** @type {import("firebase/analytics").Analytics | undefined} */
let analytics;

if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { auth, db, app, storage, analytics, logEvent };