const admin = require('firebase-admin');

// Parse the service account JSON from environment variable
const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert({
    ...serviceAccount,
    // Fix the private key newlines for Vercel
    private_key: serviceAccount.private_key.replace(/\\n/g, '\n'),
  }),
});

const db = admin.firestore();

console.log('✅ Firebase Admin initialized successfully');

// Optional: test Firestore connection
db.collection('_test')
  .doc('_test')
  .set({ timestamp: new Date() })
  .then(() => {
    console.log('✅ Firestore connected and verified');
    return db.collection('_test').doc('_test').delete();
  })
  .catch((err) => {
    console.error('⚠️ Firestore connection warning:', err.message);
  });

module.exports = { admin, db };