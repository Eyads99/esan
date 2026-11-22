// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider, signInWithRedirect, signInWithPopup, getRedirectResult } from 'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDTsM97AYVKQExH4q8bxQglhEBuPSMPDtU",
  authDomain: "egxsite.firebaseapp.com",
  databaseURL: "https://egxsite-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "egxsite",
  storageBucket: "egxsite.appspot.com",
  messagingSenderId: "163794934935",
  appId: "1:163794934935:web:a093e7f2fbc83dd3279dd2",
  measurementId: "G-DKHGJG81X8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
let analytics = null
isSupported().then(supported => {
  if (supported) {
    analytics = getAnalytics(app)
  }
}).catch(() => {})
const db = getFirestore(app)
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { db, analytics, auth, googleProvider, signInWithRedirect, signInWithPopup, getRedirectResult }