// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBbj2FOdKTaLDd2H6Li6tqeJ2sGl0yo2ss",
  authDomain: "ai-trip-planner-596c7.firebaseapp.com",
  projectId: "ai-trip-planner-596c7",
  storageBucket: "ai-trip-planner-596c7.firebasestorage.app",
  messagingSenderId: "759783254733",
  appId: "1:759783254733:web:16f3693d82b33bd6fa5784",
  measurementId: "G-RQCK32PNM2"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// const analytics = getAnalytics(app);