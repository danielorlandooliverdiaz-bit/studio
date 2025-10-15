
'use client';

import { initializeApp, getApp, getApps, type FirebaseOptions } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

// Export the hooks and providers from their respective files
export * from './provider';

const firebaseConfig: FirebaseOptions = JSON.parse(process.env.NEXT_PUBLIC_FIREBASE_CONFIG || '{}');

function initializeFirebase() {
  if (typeof window === 'undefined') {
    return {
      firebaseApp: null,
      firestore: null,
      auth: null,
    };
  }

  const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  const auth = getAuth(app);
  const firestore = getFirestore(app);

  if (process.env.NEXT_PUBLIC_EMULATORS_ENABLED === 'true') {
    if (process.env.NEXT_PUBLIC_AUTH_EMULATOR_HOST) {
        connectAuthEmulator(auth, `http://${process.env.NEXT_PUBLIC_AUTH_EMULATOR_HOST}`);
    }
    if (process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST) {
        connectFirestoreEmulator(firestore, 
            process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST.split(':')[0],
            parseInt(process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR_HOST.split(':')[1])
        );
    }
  }


  return {
    firebaseApp: app,
    firestore: firestore,
    auth: auth,
  };
}

export { initializeFirebase };
