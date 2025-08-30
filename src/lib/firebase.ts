import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyD4eLRonTWjkVkrpnY03huAnaKn7IpLaSE",
  authDomain: "bcombuddyshelladmin-01.firebaseapp.com",
  projectId: "bcombuddyshelladmin-01",
  storageBucket: "bcombuddyshelladmin-01.firebasestorage.app",
  messagingSenderId: "444929101063",
  appId: "1:444929101063:web:d64529f8416e9b8a9c09a2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
