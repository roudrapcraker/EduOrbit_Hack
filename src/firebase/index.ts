
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { firebaseConfig } from './config';

/**
 * Initializes Firebase services.
 * Ensures the app is only initialized once.
 */
export function initializeFirebase() {
  // Check if we are using a placeholder key to provide a helpful warning
  const isPlaceholder = !firebaseConfig.apiKey || firebaseConfig.apiKey.includes('REPLACE');
  
  const app = getApps().length > 0 
    ? getApp() 
    : initializeApp(firebaseConfig);
    
  const firestore = getFirestore(app);
  const auth = getAuth(app);

  if (isPlaceholder && typeof window !== 'undefined') {
    console.warn(
      "EduOrbit AI: Firebase is initialized with a placeholder API key. " +
      "Authentication and Firestore will not function until you add your real " +
      "configuration in src/firebase/config.ts"
    );
  }

  return { app, firestore, auth };
}

export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
