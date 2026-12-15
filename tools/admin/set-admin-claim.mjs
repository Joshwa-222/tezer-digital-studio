import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const [action, uid] = process.argv.slice(2);
const projectId = process.env.FIREBASE_PROJECT_ID;

if (!["add", "remove"].includes(action) || !uid || !projectId) {
  console.error("Usage: npm run set-admin -- <add|remove> <FIREBASE_AUTH_UID>");
  console.error("Set FIREBASE_PROJECT_ID and GOOGLE_APPLICATION_CREDENTIALS first.");
  process.exit(1);
}

const app = initializeApp({
  credential: applicationDefault(),
  projectId
});
const auth = getAuth(app);

try {
  const user = await auth.getUser(uid);
  if (action === "add" && !user.emailVerified) {
    throw new Error("The account email must be verified before admin access is granted.");
  }

  const claims = { ...(user.customClaims || {}) };
  if (action === "add") {
    claims.admin = true;
  } else {
    delete claims.admin;
  }

  await auth.setCustomUserClaims(uid, claims);
  console.log(`Admin claim ${action === "add" ? "granted to" : "removed from"} ${uid}.`);
  console.log("The user must sign in again or refresh the ID token before the new claim appears.");
} catch (error) {
  console.error(error.message || error);
  process.exitCode = 1;
}