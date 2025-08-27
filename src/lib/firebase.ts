import { initializeApp, getApp, getApps } from 'firebase/app';

const firebaseConfig = {
  projectId: "mapa-da-cura",
  appId: "1:790625811138:web:e2dfbeeac3cf1bed24d95b",
  storageBucket: "mapa-da-cura.firebasestorage.app",
  apiKey: "AIzaSyDdZOrx4dE--ZbnEVRRWr_TJbumoZ9tuqU",
  authDomain: "mapa-da-cura.firebaseapp.com",
  messagingSenderId: "790625811138",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
