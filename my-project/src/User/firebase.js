

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyABYyGiAm1-7q7U2tszr1FcpQNkHpoWdSY",
  authDomain: "aarong-two.firebaseapp.com",
  projectId: "aarong-two",
  storageBucket: "aarong-two.firebasestorage.app",
  messagingSenderId: "16802438231",
  appId: "1:16802438231:web:b11fac2a150238e6bb5712",
  measurementId: "G-L622Y11VWF"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
