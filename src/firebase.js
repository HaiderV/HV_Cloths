import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCsUF_LKFeU5NDecKHSNswRieURkxIJqrs",
  authDomain: "hv-cloths.firebaseapp.com",
  projectId: "hv-cloths",
  storageBucket: "hv-cloths.firebasestorage.app",
  messagingSenderId: "357039491327",
  appId: "1:357039491327:web:7a270e1d73e471979f64ca",
  measurementId: "G-849FBX90JX"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 👉 THIS IS WHAT YOU ADD
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };