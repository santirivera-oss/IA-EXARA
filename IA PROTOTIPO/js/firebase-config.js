// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6K0CX1ZkA_0xBE5xCwZv69clSKe4jGN0",
  authDomain: "ia-exara.firebaseapp.com",
  projectId: "ia-exara",
  storageBucket: "ia-exara.firebasestorage.app",
  messagingSenderId: "580220727873",
  appId: "1:580220727873:web:27969fadf6e1db34bd8cc0",
  measurementId: "G-4F2HMZEWZV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);