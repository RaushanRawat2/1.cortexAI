// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "cortextai-4c18d.firebaseapp.com",
  projectId: "cortextai-4c18d",
  storageBucket: "cortextai-4c18d.firebasestorage.app",
  messagingSenderId: "238407824890",
  appId: "1:238407824890:web:cedf8052888d33fbf6a043",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// // // Import the functions you need from the SDKs you need
// // import { initializeApp } from "firebase/app";
// // import { getAuth, GoogleAuthProvider} from "firebase/auth";
// // // TODO: Add SDKs for Firebase products that you want to use
// // // https://firebase.google.com/docs/web/setup#available-libraries

// // // Your web app's Firebase configuration
// // const firebaseConfig = {
// //   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
// //   authDomain: "cortexai-172f9.firebaseapp.com",
// //   projectId: "cortexai-172f9",
// //   storageBucket: "cortexai-172f9.firebasestorage.app",
// //   messagingSenderId: "428104212065",
// //   appId: "1:428104212065:web:7948e58a8bb47cda0d1420"
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig)
// // export const auth=getAuth(app)
// // export const googleProvider=new GoogleAuthProvider()

// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { GoogleAuthProvider } from "firebase/auth";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
//   authDomain: "cortextai-4c18d.firebaseapp.com",
//   projectId: "cortextai-4c18d",
//   storageBucket: "cortextai-4c18d.firebasestorage.app",
//   messagingSenderId: "238407824890",
//   appId: "1:238407824890:web:cedf8052888d33fbf6a043",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const googleProvider = new GoogleAuthProvider();
