// src/firebase.js
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, logEvent } from 'firebase/analytics';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-xYxiI2CujkFMXjaXJANHpoBotasvg7M",
  authDomain: "writingduck-nextjs.firebaseapp.com",
  projectId: "writingduck-nextjs",
  storageBucket: "writingduck-nextjs.firebasestorage.app",
  messagingSenderId: "1072668472249",
  appId: "1:1072668472249:web:0aaf89f368ea5d49bdbc68",
  measurementId: "G-J78370070P"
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