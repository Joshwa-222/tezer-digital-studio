# TEZER DIGITAL STUDIO

**Creative Ideas. Powerful Digital Solutions.**

A bilingual (English/Amharic) digital services platform for TEZER DIGITAL STUDIO, based in Ethiopia.

## Technology

- React + Vite
- JavaScript (ES modules)
- React Router DOM
- Lucide React
- Firebase Authentication, Firestore, and Storage (configured in a later phase)

## Local development

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

Fill in the Firebase values in `.env` before enabling Firebase-backed features. Never commit real credentials or private service-account keys.

## Phase status

- [x] Phase 1: frontend foundation and routing
- [ ] Phase 2: Firebase integration and authentication
- [ ] Phase 3: public website content and service pages
- [ ] Phase 4: project request and inquiry workflow
- [ ] Phase 5: client portal
- [ ] Phase 6: admin panel and trusted role provisioning
- [ ] Phase 7: invoices and payment review
- [ ] Phase 8: bilingual content completion and accessibility
- [ ] Phase 9: security rules, validation, and tests
- [ ] Phase 10: deployment and production verification

The checklist is a roadmap, not a claim that unchecked features are implemented.


## Firebase setup (Phase 2)

1. Create a Firebase project at https://console.firebase.google.com/.
2. Register a Web App in Project settings and copy its web configuration into a local `.env` file based on `.env.example`.
3. In Authentication > Sign-in method, enable **Email/Password**.
4. Create a Cloud Firestore database.
5. Create a Firebase Storage bucket.
6. Install dependencies and start the app:

```bash
npm install
npm run dev
```

7. Before using real accounts, deploy the security rules:

```bash
npx firebase-tools login
npx firebase-tools use --add
npm run firebase:deploy:rules
```

Choose the Firebase project you created when prompted. The selected project alias is stored in the local `.firebaserc`; do not commit a private key or service-account file.

### Firebase environment variables

Copy the values from the Firebase Web App config into `.env`:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

These are client-side Firebase configuration values. Never put a Firebase Admin SDK private key in a `VITE_*` variable.

### Admin account

Read [ADMIN_ACCESS.md](./ADMIN_ACCESS.md) before assigning administrator access. The trusted Admin SDK script requires a service-account JSON kept outside this repository.
