
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "multi-agent-ai-platform-c137a.firebaseapp.com",
  projectId: "multi-agent-ai-platform-c137a",
  storageBucket: "multi-agent-ai-platform-c137a.firebasestorage.app",
  messagingSenderId: "781768429850",
  appId: "1:781768429850:web:78c29b00028da35c6f9ca3"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); 

export const googleProvider = new GoogleAuthProvider();

