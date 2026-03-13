import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js"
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
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

let gmailinput = document.querySelector('#gmail')
let passwordinput = document.querySelector('#password')
let signupbutton = document.querySelector('#signup')
let googlebutton = document.querySelector('#google')

function signup() {
    let gmail = gmailinput.value;
    let password = passwordinput.value;
    createUserWithEmailAndPassword(auth, gmail, password)
        .then((userCredential) => {
            const user = userCredential.user;
            console.log(user);
            if (user) {
                window.location.href = "signin.html"
            }
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage);
        });
}
function signinwithgoogle() {
    signInWithPopup(auth, provider)
        .then((result) => {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            const token = credential.accessToken;
            const user = result.user;
            if (user) {
                window.location.href = "admin/manangegame.html"
            }
        }).catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            const email = error.customData.email;
            const credential = GoogleAuthProvider.credentialFromError(error);
        });
}
googlebutton.addEventListener('click', signinwithgoogle)
signupbutton.addEventListener('click', signup)
