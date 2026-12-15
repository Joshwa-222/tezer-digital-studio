import fs from "node:fs";
import process from "node:process";
import admin from "firebase-admin";
const keyPath=process.env.GOOGLE_APPLICATION_CREDENTIALS;
const email=process.argv[2]?.trim().toLowerCase();
if(!keyPath||!email){console.error("Set GOOGLE_APPLICATION_CREDENTIALS to a service-account JSON path, then run: npm run admin:grant -- user@example.com");process.exit(1);}
if(!fs.existsSync(keyPath)){console.error("Service-account file not found.");process.exit(1);}
admin.initializeApp({credential:admin.credential.cert(JSON.parse(fs.readFileSync(keyPath,"utf8")))});
try{const user=await admin.auth().getUserByEmail(email);await admin.auth().setCustomUserClaims(user.uid,{...(user.customClaims||{}),admin:true});console.log(`Admin claim assigned to ${email}. Ask them to sign out and back in.`);}
catch(error){console.error(error.message);process.exitCode=1;}
finally{await admin.app().delete();}