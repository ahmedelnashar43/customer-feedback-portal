# Customer Feedback

A complaint and suggestion portal with private per-account workspaces. A first sign-in opens an empty dashboard. Accounts can sign in with Google or create an email/password login. Email notifications are disabled in this edition.

## Set up the public backend

1. Create a dedicated Firebase project and register a web app. Create a Cloud Firestore database and a Storage bucket. Enable Email/Password in Firebase Authentication and optionally Google sign-in. Use a region and billing account approved for this deployment. [Firebase web setup](https://firebase.google.com/docs/web/setup)
2. Copy `.env.example` to `.env.local` and fill in the web app configuration from the new project. Use the Storage bucket name shown in the console. Add the deployment hostname to Authentication's authorized domains for Google sign-in.
3. Register the deployed domain and web app for App Check with reCAPTCHA v3. Set `REACT_APP_FIREBASE_APP_CHECK_SITE_KEY` to the public site key. Once legitimate requests work, enable App Check enforcement for Firestore and Storage before opening intake to the public. [Firebase App Check setup](https://firebase.google.com/docs/app-check/web/recaptcha-provider)
## Private workspaces and public feedback

Each Firebase account owns the workspace keyed to its Authentication user ID. Firestore rules restrict complaints and incoming feedback to that owner. Use the same Firebase account on another device to open the same workspace.

To accept customer feedback, sign in, open the profile menu, and choose **Share feedback form**. Share the resulting link with customers. Visitors can submit through that link without an account. Workspace owners can review responses under **Customer Analytics**.

Records in the previous top-level collections are retained in Firestore. An operator must explicitly assign ownership and migrate old records if they are needed in a new workspace.

## Run and deploy

Run the development server from this directory using PowerShell:

```powershell
npm install
npm start
```

Build and deploy after installing the Firebase CLI and signing in:

```powershell
npm run build
firebase deploy --project YOUR_NEW_PROJECT_ID --only firestore:rules,storage,hosting
```

Verify the hosted workspace by registering a new account and checking that its complaint list starts empty. Submit a test response through its shared form and confirm it appears in Customer Analytics only for the owner. Check that a different workspace owner and a signed-out visitor cannot read that response.
