// src/firebase.js
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, logEvent } from 'firebase/analytics';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAkQVuN_SxLuVuXQozTDYz4UenAHnIK7WA",
  authDomain: "aiffer-me.firebaseapp.com",
  projectId: "aiffer-me",
  storageBucket: "aiffer-me.firebasestorage.app",
  messagingSenderId: "228713594311",
  appId: "1:228713594311:web:662c5d74f0ef8c84cd6de2",
  measurementId: "G-FVZVTVF7GN"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
/** @type {import("firebase/analytics").Analytics | undefined} */
let analytics;

if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { auth, db, app, analytics, logEvent };