// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// DANGER -- DO NOT SHARE CONFIG IN PUBLIC
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQN4-_g8N5ln2c0khF7SIGOZ99ZuQfb0Y",
  authDomain: "email-password-auth-b2023.firebaseapp.com",
  projectId: "email-password-auth-b2023",
  storageBucket: "email-password-auth-b2023.firebasestorage.app",
  messagingSenderId: "167218528491",
  appId: "1:167218528491:web:2246827e48539ee4777eae",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
