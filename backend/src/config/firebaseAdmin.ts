import admin from "firebase-admin";
import path from "path";

// Correct path to the service account key
const serviceAccountPath = path.resolve(__dirname, "../../serviceAccountKey.json");
const serviceAccount = require(serviceAccountPath);

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export default admin;
