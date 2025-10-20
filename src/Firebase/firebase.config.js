// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCL9WqMVoE0gd-f1he0IIj90Tz5WBW43Vo",
  authDomain: "dragon-news-code-af83c.firebaseapp.com",
  projectId: "dragon-news-code-af83c",
  storageBucket: "dragon-news-code-af83c.firebasestorage.app",
  messagingSenderId: "260770146331",
  appId: "1:260770146331:web:2a6e3b08e3fed09606b0be"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);



// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBgGtFfURJMCZU_bHm46gYk0kZ9xFkMp5A",
//   authDomain: "dragon-news-breaking-87b79.firebaseapp.com",
//   projectId: "dragon-news-breaking-87b79",
//   storageBucket: "dragon-news-breaking-87b79.firebasestorage.app",
//   messagingSenderId: "763853174809",
//   appId: "1:763853174809:web:04fc22813da3ec1b4a5288"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// export default app