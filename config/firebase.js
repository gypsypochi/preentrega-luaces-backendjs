import * as admin from "firebase-admin";
import { getFirestore } from "firebase-admin/firestore";

let db = null;

try {
  if (!admin.getApps().length) {
    admin.initializeApp({
      credential: admin.applicationDefault()
    });
  }

  db = getFirestore();
} catch (error) {
  console.error("No se pudo inicializar Firebase Admin:", error.message);
}

export { db };
