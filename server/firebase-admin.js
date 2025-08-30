// Firebase Admin SDK initialization for backend/server
// This is for server-side operations, NOT for your React frontend

const admin = require("firebase-admin");
const serviceAccount = require("../firebase-service-account.json");

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://bcombuddyshelladmin-01-default-rtdb.firebaseio.com"
});

// Export Firebase Admin services
const db = admin.firestore();
const auth = admin.auth();
const storage = admin.storage();

module.exports = {
  admin,
  db,
  auth,
  storage
};
