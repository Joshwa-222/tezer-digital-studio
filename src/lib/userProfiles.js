import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db, requireFirebase } from "./firebase.js";

const profileRef = (uid) => doc(db, "users", uid);

export async function ensureUserProfile(user) {
  requireFirebase();
  const ref = profileRef(user.uid);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    const profile = {
      uid: user.uid,
      displayName: user.displayName || "",
      email: user.email || "",
      language: "en",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    await setDoc(ref, profile);
    return profile;
  }

  return snapshot.data();
}

export async function updateUserProfile(uid, changes) {
  requireFirebase();
  const allowed = ["displayName", "language"];
  const keys = Object.keys(changes);
  if (!keys.length || keys.some((key) => !allowed.includes(key))) {
    throw new Error("Only display name and language can be updated here.");
  }
  if (changes.displayName !== undefined &&
      (typeof changes.displayName !== "string" || changes.displayName.trim().length > 80)) {
    throw new Error("Display name must be 80 characters or fewer.");
  }
  if (changes.language !== undefined && !["en", "am"].includes(changes.language)) {
    throw new Error("Unsupported language.");
  }

  await updateDoc(profileRef(uid), { ...changes, updatedAt: serverTimestamp() });
}