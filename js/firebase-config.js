/* js/firebase-config.js */
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBL0gOIGaFCWtiAR75t3n-WxNUUgRp08HY",
  authDomain: "faqe---system.firebaseapp.com",
  projectId: "faqe---system",
  storageBucket: "faqe---system.firebasestorage.app",
  messagingSenderId: "996516568303",
  appId: "1:996516568303:web:24240f90dff8a01ad64f1a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// هەناردەکردنی (Export) ئەمانە بۆ ئەوەی لە فایلەکانی تر بەکاریان بهێنین
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;