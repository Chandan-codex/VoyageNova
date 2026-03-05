import { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { auth, db, googleProvider, firebaseEnabled } from "../config/firebaseConfig";

export const AuthContext = createContext(null);

async function ensureUserDocument(user, extra = {}) {
  if (!firebaseEnabled || !db) return;
  if (!user?.uid) return;

  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    await setDoc(userRef, {
      name: user.displayName || extra.name || "",
      email: user.email || "",
      createdAt: serverTimestamp(),
      ...extra,
    });
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    if (!firebaseEnabled || !auth) {
      setInitializing(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setInitializing(false);
    });

    return () => unsub();
  }, []);

  const register = async ({ name, email, password }) => {
    if (!firebaseEnabled || !auth) {
      throw new Error("Auth is not configured. Please add your Firebase keys.");
    }
    const cred = await createUserWithEmailAndPassword(auth, email, password);

    if (name && cred.user) {
      await updateProfile(cred.user, { displayName: name }).catch(() => {});
    }

    await ensureUserDocument(cred.user, { name });
    return cred.user;
  };

  const login = async ({ email, password }) => {
    if (!firebaseEnabled || !auth) {
      throw new Error("Auth is not configured. Please add your Firebase keys.");
    }
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  };

  const loginWithGoogle = async () => {
    if (!firebaseEnabled || !auth || !googleProvider) {
      throw new Error("Google sign-in is not configured.");
    }
    const cred = await signInWithPopup(auth, googleProvider);
    await ensureUserDocument(cred.user);
    return cred.user;
  };

  const logout = () => signOut(auth);
  const ready = firebaseEnabled && !!auth;

  const value = {
    user,
    initializing,
    ready,
    register,
    login,
    loginWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
