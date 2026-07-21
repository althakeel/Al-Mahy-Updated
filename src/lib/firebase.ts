import { FirebaseApp, initializeApp, getApps, getApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";
import { Firestore, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const isPlaceholder = (value?: string) =>
  !value ||
  value.startsWith("your_") ||
  value.includes("your-project") ||
  value.includes("XXXX");

/** True when real Firebase web config is present (not .env.example placeholders). */
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey?.startsWith("AIza") &&
    !isPlaceholder(firebaseConfig.apiKey) &&
    !isPlaceholder(firebaseConfig.projectId) &&
    !isPlaceholder(firebaseConfig.appId) &&
    firebaseConfig.authDomain &&
    firebaseConfig.messagingSenderId
);

let app: FirebaseApp | undefined;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);

  if (typeof window !== "undefined") {
    void isSupported().then((supported) => {
      if (supported && app) {
        getAnalytics(app);
      }
    });
  }
} else if (process.env.NODE_ENV === "development") {
  console.warn(
    "[firebase] Missing or invalid NEXT_PUBLIC_FIREBASE_* env vars. Auth features are disabled until you copy .env.example to .env.local and add real Firebase keys."
  );
}

export { auth, db };
export default app;
