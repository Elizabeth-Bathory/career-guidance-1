import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyArVt_RQDWADXduORXNDlxD13NdjCR1wKQ",
  authDomain: "careerguide-lesotho-7207f.firebaseapp.com",
  projectId: "careerguide-lesotho-7207f",
  storageBucket: "careerguide-lesotho-7207f.firebasestorage.app",
  messagingSenderId: "337327586569",
  appId: "1:337327586569:web:3c8cb83c0cf3eacb4b67d8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;