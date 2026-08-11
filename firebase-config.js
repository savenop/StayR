// Firebase Web SDK Configuration & Firestore Setup
// Replace the config object below with your actual Firebase project keys from Firebase Console
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  setDoc, 
  updateDoc 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBJCx3nfylNo7IDfa8qlSzKOY2X9x3ba7A",
  authDomain: "notionbay-e5aa5.firebaseapp.com",
  databaseURL: "https://notionbay-e5aa5-default-rtdb.firebaseio.com",
  projectId: "notionbay-e5aa5",
  storageBucket: "notionbay-e5aa5.firebasestorage.app",
  messagingSenderId: "516166969913",
  appId: "1:516166969913:web:f13b88f3fee7f3c1093be8",
  measurementId: "G-R94QKPH0NM"
};

let app = null;
let db = null;

// Initialize Firebase if configured
function isFirebaseConfigured() {
  const savedConfig = localStorage.getItem('firebase_config');
  if (savedConfig) {
    try {
      const config = JSON.parse(savedConfig);
      if (config.projectId && config.projectId !== "YOUR_PROJECT_ID") {
        return config;
      }
    } catch (e) {
      console.error("Invalid saved firebase config", e);
    }
  }
  
  if (firebaseConfig.projectId && firebaseConfig.projectId !== "YOUR_PROJECT_ID") {
    return firebaseConfig;
  }
  return null;
}

const activeConfig = isFirebaseConfigured();
if (activeConfig) {
  try {
    app = initializeApp(activeConfig);
    db = getFirestore(app);
    console.log("Firebase initialized successfully for project:", activeConfig.projectId);
  } catch (err) {
    console.error("Failed to initialize Firebase:", err);
  }
}

export { db, isFirebaseConfigured, collection, getDocs, getDoc, doc, setDoc, updateDoc };
