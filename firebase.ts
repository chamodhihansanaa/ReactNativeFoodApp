// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCYICLZE5opt1Xw_n4_hozlRUMMiubXg0Q",
  authDomain: "reactnativefoodapp-103e0.firebaseapp.com",
  projectId: "reactnativefoodapp-103e0",
  storageBucket: "reactnativefoodapp-103e0.firebasestorage.app",
  messagingSenderId: "283611029396",
  appId: "1:283611029396:web:10012d43fcff77859c7981",
  measurementId: "G-PF2YCDX02N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);