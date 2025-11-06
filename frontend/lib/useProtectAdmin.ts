"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, getIdTokenResult } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "../firebaseConfig";

export function useProtectAdmin() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/login");
        return;
      }

      try {
        // 👇 Refresh and get claims
        const tokenResult = await getIdTokenResult(user, true);
        const isAdmin = tokenResult.claims.admin === true;

        if (!isAdmin) {
          console.warn("User is not admin, redirecting...");
          router.replace("/");
        } else {
          console.log("✅ Admin verified");
        }
      } catch (error) {
        console.error("Error verifying admin:", error);
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  return { loading };
}
