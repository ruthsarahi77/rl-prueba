// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC71BjAribIdONusZbcwpB1w-OJpM3B4ao",
  authDomain: "rl-prueba.firebaseapp.com",
  projectId: "rl-prueba",
  storageBucket: "rl-prueba.firebasestorage.app",
  messagingSenderId: "1067941244428",
  appId: "1:1067941244428:web:1f64a0908e5a35e0f80829"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
