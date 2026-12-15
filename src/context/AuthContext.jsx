import {
  createContext, useCallback, useContext, useEffect, useMemo, useState
} from "react";
import {
  createUserWithEmailAndPassword, getIdTokenResult, onAuthStateChanged,
  sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword,
  signOut, updateProfile
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, firebaseConfigured, requireFirebase } from "../lib/firebase.js";
import { ensureUserProfile } from "../lib/userProfiles.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, setState] = useState({
    user: null, profile: null, isAdmin: false, loading: Boolean(firebaseConfigured), error: ""
  });

  const applyUserSession = useCallback(async (user) => {
    const profile = await ensureUserProfile(user);
    const token = await getIdTokenResult(user);
    setState({ user, profile, isAdmin: token.claims.admin === true, loading: false, error: "" });
  }, []);

  useEffect(() => {
    if (!auth) {
      setState({ user: null, profile: null, isAdmin: false, loading: false, error: "" });
      return undefined;
    }

    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!active) return;
      if (!user) {
        setState({ user: null, profile: null, isAdmin: false, loading: false, error: "" });
        return;
      }

      setState((current) => ({ ...current, loading: true, error: "" }));
      try {
        await applyUserSession(user);
      } catch (error) {
        if (active) setState({
          user, profile: null, isAdmin: false, loading: false,
          error: error?.message || "Could not load your account profile."
        });
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [applyUserSession]);

  const signIn = useCallback(async (email, password) => {
    requireFirebase();
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    await applyUserSession(credential.user);
    return credential;
  }, [applyUserSession]);

  const signUp = useCallback(async ({ displayName, email, password }) => {
    requireFirebase();
    const cleanName = displayName.trim();
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(credential.user, { displayName: cleanName });

    // Public registration always creates a normal client profile; it never accepts a role.
    await setDoc(doc(db, "users", credential.user.uid), {
      uid: credential.user.uid,
      displayName: cleanName,
      email: credential.user.email || email.trim(),
      language: "en",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }, { merge: true });

    await sendEmailVerification(credential.user);
    await applyUserSession(credential.user);
    return credential;
  }, [applyUserSession]);

  const signOutUser = useCallback(async () => {
    requireFirebase();
    await signOut(auth);
  }, []);

  const resetPassword = useCallback(async (email) => {
    requireFirebase();
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const refreshClaims = useCallback(async () => {
    requireFirebase();
    if (!auth.currentUser) return false;
    const token = await getIdTokenResult(auth.currentUser, true);
    setState((current) => ({ ...current, isAdmin: token.claims.admin === true }));
    return token.claims.admin === true;
  }, []);

  const value = useMemo(() => ({
    ...state,
    configured: firebaseConfigured,
    signIn, signUp, signOut: signOutUser, resetPassword, refreshClaims
  }), [state, signIn, signUp, signOutUser, resetPassword, refreshClaims]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}