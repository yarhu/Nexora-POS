import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAqyJT7n-qXUG95A6HTkrbe1ytBrKvX_M8",
  authDomain: "nexora-pos-a898b.firebaseapp.com",
  projectId: "nexora-pos-a898b",
  storageBucket: "nexora-pos-a898b.firebasestorage.app",
  messagingSenderId: "1047442591413",
  appId: "1:1047442591413:web:7f185f2d6b2e513bc178fc",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);