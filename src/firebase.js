// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyB1Z4bONeIkcC3wbuUDDgwkdW6tu_dgIzI",
  authDomain: "maresiapalace.firebaseapp.com",
  projectId: "maresiapalace",
  storageBucket: "maresiapalace.firebasestorage.app",
  messagingSenderId: "1052848055985",
  appId: "1:1052848055985:web:099eb8f77cd32dabdda490"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export { db, auth };