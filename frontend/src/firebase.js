// frontend/src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDVjaJSPv_Q5PlkAr7ngAdcBkNhkdjtb3M",
  authDomain: "careerguidanceplatform-3fb80.firebaseapp.com",
  projectId: "careerguidanceplatform-3fb80",
  storageBucket: "careerguidanceplatform-3fb80.firebasestorage.app",
  messagingSenderId: "670163373747",
  appId: "1:670163373747:web:eaffcc447ca65940802ac6",
  measurementId: "G-K09Y2DETD9"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
