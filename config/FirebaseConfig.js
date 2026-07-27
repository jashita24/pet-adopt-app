import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCr7Y6Fr6l7g3icBXFwTR_s3xesZ_t4oU",
  authDomain: "petzyy-c748c.firebaseapp.com",
  projectId: "petzyy-c748c",
  storageBucket: "petzyy-c748c.firebasestorage.app",
  messagingSenderId: "285031620238",
  appId: "1:285031620238:web:f4ca80fc2cca92f9faf3df"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);