// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSA9Vg1m4-_Cu23yDe7ZcyI94uzU2aEzw",
  authDomain: "recipe-app-b64ae.firebaseapp.com",
  projectId: "recipe-app-b64ae",
  storageBucket: "recipe-app-b64ae.firebasestorage.app",
  messagingSenderId: "729679308698",
  appId: "1:729679308698:web:bf8ba9f313442186c47c23"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);