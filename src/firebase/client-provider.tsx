
'use client';

import React, { ReactNode } from 'react';
import { FirebaseProvider as FirebaseContextProvider } from './provider';
import { initializeFirebase } from '.';

// Initialize Firebase outside of the component
const { firebaseApp, firestore, auth } = initializeFirebase();

/**
 * Provides the Firebase context to the application, ensuring that Firebase is
 * initialized only once on the client.
 */
export function FirebaseProvider({ children }: { children: ReactNode }) {
  if (!firebaseApp) {
    // You can render a loading state or null here
    return <div>Loading Firebase...</div>;
  }

  return (
    <FirebaseContextProvider
      firebaseApp={firebaseApp}
      firestore={firestore}
      auth={auth}
    >
      {children}
    </FirebaseContextProvider>
  );
}
