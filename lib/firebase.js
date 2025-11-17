import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBDZuBPnEjSUqScHJKhf-V4Rf07KAb8xxU",
  authDomain: "reelman-a8093.firebaseapp.com",
  projectId: "reelman-a8093",
  storageBucket: "reelman-a8093.firebasestorage.app",
  messagingSenderId: "244065803955",
  appId: "1:244065803955:web:d0103ddf94f9c938cadac6",
  measurementId: "G-TGZ8B3KMVG"
};

// Ensure singleton app instance across HMR and SSR
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let analyticsInstance = null;

// Lazily load analytics only on the client to avoid SSR issues
export async function getAnalyticsClient() {
  if (typeof window === "undefined") return null;
  if (analyticsInstance) return analyticsInstance;

  const { getAnalytics, isSupported } = await import("firebase/analytics");
  const supported = await isSupported();
  if (!supported) return null;

  analyticsInstance = getAnalytics(app);
  return analyticsInstance;
}

export { app };

// Export Auth and Firestore singletons
export const auth = typeof window !== "undefined" ? getAuth(app) : null;
export const db = getFirestore(app);


