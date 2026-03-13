import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js"
const firebaseConfig = {
    apiKey: "AIzaSyAWR9UcGdf7WycYY3HejVNGTSNecKZu6FY",
    authDomain: "torentgame-a162c.firebaseapp.com",
    projectId: "torentgame-a162c",
    storageBucket: "torentgame-a162c.firebasestorage.app",
    messagingSenderId: "482755845924",
    appId: "1:482755845924:web:c8e0c5e19a6b4bc4a39db1",
    measurementId: "G-P5F06J7TP2"
};
const app = initializeApp(firebaseConfig);
let email = document.querySelector('#email')
let parol = document.querySelector('#parol')
let buton = document.querySelector('#enter')
const auth = getAuth(app);
function signin(){
    let emailValue = email.value;
    let parolValue = parol.value;
    signInWithEmailAndPassword(auth, emailValue, parolValue)
  .then((userCredential) => {
    const user = userCredential.user;
     console.log("Kirdi", user)
   
    if (user) {
        window.location.href = "admin/manangegame.html"
    }
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
}

// import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";



buton.addEventListener('click', signin)
// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
// import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

// const firebaseConfig = {
//   apiKey: "AIzaSyAWR9UcGdf7WycYY3HejVNGTSNecKZu6FY",
//   authDomain: "torentgame-a162c.firebaseapp.com",
//   projectId: "torentgame-a162c",
//   storageBucket: "torentgame-a162c.firebasestorage.app",
//   messagingSenderId: "482755845924",
//   appId: "1:482755845924:web:c8e0c5e19a6b4bc4a39db1",
//   measurementId: "G-P5F06J7TP2"
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);

// let emailInput = document.querySelector("#email");
// let parolInput = document.querySelector("#parol");
// let button = document.querySelector("#enter");

// function signin() {
//   let emailValue = emailInput.value;
//   let parolValue = parolInput.value;
//   signInWithEmailAndPassword(auth, emailValue, parolValue)
//     .then((userCredential) => {

//       const user = userCredential.user;
//       console.log("Kirdi:", user);

//       window.location.href = "admin/manangegame.html";
//     })
//     .catch((error) => {

//       console.log("Error code:", error.code);
//       console.log("Error message:", error.message);
//     });

// }

// button.addEventListener("click", signin);