import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClIj7vJIdiGwikB1xxmL_wUle1uqD2scw",
  authDomain: "react-netflix-f2caf.firebaseapp.com",
  projectId: "react-netflix-f2caf",
  storageBucket: "react-netflix-f2caf.appspot.com",
  messagingSenderId: "1058935949759",
  appId: "1:1058935949759:web:504af520cd29fe066ab90a"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); 

export { auth, db }; 
