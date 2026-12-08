import { initializeApp, getApp, getApps } from "firebase/app";

import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyAGwwtCAEoVMNOGBmFtlx9NKzVMBR_Nm-s",
  authDomain: "fittrack-fa40d.firebaseapp.com",
  projectId: "fittrack-fa40d",
  storageBucket: "fittrack-fa40d.firebasestorage.app",
  messagingSenderId: "1034530582893",
  appId: "1:1034530582893:web:8a0d9feb4aad658e27ea64",
  measurementId: "G-EM08Q6NXR8",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { auth, db };
