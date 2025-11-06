"use client";

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { auth, provider } from "../firebaseConfig"; // make sure firebaseConfig.ts is in /lib/
import { signInWithPopup, signOut, onAuthStateChanged, User } from "firebase/auth";

export default function SignInMenu() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Listen for user state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // ✅ Google Sign-in
  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("✅ User signed in:", user);
      alert(`Welcome ${user.displayName || "User"}!`);
    } catch (error: any) {
      console.error("❌ Sign-in error:", error);
      alert("Sign-in failed. Check console for details.");
    }
  };

  // ✅ Logout
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setOpen(false);
      console.log("👋 User signed out");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading) {
    return (
      <Button variant="outline" disabled>
        Loading...
      </Button>
    );
  }

  return (
    <div className="relative">
      {user ? (
        <div className="relative">
          <img
            src={user.photoURL || "/default-avatar.png"}
            alt="Profile"
            className="w-10 h-10 rounded-full border cursor-pointer"
            onClick={() => setOpen((prev) => !prev)}
          />
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-xl border border-gray-100 z-50 p-3"
              >
                <p className="text-gray-600 text-sm mb-2 text-center truncate">
                  {user.email || user.displayName || "No Email"}
                </p>
                <Button
                  variant="outline"
                  className="w-full border-gray-300 hover:border-red-500 hover:text-red-500"
                  onClick={handleSignOut}
                >
                  Log Out
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <Button
          variant="outline"
          className="text-gray-800 border-gray-300 hover:border-blue-500 hover:text-blue-600"
          onClick={handleGoogleSignIn}
        >
          Sign In
        </Button>
      )}
    </div>
  );
}
