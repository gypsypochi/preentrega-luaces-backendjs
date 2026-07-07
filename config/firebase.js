import * as admin from "firebase-admin";
import { getFirestore } from "firebase-admin/firestore";

let db = null;

try {
  const credential = admin.credential ?? {
    applicationDefault: admin.applicationDefault
  };

  if (!admin.getApps().length) {
    admin.initializeApp({
      credential: credential.applicationDefault(),
      projectId: process.env.FIREBASE_PROJECT_ID
    });
  }

  db = getFirestore();
  db.settings({
    ignoreUndefinedProperties: true
  });
} catch (error) {
  console.error("No se pudo inicializar Firebase Admin:", error.message);
}

export { db };
