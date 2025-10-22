import React, { createContext, useEffect, useState } from "react";
import { Outlet } from "react-router";
import { updateProfile } from "firebase/auth";
import { db } from "../firebase/firebase.config"; // make sure path correct
import { doc, setDoc } from "firebase/firestore";

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
export const valueContext = createContext();

const RootLayout = () => {
  const [user, setUser] = useState(null);
  const [loading,setLoading]=useState(true)
  // console.log(user);
  const handleLogin = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const currentUser = userCredential.user;
        setUser(currentUser);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };
  const handleSignUp = async (email, password, name, photoURL = "") => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    // Update user profile (name and photoURL if provided)
    await updateProfile(result.user, {
      displayName: name,
      photoURL,
    });

    // Save user data in Firestore under "users" collection
    await setDoc(doc(db, "users", result.user.uid), {
      name,
      email,
      uid: result.user.uid,
      photoURL,
    });

    setUser(result.user); // update React state with current user
    alert("User sign-up successful!");
    return result;
  } catch (error) {
    console.error("Sign-up error:", error.message);
    alert(error.message);
    throw error; // so calling code can handle errors if needed
  }
};

  const handleLogOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
      })
      .catch((error) => {
        // An error happened.
      });
  };
  const contextValues = {
  handleLogin,
  handleSignUp, // <-- updated function here
  user,
  setUser,
  loading,
  handleLogOut,
};

  useEffect(() => {
    const unsubscribe=onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser)
        setLoading(false)
        if (currentUser) {
          // User is signed in, see docs for a list of available properties
          // https://firebase.google.com/docs/reference/js/auth.user
          const uid = currentUser.uid;
          // ...
        } else {
          // User is signed out
          // ...
        };
        return ()=>{
          unsubscribe()
        }
      },
      []
    );
  });
  return (
    <div>
      <valueContext.Provider value={contextValues}>
        <Navbar></Navbar>
        <Outlet  className="bg-gradient-to-r from-red-200 to-gray-200"></Outlet>
        <Footer></Footer>
      </valueContext.Provider>
    </div>
  );
};

export default RootLayout;
