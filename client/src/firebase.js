import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyChfOdkb_kzl96t2QRlwoXaH8dkH5uaOLA",
  authDomain: "strategygamev2.firebaseapp.com",
  projectId: "strategygamev2",
  storageBucket: "strategygamev2.firebasestorage.app",
  messagingSenderId: "799169653350",
  appId: "1:799169653350:web:4815c12dd97bbbaffb5ba7",
  measurementId: "G-73G55LMKGJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services for use in other components
export const auth = getAuth(app);
export const db = getFirestore(app);