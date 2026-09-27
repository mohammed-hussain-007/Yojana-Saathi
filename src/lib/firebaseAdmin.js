import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import "dotenv/config";

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY;

if (!projectId || !clientEmail || !privateKey) {
  throw new Error(
    "Missing Firebase Admin environment variables."
  );
}

const firebaseAdminConfig = {
  credential: cert({
    projectId,
    clientEmail,
   privateKey: privateKey.replace(/\\n/g, "\n"),
  }),
};

const adminApp =
  getApps().length === 0
    ? initializeApp(firebaseAdminConfig)
    : getApps()[0];

export const adminAuth = getAuth(adminApp);
export const adminDb = getFirestore(adminApp);

export default adminApp;