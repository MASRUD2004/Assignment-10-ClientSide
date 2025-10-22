import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC8RzZ0P1E19HIXBXdQwoZA-2wwOI12Wvo",
  authDomain: "my-auth-practice-01.firebaseapp.com",
  projectId: "my-auth-practice-01",
  storageBucket: "my-auth-practice-01.appspot.com",  // fixed domain
  messagingSenderId: "56902130442",
  appId: "1:56902130442:web:f7347234882a5756ea38f3",
  measurementId: "G-HG5B7D8B6W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);