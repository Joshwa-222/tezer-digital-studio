# Trusted administrator provisioning

The application grants admin access only when the Firebase Authentication ID token contains the custom claim `admin: true`. Public registration never assigns this claim.

## Provision an administrator

1. Create the Firebase project, enable Email/Password authentication, and create the intended administrator account through the normal registration page.
2. Download an Admin SDK service-account JSON from Firebase Console > Project settings > Service accounts. Store it outside this repository. Never commit it or expose its private key.
3. On a trusted computer, set `GOOGLE_APPLICATION_CREDENTIALS` to the JSON path and run:

```bash
npm run admin:grant -- admin@example.com
```

PowerShell:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS="C:\secure\firebase-service-account.json"
npm run admin:grant -- admin@example.com
```

The script assigns the custom claim. The user must sign out and back in or force-refresh the ID token before the admin route recognizes it.

## Revoke access

Use a trusted Admin SDK operation to remove only the `admin` claim while preserving other custom claims, then revoke the user's refresh tokens. Never use a Firestore field such as `role: "admin"` as authorization evidence.

Service-account keys are highly privileged secrets. Restrict access and keep them out of Git, frontend environment variables, and public hosting settings.
