// Import the functions you need from the SDKs you need
import { getApp, initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAl3MFY0H-1T7YwiWL31L12Z1oGbISvfNE",
  authDomain: "booking-app-2a9ab.firebaseapp.com",
  projectId: "booking-app-2a9ab",
  storageBucket: "booking-app-2a9ab.appspot.com",
  messagingSenderId: "577319217756",
  appId: "1:577319217756:web:8f0b29727e308d9551d499"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

export { auth, db };