import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// ✅ Direct Firebase configuration (no .env)
const firebaseConfig = {
  apiKey: "AIzaSyC78QesPTnSgrgUQHS1GXRNibgcqGSem6U",
  authDomain: "evergreenculture-36195.firebaseapp.com",
  databaseURL: "https://evergreenculture-36195-default-rtdb.firebaseio.com",
  projectId: "evergreenculture-36195",
  storageBucket: "evergreenculture-36195.appspot.com",
  messagingSenderId: "901429242298",
  appId: "1:901429242298:web:ef878d50e64e0dcf2f9583",
  measurementId: "G-N5XW0WDQ4Z"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Firebase services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
