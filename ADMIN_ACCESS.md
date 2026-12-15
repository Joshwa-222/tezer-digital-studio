# Trusted administrator provisioning

The application grants administrator access only when the Firebase Authentication ID token contains the custom claim `admin: true`. Public registration never assigns this claim.

## One-time setup

1. Create the intended administrator account through the normal registration page.
2. Verify that account's email address using the Firebase verification email.
3. Obtain the user's Firebase Authentication UID from Firebase Console > Authentication > Users.
4. Download an Admin SDK service-account JSON from Firebase Console > Project settings > Service accounts. Store it outside this repository. Never commit it or expose its private key.
5. Install the isolated admin tool dependencies:

```bash
cd tools/admin
npm install
```

6. Set the project ID and service-account path, then grant the claim:

PowerShell:

```powershell
$env:FIREBASE_PROJECT_ID="your-firebase-project-id"
$env:GOOGLE_APPLICATION_CREDENTIALS="C:\secure\firebase-service-account.json"
npm run set-admin -- add FIREBASE_AUTH_UID
```

macOS/Linux:

```bash
export FIREBASE_PROJECT_ID="your-firebase-project-id"
export GOOGLE_APPLICATION_CREDENTIALS="/secure/firebase-service-account.json"
npm run set-admin -- add FIREBASE_AUTH_UID
```

The script refuses to grant admin access to an account whose email is not verified. The user must sign out and back in or refresh the ID token before the admin route recognizes the claim.

## Revoke access

Run the same command with `remove` instead of `add`:

```bash
npm run set-admin -- remove FIREBASE_AUTH_UID
```

The script preserves other custom claims. For immediate session invalidation, a trusted operator should also revoke the user's refresh tokens using the Firebase Admin SDK.

## Security requirements

- Service-account keys are highly privileged secrets. Keep them outside this repository and restrict access to them.
- Never put Admin SDK credentials in a `VITE_*` variable or browser code.
- Never use a Firestore profile field such as `role: "admin"` as authorization evidence.
- Admin authorization is based on the signed Firebase Authentication custom claim and enforced again by Firestore and Storage Rules.
