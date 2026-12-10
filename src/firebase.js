import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDyXzJA9fBqm6-5dkVjVaYAZzGm1RCf4AU",
  authDomain: "puphub-83b14.firebaseapp.com",
  projectId: "puphub-83b14",
  storageBucket: "puphub-83b14.firebasestorage.app",
  messagingSenderId: "297031224320",
  appId: "1:297031224320:web:dc5dfa62b210783b9cdce5"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);