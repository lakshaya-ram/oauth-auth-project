import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  OAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyChPWKz4ItNLNrKaE7yq-WrP-EUXNGEJ9k",
  authDomain: "oauth-auth-project-846d0.firebaseapp.com",
  projectId: "oauth-auth-project-846d0",
  storageBucket: "oauth-auth-project-846d0.firebasestorage.app",
  messagingSenderId: "735847978634",
  appId: "1:735847978634:web:4b3c16609d31757748bf73",
  measurementId: "G-C0MPS108PF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth instance
export const auth = getAuth(app);

// Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");
export const yahooProvider = new OAuthProvider("yahoo.com");

export default app;




