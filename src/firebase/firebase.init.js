// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDzl0_50Eo0wf4Rls0yNd1TfZJu_ZeUXBs",
  authDomain: "email-password-auth-b3683.firebaseapp.com",
  projectId: "email-password-auth-b3683",
  storageBucket: "email-password-auth-b3683.firebasestorage.app",
  messagingSenderId: "875973481149",
  appId: "1:875973481149:web:a4029a99fb593d2daa1dd4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);