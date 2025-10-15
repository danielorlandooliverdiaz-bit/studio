
'use client';

import React, { ReactNode, useState, useEffect } from 'react';
import { FirebaseProvider as FirebaseContextProvider } from './provider';
import { initializeFirebase } from '.';

// Initialize Firebase outside of the component
const { firebaseApp, firestore, auth } = initializeFirebase();

/**
 * Provides the Firebase context to the application, ensuring that Firebase is
 * initialized only once on the client.
 */
export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  if (!isClient) {
    // Render a loading state on the server and during the initial client render
    // to prevent hydration mismatch.
    return (
        <div className="fixed inset-0 z-[300] flex h-screen w-screen items-center justify-center bg-background text-primary">
            <div className="flex flex-col items-center gap-4">
                <div className="loader ease-linear rounded-full border-4 border-t-4 border-primary/20 h-12 w-12 animate-spin border-t-primary"></div>
                <p className="font-mono text-glow">Initializing system...</p>
            </div>
        </div>
    );
  }

  if (!firebaseApp || !firestore || !auth) {
    // This case should ideally not be hit on the client if config is present
    return (
        <div className="fixed inset-0 z-[300] flex h-screen w-screen items-center justify-center bg-background text-destructive">
            <p>Firebase configuration is missing or invalid.</p>
        </div>
    );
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
